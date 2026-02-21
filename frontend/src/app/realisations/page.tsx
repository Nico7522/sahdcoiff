import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { HAIRSTYLES_QUERY, CATEGORIES_QUERY } from "@/sanity/lib/queries";
import HairstyleCard from "@/components/HairstyleCard";
import CategoryFilter from "./CategoryFilter";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Découvrez les réalisations du salon SahDCoiff : coupes, colorations, coiffures de mariage et bien plus encore.",
  openGraph: {
    title: "Nos réalisations | SahDCoiff",
    description:
      "Galerie de coupes, colorations et coiffures réalisées par notre salon SahDCoiff.",
  },
  alternates: {
    canonical: "/realisations",
  },
};

export default async function RealisationsPage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const { categorie } = await searchParams;

  const [hairstyles, categories] = await Promise.all([
    client.fetch(HAIRSTYLES_QUERY),
    client.fetch(CATEGORIES_QUERY),
  ]);

  const filtered =
    categorie && hairstyles
      ? hairstyles.filter(
          (h: { category?: { title: string } }) =>
            h.category?.title === categorie,
        )
      : hairstyles;

  return (
    <>
      {/* Header */}
      <section className="bg-primary-dark py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Nos réalisations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/80">
            Chaque coiffure est une oeuvre unique. Parcourez notre galerie pour
            trouver l&apos;inspiration.
          </p>
        </div>
      </section>

      {/* Filtres + Galerie */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          {categories && categories.length > 0 && (
            <CategoryFilter
              categories={categories}
              activeCategory={categorie}
            />
          )}

          {filtered && filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map(
                (h: {
                  _id: string;
                  title: string;
                  image?: {
                    asset?: {
                      _id: string;
                      url: string;
                      metadata?: { lqip?: string };
                    };
                    alt?: string;
                  };
                  description?: string;
                  category?: { title: string };
                }) => (
                  <HairstyleCard
                    key={h._id}
                    title={h.title}
                    image={h.image}
                    description={h.description}
                    category={h.category}
                  />
                ),
              )}
            </div>
          ) : (
            <p className="mt-10 text-center text-text-light">
              Aucune réalisation trouvée.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
