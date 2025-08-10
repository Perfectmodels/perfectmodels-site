import Link from "next/link";
import { fetchAPI } from "@/lib/strapi";
import type { StrapiListResponse, Talent } from "@/types/strapi";

const filters = [
  { key: "genre", options: ["Tous", "Femmes", "Hommes"] },
  { key: "niveau", options: ["Tous", "Professionnels", "Émergents"] },
];

export default async function TalentsPage() {
  let items: { name: string; slug: string; level?: string }[] = [];
  try {
    const res = await fetchAPI<StrapiListResponse<Talent>>(
      "/api/talents?fields=name,slug,level&sort=name:asc"
    );
    items = res.data.map((t) => ({
      name: t.attributes.name,
      slug: t.attributes.slug,
      level: t.attributes.level,
    }));
  } catch (e) {
    items = [
      { name: "Juliana Diane", slug: "juliana-diane", level: "Professionnelle" },
      { name: "Vanessa", slug: "vanessa", level: "Professionnelle" },
      { name: "Mirabelle", slug: "mirabelle", level: "Émergente" },
      { name: "Cassandra", slug: "cassandra", level: "Professionnelle" },
      { name: "Rosnel", slug: "rosnel", level: "Émergent" },
      { name: "Flora", slug: "flora", level: "Professionnelle" },
    ];
  }

  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Talents</h1>
      <p className="text-foreground/80 mt-2">Découvrez notre catalogue de mannequins.</p>

      <div className="mt-6 flex gap-3 flex-wrap">
        {filters.map((f) => (
          <div key={f.key} className="flex items-center gap-2 text-sm">
            <span className="text-foreground/60 capitalize">{f.key}:</span>
            <div className="flex rounded-md overflow-hidden border border-white/10">
              {f.options.map((opt) => (
                <button key={opt} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-foreground/80">
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((t) => (
          <div key={t.slug} className="group overflow-hidden rounded-lg border border-white/10">
            <div className="aspect-[3/4] bg-black/20 bg-[url('/window.svg')] bg-center bg-no-repeat bg-[length:64px]" />
            <div className="p-4 flex items-center justify-between">
              <div>
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-foreground/60">{t.level}</div>
              </div>
              <Link href={`/talents/${t.slug}`} className="text-sm text-gold">Profil →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
