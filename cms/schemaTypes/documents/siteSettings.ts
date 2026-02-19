import {defineType, defineField, defineArrayMember} from 'sanity'
import {CogIcon} from '@sanity/icons'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Paramètres du salon',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'salonName',
      title: 'Nom du salon',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description du salon',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroImage',
      title: 'Image principale (Hero)',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Texte alternatif',
        }),
      ],
    }),
    defineField({
      name: 'heroTitle',
      title: 'Titre du Hero',
      type: 'string',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Sous-titre du Hero',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'phone',
      title: 'Téléphone',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'address',
      title: 'Adresse',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tva',
      title: 'Numéro TVA',
      type: 'string',
    }),
    defineField({
      name: 'schedule',
      title: 'Horaires',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'day',
              title: 'Jour',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'hours',
              title: 'Horaires',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {title: 'day', subtitle: 'hours'},
          },
        }),
      ],
    }),
    defineField({
      name: 'instagram',
      title: 'Lien Instagram',
      type: 'url',
    }),
    defineField({
      name: 'facebook',
      title: 'Lien Facebook',
      type: 'url',
    }),
  ],
  preview: {
    select: {title: 'salonName'},
  },
})
