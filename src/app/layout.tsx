import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Perfect Models Management | Agence de Mannequins",
  description:
    "Agence de mannequins valorisant l'excellence et la diversité. Talents, événements, formations et collaborations.",
  metadataBase: new URL("https://perfectmodels.ga"),
  openGraph: {
    title: "Perfect Models Management",
    description:
      "Agence de mannequins valorisant l'excellence et la diversité. Talents, événements, formations et collaborations.",
    type: "website",
    url: "https://perfectmodels.ga",
  },
};

function Header() {
  const nav = [
    { href: "/", label: "Accueil" },
    { href: "/talents", label: "Talents" },
    { href: "/evenements", label: "Événements" },
    { href: "/formations", label: "Formations" },
    { href: "/partenaires", label: "Partenaires" },
    { href: "/rejoindre", label: "Rejoindre" },
    { href: "/contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-wide">
          <span className="text-foreground">Perfect</span>{" "}
          <span className="text-gold">Models</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-foreground/80 hover:text-foreground transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 sm:grid-cols-3 text-sm">
        <div>
          <div className="text-base font-semibold">
            Perfect Models Management
          </div>
          <p className="text-foreground/70 mt-2">
            L'agence de mannequins de référence, révélant les talents d'exception
            et valorisant la diversité.
          </p>
        </div>
        <div>
          <div className="font-medium mb-2">Navigation</div>
          <ul className="space-y-1 text-foreground/80">
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/talents">Talents</Link></li>
            <li><Link href="/evenements">Événements</Link></li>
            <li><Link href="/formations">Formations</Link></li>
            <li><Link href="/partenaires">Partenaires</Link></li>
            <li><Link href="/rejoindre">Rejoindre</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Contact</div>
          <ul className="space-y-1 text-foreground/80">
            <li>perfectmodels.ga@gmail.com</li>
            <li>+241 77 50 79 50</li>
            <li>Libreville, Gabon</li>
          </ul>
          <div className="mt-4 text-xs text-foreground/60">
            © {new Date().getFullYear()} Perfect Models Management. Tous droits
            réservés.
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-8 text-xs text-foreground/60 flex gap-4">
        <Link href="/mentions-legales">Mentions légales</Link>
        <Link href="/confidentialite">Politique de confidentialité</Link>
        <Link href="/cookies">Cookies</Link>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <Header />
        <main className="mx-auto max-w-6xl px-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
