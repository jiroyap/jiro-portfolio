import { defineField, defineType } from 'sanity'

const linkField = (name: string, title: string) => defineField({ name, title, type: 'url' })

export default defineType({
  name: 'portfolio',
  title: 'Portfolio Content',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Internal title', type: 'string', initialValue: 'Jiro Yap Portfolio' }),
    defineField({
      name: 'profile', title: 'Profile & contact', type: 'object', fields: [
        defineField({ name: 'name', title: 'Name', type: 'string' }),
        defineField({ name: 'role', title: 'Role', type: 'string' }),
        defineField({ name: 'university', title: 'University', type: 'string' }),
        defineField({ name: 'location', title: 'Location', type: 'string' }),
        defineField({ name: 'email', title: 'Email', type: 'string', validation: rule => rule.email() }),
        defineField({ name: 'phone', title: 'Phone', type: 'string' }),
        linkField('linkedin', 'LinkedIn URL'), linkField('github', 'GitHub URL'),
        linkField('facebook', 'Facebook URL'), linkField('instagram', 'Instagram URL'),
        defineField({ name: 'cv', title: 'CV PDF', type: 'file', options: { accept: 'application/pdf' } }),
      ],
    }),
    defineField({ name: 'heroText', title: 'Homepage typing text', type: 'text', rows: 2 }),
    defineField({ name: 'aboutHeading', title: 'About heading', type: 'string' }),
    defineField({ name: 'aboutAccentHeading', title: 'About heading accent', type: 'string' }),
    defineField({ name: 'aboutText', title: 'About text', type: 'text', rows: 5 }),
    defineField({ name: 'portrait', title: 'About portrait', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'focusAreas', title: 'Focus tags', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'contactEyebrow', title: 'Contact eyebrow', type: 'string' }),
    defineField({ name: 'contactSummary', title: 'Contact header text', type: 'text', rows: 2 }),
    defineField({ name: 'contactText', title: 'Contact introduction', type: 'text', rows: 4 }),
    defineField({
      name: 'projects', title: 'Projects', type: 'array', of: [{
        type: 'object', fields: [
          defineField({ name: 'title', title: 'Title', type: 'string' }),
          defineField({ name: 'subtitle', title: 'Subtitle', type: 'string' }),
          defineField({ name: 'category', title: 'Category', type: 'string' }),
          defineField({ name: 'description', title: 'Card summary', type: 'text', rows: 3 }),
          defineField({ name: 'longDescription', title: 'Full overview', type: 'text', rows: 5 }),
          defineField({ name: 'problem', title: 'Problem solved', type: 'text', rows: 4 }),
          defineField({ name: 'features', title: 'Highlights', type: 'array', of: [{ type: 'string' }] }),
          defineField({ name: 'tech', title: 'Technologies', type: 'array', of: [{ type: 'string' }] }),
          defineField({ name: 'role', title: 'My role', type: 'text', rows: 4 }),
          linkField('github', 'GitHub URL'), linkField('demo', 'Demo URL'),
          defineField({ name: 'images', title: 'Images', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
        ],
      }],
    }),
    defineField({
      name: 'certifications', title: 'Certifications', type: 'array', of: [{
        type: 'object', fields: [
          defineField({ name: 'title', title: 'Title', type: 'string' }),
          defineField({ name: 'issuer', title: 'Issuer', type: 'string' }),
          defineField({ name: 'date', title: 'Date', type: 'string' }),
          linkField('credentialUrl', 'Credential URL'),
        ],
      }],
    }),
  ],
})
