"use client";

import Link from "next/link";

interface ProductCategoryFilterProps {
  categories: { _id: string; title: string }[];
  activeCategory?: string;
}

export default function ProductCategoryFilter({
  categories,
  activeCategory,
}: ProductCategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href="/produits"
        className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
          !activeCategory
            ? "bg-primary text-white"
            : "bg-surface text-text hover:bg-primary-light/50"
        }`}
      >
        Tous
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat._id}
          href={`/produits?categorie=${encodeURIComponent(cat.title)}`}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
            activeCategory === cat.title
              ? "bg-primary text-white"
              : "bg-surface text-text hover:bg-primary-light/50"
          }`}
        >
          {cat.title}
        </Link>
      ))}
    </div>
  );
}
