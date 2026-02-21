import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  PRODUCTS_QUERY,
  PRODUCT_CATEGORIES_QUERY,
} from "@/sanity/lib/queries";
import ProductCard from "@/components/ProductCard";
import ProductCategoryFilter from "./ProductCategoryFilter";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Produits",
  description:
    "Retrouvez notre sélection de produits capillaires professionnels chez SahDCoiff : shampoings, soins, colorations, styling et plus encore.",
  openGraph: {
    title: "Nos produits | SahDCoiff",
    description:
      "Produits capillaires professionnels sélectionnés par votre salon SahDCoiff.",
  },
  alternates: {
    canonical: "/produits",
  },
};

interface Product {
  _id: string;
  name: string;
  slug?: string;
  image?: {
    asset?: {
      _id: string;
      url: string;
      metadata?: { lqip?: string };
    };
    alt?: string;
  };
  description?: string;
  price: number;
  brand?: string;
  productCategory?: { _id: string; title: string };
}

function buildProductListJsonLd(products: Product[]) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sahdcoiff.com";

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Produits capillaires SahDCoiff",
    url: `${siteUrl}/produits`,
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: p.description,
        brand: p.brand ? { "@type": "Brand", name: p.brand } : undefined,
        image: p.image?.asset
          ? urlFor(p.image).width(500).height(500).url()
          : undefined,
        offers: {
          "@type": "Offer",
          price: p.price,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };
}

export default async function ProduitsPage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const { categorie } = await searchParams;

  const [products, categories] = await Promise.all([
    client.fetch(PRODUCTS_QUERY),
    client.fetch(PRODUCT_CATEGORIES_QUERY),
  ]);

  const filtered =
    categorie && products
      ? products.filter(
          (p: Product) => p.productCategory?.title === categorie,
        )
      : products;

  const jsonLd = products ? buildProductListJsonLd(products) : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* Header */}
      <section className="bg-primary-dark py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Nos produits
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Des produits professionnels sélectionnés pour prendre soin de vos
            cheveux au quotidien.
          </p>
        </div>
      </section>

      {/* Filtres + Grille */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          {categories && categories.length > 0 && (
            <ProductCategoryFilter
              categories={categories}
              activeCategory={categorie}
            />
          )}

          {filtered && filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p: Product) => (
                  <ProductCard
                    key={p._id}
                    name={p.name}
                    image={p.image}
                    description={p.description}
                    price={p.price}
                    brand={p.brand}
                    productCategory={p.productCategory}
                  />
                ),
              )}
            </div>
          ) : (
            <p className="mt-10 text-center text-text-light">
              Aucun produit trouvé.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
