import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: 'p992xmv3',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true, // faster reads, cached
})

// ── GROQ Queries ─────────────────────────────────────────────────

export const PERSONAL_INFO_QUERY = `*[_type == "personalInfo"][0]{
  name,
  role,
  university,
  location,
  year,
  email,
  phone,
  linkedin,
  github,
  about,
  careerInterest
}`

export const PROJECTS_QUERY = `*[_type == "project"] | order(order asc) {
  _id,
  "id": slug.current,
  title,
  subtitle,
  description,
  longDescription,
  problem,
  features,
  tech,
  role,
  github,
  demo,
  category,
  "images": images[].asset->url
}`

export const CERTIFICATIONS_QUERY = `*[_type == "certification"] | order(order asc) {
  _id,
  title,
  issuer,
  date,
  credentialUrl
}`

export const SKILL_CATEGORIES_QUERY = `*[_type == "skillCategory"] | order(order asc) {
  _id,
  title,
  icon,
  skills
}`
