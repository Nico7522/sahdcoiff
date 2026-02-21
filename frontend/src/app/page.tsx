import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  SITE_SETTINGS_QUERY,
  HAIRSTYLES_PREVIEW_QUERY,
} from "@/sanity/lib/queries";
import HairstyleCard from "@/components/HairstyleCard";

export const revalidate = 3600;

function buildLocalBusinessJsonLd(settings: {
  salonName?: string;
  description?: string;
  phone?: string;
  email?: string;
  address?: string;
  schedule?: { day: string; hours: string }[];
  instagram?: string;
  facebook?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: settings.salonName ?? "SahDCoiff",
    description:
      settings.description ??
      "Salon de coiffure expert en coupes, colorations et coiffures tendances.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sahdcoiff.com",
    telephone: settings.phone,
    email: settings.email,
    address: settings.address
      ? {
          "@type": "PostalAddress",
          streetAddress: settings.address,
        }
      : undefined,
    sameAs: [settings.instagram, settings.facebook].filter(Boolean),
  };
}

export default async function HomePage() {
  const [settings, hairstyles] = await Promise.all([
    client.fetch(SITE_SETTINGS_QUERY),
    client.fetch(HAIRSTYLES_PREVIEW_QUERY),
  ]);

  const jsonLd = settings ? buildLocalBusinessJsonLd(settings) : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-primary-dark">
        {settings?.heroImage?.asset ? (
          <Image
            src={urlFor(settings.heroImage).width(1920).height(1080).url()}
            alt={settings.heroImage.alt ?? "SahDCoiff salon"}
            fill
            className="object-cover opacity-40"
            priority
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary-dark to-primary" />
        )}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
            {settings?.heroTitle ?? "SahDCoiff"}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            {settings?.heroSubtitle ??
              "L'art de la coiffure au service de votre beauté"}
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#telephone"
              className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-light"
            >
              Prendre rendez-vous
            </a>
            <Link
              href="/realisations"
              className="rounded-full border-2 border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Voir nos réalisations
            </Link>
          </div>
        </div>
      </section>

      {/* Infos salon */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-text md:text-4xl">
              Votre salon
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-text-light">
              {settings?.description ??
                "Un espace dédié à votre bien-être et votre beauté, avec des professionnels passionnés."}
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* Adresse */}
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-text">Adresse</h3>
              <p className="mt-2 whitespace-pre-line text-sm text-text-light">
                {settings?.address ??
                  "12 Rue de la Beauté\n75001 Paris, France"}
              </p>
            </div>

            {/* Téléphone */}
            <div id="telephone" className="scroll-mt-24 rounded-2xl bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-text">
                Téléphone
              </h3>
              <a
                href={`tel:${settings?.phone ?? "+33612345678"}`}
                className="mt-2 inline-block text-sm text-primary hover:underline"
              >
                {settings?.phone ?? "06 12 34 56 78"}
              </a>
              {settings?.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="mt-1 block text-sm text-text-light hover:text-primary"
                >
                  {settings.email}
                </a>
              )}
            </div>

            {/* Horaires */}
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-text">
                Horaires
              </h3>
              {settings?.schedule && settings.schedule.length > 0 ? (
                <ul className="mt-2 space-y-1 text-sm text-text-light">
                  {settings.schedule.map(
                    (item: { _key: string; day: string; hours: string }) => (
                      <li key={item._key} className="flex justify-between gap-4">
                        <span className="font-medium text-text">
                          {item.day}
                        </span>
                        <span>{item.hours}</span>
                      </li>
                    ),
                  )}
                </ul>
              ) : (
                <ul className="mt-2 space-y-1 text-sm text-text-light">
                  <li className="flex justify-between gap-4">
                    <span className="font-medium text-text">Lun - Ven</span>
                    <span>9h - 19h</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span className="font-medium text-text">Samedi</span>
                    <span>9h - 17h</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span className="font-medium text-text">Dimanche</span>
                    <span>Fermé</span>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Aperçu réalisations */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-text md:text-4xl">
                Nos réalisations
              </h2>
              <p className="mt-2 text-text-light">
                Découvrez notre savoir-faire
              </p>
            </div>
            <Link
              href="/realisations"
              className="hidden text-sm font-semibold text-primary hover:text-primary-dark md:inline-block"
            >
              Voir tout &rarr;
            </Link>
          </div>

          {hairstyles && hairstyles.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {hairstyles.map(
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
              Les réalisations arrivent bientôt...
            </p>
          )}

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/realisations"
              className="text-sm font-semibold text-primary hover:text-primary-dark"
            >
              Voir toutes les réalisations &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Envie d&apos;un nouveau look ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Prenez rendez-vous dès maintenant et laissez nos experts sublimer
            votre style.
          </p>
          <a
            href={`tel:${settings?.phone ?? "+33612345678"}`}
            className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-light"
          >
            Appeler maintenant
          </a>
        </div>
      </section>
    </>
  );
}
