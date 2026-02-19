import {defineType, defineField} from 'sanity'
import {BasketIcon} from '@sanity/icons'

export const productCategory = defineType({
  name: 'productCategory',
  title: 'Catégorie de produit',
  type: 'document',
  icon: BasketIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Nom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
})
