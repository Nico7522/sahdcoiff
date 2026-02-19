"use client";

import Link from "next/link";

interface CategoryFilterProps {
  categories: { _id: string; title: string }[];
  activeCategory?: string;
}

export default function CategoryFilter({
  categories,
  activeCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href="/realisations"
        className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
          !activeCategory
            ? "bg-primary text-white"
            : "bg-surface text-text hover:bg-primary-light/50"
        }`}
      >
        Toutes
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat._id}
          href={`/realisations?categorie=${encodeURIComponent(cat.title)}`}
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
