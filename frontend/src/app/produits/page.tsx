import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import {
  PRODUCTS_QUERY,
  PRODUCT_CATEGORIES_QUERY,
} from "@/sanity/lib/queries";
import ProductCard from "@/components/ProductCard";
import ProductCategoryFilter from "./ProductCategoryFilter";

export const metadata: Metadata = {
  title: "Produits",
  description:
    "Retrouvez notre sélection de produits capillaires professionnels : shampoings, soins, styling et plus.",
};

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
          (p: { productCategory?: { title: string } }) =>
            p.productCategory?.title === categorie,
        )
      : products;

  return (
    <>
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
              {filtered.map(
                (p: {
                  _id: string;
                  name: string;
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
                  productCategory?: { title: string };
                }) => (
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
