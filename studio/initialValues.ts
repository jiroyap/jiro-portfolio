import { certifications, personalInfo, projects } from '../src/data/portfolio'

export const initialPortfolioValue = {
  title: 'Jiro Yap Portfolio',
  profile: {
    name: personalInfo.name,
    role: personalInfo.role,
    university: personalInfo.university,
    location: personalInfo.location,
    email: personalInfo.email,
    phone: personalInfo.phone,
    linkedin: personalInfo.linkedin,
    github: personalInfo.github,
    facebook: 'https://www.facebook.com/jiro.yap.5',
    instagram: 'https://www.instagram.com/jrolsq/',
  },
  heroText: 'Building systems. Solving problems. Creating impact. Philippines.',
  aboutHeading: 'Built to scale.',
  aboutAccentHeading: 'Led to deliver.',
  aboutText: "Hey! I'm Jiro—a fourth-year Computer Science student based in Cavite with a strong interest in cloud infrastructure, cybersecurity, and IT project management. Most of my days are spent learning how to build secure, scalable systems and keeping technical projects moving smoothly from idea to deployment. When I step away from the screen, you'll usually find me at the gym or lost into a good book.",
  focusAreas: ['Systems Analysis', 'IT Project Management', 'QA & Testing', 'Cloud & Infrastructure', 'Machine Learning / TFLite', 'Python', 'Kotlin', 'PHP/MySQL', 'Git'],
  contactEyebrow: 'Open to opportunities',
  contactSummary: 'Internships, collaborative projects, and conversations about dependable technology.',
  contactText: "I'm currently seeking internship opportunities where I can contribute to thoughtful systems, learn from experienced teams, and turn ideas into reliable outcomes.",
  projects: projects.map(({ id: _id, images: _images, ...project }) => project),
  certifications,
}
