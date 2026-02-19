import { defineQuery } from "next-sanity";

export const SITE_SETTINGS_QUERY = defineQuery(/* groq */ `
  *[_type == "siteSettings"][0] {
    salonName,
    description,
    heroImage {
      asset->{ _id, url, metadata { lqip, dimensions { width, height } } },
      alt
    },
    heroTitle,
    heroSubtitle,
    phone,
    email,
    address,
    tva,
    schedule[] { _key, day, hours },
    instagram,
    facebook
  }
`);

export const HAIRSTYLES_QUERY = defineQuery(/* groq */ `
  *[_type == "hairstyle"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    image {
      asset->{ _id, url, metadata { lqip, dimensions { width, height } } },
      alt
    },
    description,
    category->{ _id, title }
  }
`);

export const HAIRSTYLES_PREVIEW_QUERY = defineQuery(/* groq */ `
  *[_type == "hairstyle"] | order(_createdAt desc) [0...6] {
    _id,
    title,
    "slug": slug.current,
    image {
      asset->{ _id, url, metadata { lqip, dimensions { width, height } } },
      alt
    },
    description,
    category->{ _id, title }
  }
`);

export const CATEGORIES_QUERY = defineQuery(/* groq */ `
  *[_type == "category"] | order(title asc) {
    _id,
    title
  }
`);

export const PRODUCTS_QUERY = defineQuery(/* groq */ `
  *[_type == "product"] | order(_createdAt desc) {
    _id,
    name,
    "slug": slug.current,
    image {
      asset->{ _id, url, metadata { lqip, dimensions { width, height } } },
      alt
    },
    description,
    price,
    brand,
    productCategory->{ _id, title }
  }
`);

export const PRODUCT_CATEGORIES_QUERY = defineQuery(/* groq */ `
  *[_type == "productCategory"] | order(title asc) {
    _id,
    title
  }
`);
