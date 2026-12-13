import { useEffect, useState } from 'react'
import { sanityClient } from './sanity'
import {
  projects as staticProjects,
  certifications as staticCertifications,
  skillCategories as staticSkillCategories,
  personalInfo as staticPersonalInfo,
  type Project,
} from '../data/portfolio'

type PersonalInfo = typeof staticPersonalInfo
type Certification = typeof staticCertifications[0]
type SkillCategory = typeof staticSkillCategories[0]

// ── Generic fetch hook ────────────────────────────────────────────
function useSanityQuery<T>(query: string, fallback: T) {
  const [data, setData] = useState<T>(fallback)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    sanityClient.fetch<T>(query)
      .then(result => {
        if (result && (Array.isArray(result) ? result.length > 0 : Object.keys(result).length > 0)) {
          setData(result)
        }
      })
      .catch(() => {
        // Silently fall back to static data if Sanity is unreachable
      })
      .finally(() => setLoading(false))
  }, [query])

  return { data, loading }
}

// ── Individual hooks ──────────────────────────────────────────────
export function usePersonalInfo() {
  const QUERY = `*[_type == "personalInfo"][0]{ name, role, university, location, year, email, phone, linkedin, github, about, careerInterest }`
  return useSanityQuery<PersonalInfo>(QUERY, staticPersonalInfo)
}

export function useProjects() {
  const QUERY = `*[_type == "project"] | order(order asc) { _id, "id": slug.current, title, subtitle, description, longDescription, problem, features, tech, role, github, demo, category, "images": images[].asset->url }`
  return useSanityQuery<Project[]>(QUERY, staticProjects)
}

export function useCertifications() {
  const QUERY = `*[_type == "certification"] | order(order asc) { _id, title, issuer, date, credentialUrl }`
  return useSanityQuery<Certification[]>(QUERY, staticCertifications)
}

export function useSkillCategories() {
  const QUERY = `*[_type == "skillCategory"] | order(order asc) { _id, title, icon, skills }`
  return useSanityQuery<SkillCategory[]>(QUERY, staticSkillCategories)
}
