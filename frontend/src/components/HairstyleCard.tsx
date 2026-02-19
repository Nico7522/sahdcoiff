import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

interface HairstyleCardProps {
  title: string;
  image?: {
    asset?: { _id: string; url: string; metadata?: { lqip?: string } };
    alt?: string;
  };
  description?: string;
  category?: { title: string };
}

export default function HairstyleCard({
  title,
  image,
  description,
  category,
}: HairstyleCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div className="relative aspect-3/4 overflow-hidden">
        {image?.asset ? (
          <Image
            src={urlFor(image).width(600).height(800).url()}
            alt={image.alt ?? title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
        {category && (
          <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-white">
            {category.title}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-text">{title}</h3>
        {description && (
          <p className="mt-2 line-clamp-2 text-sm text-text-light">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
