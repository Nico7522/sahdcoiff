import type {StructureResolver} from 'sanity/structure'
import {CogIcon, ImageIcon, PackageIcon} from '@sanity/icons'

const SINGLETONS = ['siteSettings']

export const structure: StructureResolver = (S) =>
  S.list()
    .title('SahDCoiff')
    .items([
      S.listItem()
        .title('Paramètres du salon')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),

      S.divider(),

      S.listItem()
        .title('Réalisations')
        .icon(ImageIcon)
        .child(
          S.list()
            .title('Réalisations')
            .items([
              S.documentTypeListItem('hairstyle').title('Coiffures'),
              S.documentTypeListItem('category').title('Catégories'),
            ]),
        ),

      S.listItem()
        .title('Boutique')
        .icon(PackageIcon)
        .child(
          S.list()
            .title('Boutique')
            .items([
              S.documentTypeListItem('product').title('Produits'),
              S.documentTypeListItem('productCategory').title('Catégories de produits'),
            ]),
        ),

      S.divider(),

      ...S.documentTypeListItems().filter(
        (listItem) =>
          !SINGLETONS.includes(listItem.getId() as string) &&
          !['hairstyle', 'category', 'product', 'productCategory'].includes(
            listItem.getId() as string,
          ),
      ),
    ])
