import Link from "next/link";
import MobileNav from "./MobileNav";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/produits", label: "Produits" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary-light/30 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-primary"
        >
          SahDCoiff
        </Link>

        <nav className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="mailto:contact@sahdcoiff.com"
          className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark md:inline-block"
        >
          Nous contacter
        </a>

        <MobileNav navLinks={navLinks} />
      </div>
    </header>
  );
}
