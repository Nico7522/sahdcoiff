import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

interface ProductCardProps {
  name: string;
  image?: {
    asset?: { _id: string; url: string; metadata?: { lqip?: string } };
    alt?: string;
  };
  description?: string;
  price: number;
  brand?: string;
  productCategory?: { title: string };
}

export default function ProductCard({
  name,
  image,
  description,
  price,
  brand,
  productCategory,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden">
        {image?.asset ? (
          <Image
            src={urlFor(image).width(500).height(500).url()}
            alt={image.alt ?? name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            placeholder={image.asset.metadata?.lqip ? "blur" : "empty"}
            blurDataURL={image.asset.metadata?.lqip}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface">
            <svg
              className="h-16 w-16 text-primary-light"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
        )}
        {productCategory && (
          <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-white">
            {productCategory.title}
          </span>
        )}
      </div>
      <div className="p-5">
        {brand && (
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            {brand}
          </p>
        )}
        <h3 className="mt-1 text-lg font-semibold text-text">{name}</h3>
        {description && (
          <p className="mt-2 line-clamp-2 text-sm text-text-light">
            {description}
          </p>
        )}
        <p className="mt-3 text-xl font-bold text-primary">
          {price.toFixed(2)} &euro;
        </p>
      </div>
    </div>
  );
}
