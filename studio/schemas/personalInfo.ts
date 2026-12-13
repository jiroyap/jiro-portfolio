import { defineField, defineType } from 'sanity'

export const personalInfo = defineType({
  name: 'personalInfo',
  title: 'Personal Info',
  type: 'document',
  icon: () => '👤',
  fields: [
    defineField({ name: 'name', title: 'Full Name', type: 'string', validation: r => r.required() }),
    defineField({ name: 'role', title: 'Role / Title', type: 'string' }),
    defineField({ name: 'university', title: 'University', type: 'string' }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'year', title: 'Year Level', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }),
    defineField({ name: 'linkedin', title: 'LinkedIn URL', type: 'url' }),
    defineField({ name: 'github', title: 'GitHub URL', type: 'url' }),
    defineField({ name: 'about', title: 'About Me', type: 'text', rows: 6 }),
    defineField({ name: 'careerInterest', title: 'Career Interest', type: 'string' }),
    defineField({
      name: 'cv',
      title: 'CV / Resume (PDF)',
      type: 'file',
      options: { accept: '.pdf' },
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role' },
  },
})
