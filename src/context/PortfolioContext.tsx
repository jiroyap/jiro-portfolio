import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { certifications as fallbackCertifications, personalInfo as fallbackPersonalInfo, projects as fallbackProjects, type Project } from '../data/portfolio'

type Profile = typeof fallbackPersonalInfo & { facebook: string; instagram: string; cvUrl: string }
type Certification = (typeof fallbackCertifications)[number]

export type PortfolioContent = {
  personalInfo: Profile
  heroText: string
  aboutHeading: string
  aboutAccentHeading: string
  aboutText: string
  portraitUrl: string
  focusAreas: string[]
  contactEyebrow: string
  contactSummary: string
  contactText: string
  projects: Project[]
  certifications: Certification[]
}

const fallbackContent: PortfolioContent = {
  personalInfo: {
    ...fallbackPersonalInfo,
    facebook: 'https://www.facebook.com/jiro.yap.5',
    instagram: 'https://www.instagram.com/jrolsq/',
    cvUrl: '/cv.pdf',
  },
  heroText: 'Building systems. Solving problems. Creating impact. Philippines.',
  aboutHeading: 'Built to scale.',
  aboutAccentHeading: 'Led to deliver.',
  aboutText: "Hey! I'm Jiro—a fourth-year Computer Science student based in Cavite with a strong interest in cloud infrastructure, cybersecurity, and IT project management. Most of my days are spent learning how to build secure, scalable systems and keeping technical projects moving smoothly from idea to deployment. When I step away from the screen, you'll usually find me at the gym or lost into a good book.",
  portraitUrl: '/card-front.png',
  focusAreas: ['Systems Analysis', 'IT Project Management', 'QA & Testing', 'Cloud & Infrastructure', 'Machine Learning / TFLite', 'Python', 'Kotlin', 'PHP/MySQL', 'Git'],
  contactEyebrow: 'Open to opportunities',
  contactSummary: 'Internships, collaborative projects, and conversations about dependable technology.',
  contactText: "I'm currently seeking internship opportunities where I can contribute to thoughtful systems, learn from experienced teams, and turn ideas into reliable outcomes.",
  projects: fallbackProjects,
  certifications: fallbackCertifications,
}

const query = encodeURIComponent(`*[_type == "portfolio"][0]{
  profile{..., "cvUrl": cv.asset->url}, heroText, aboutHeading, aboutAccentHeading, aboutText,
  "portraitUrl": portrait.asset->url, focusAreas, contactEyebrow, contactSummary, contactText,
  projects[]{_key, title, subtitle, description, longDescription, problem, features, tech, role, github, demo, category, "images": images[].asset->url},
  certifications[]{_key, title, issuer, date, credentialUrl}
}`)

function useSanityContent() {
  const [content, setContent] = useState<PortfolioContent>(fallbackContent)

  useEffect(() => {
    const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
    const dataset = import.meta.env.VITE_SANITY_DATASET || 'production'
    if (!projectId) return

    const controller = new AbortController()
    fetch(`https://${projectId}.api.sanity.io/v2026-03-01/data/query/${dataset}?query=${query}`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : Promise.reject(new Error('Could not load Sanity content')))
      .then(({ result }) => {
        if (!result) return
        setContent({
          personalInfo: { ...fallbackContent.personalInfo, ...result.profile, cvUrl: result.profile?.cvUrl || fallbackContent.personalInfo.cvUrl },
          heroText: result.heroText || fallbackContent.heroText,
          aboutHeading: result.aboutHeading || fallbackContent.aboutHeading,
          aboutAccentHeading: result.aboutAccentHeading || fallbackContent.aboutAccentHeading,
          aboutText: result.aboutText || fallbackContent.aboutText,
          portraitUrl: result.portraitUrl || fallbackContent.portraitUrl,
          focusAreas: result.focusAreas?.length ? result.focusAreas : fallbackContent.focusAreas,
          contactEyebrow: result.contactEyebrow || fallbackContent.contactEyebrow,
          contactSummary: result.contactSummary || fallbackContent.contactSummary,
          contactText: result.contactText || fallbackContent.contactText,
          projects: result.projects?.length ? result.projects.map((project: Omit<Project, 'id'> & { _key: string }) => ({ ...project, id: project._key, images: project.images || [] })) : fallbackContent.projects,
          certifications: result.certifications?.length ? result.certifications : fallbackContent.certifications,
        })
      })
      .catch(() => undefined)
    return () => controller.abort()
  }, [])

  return content
}

const PortfolioContext = createContext<PortfolioContent>(fallbackContent)

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const content = useSanityContent()
  const value = useMemo(() => content, [content])
  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}
