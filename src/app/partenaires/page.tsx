import { fetchAPI } from "@/lib/strapi";
import type { StrapiListResponse } from "@/types/strapi";

interface Partner { name: string; slug: string; website?: string }

export default async function PartenairesPage() {
  let partners: Partner[] = [];
  try {
    const res = await fetchAPI<StrapiListResponse<Partner>>("/api/partners?fields=name,slug,website&sort=name:asc");
    partners = res.data.map((p: any) => p.attributes);
  } catch {
    partners = [
      { name: "Maison Lumière", slug: "maison-lumiere", website: "#" },
      { name: "Studio Éclat", slug: "studio-eclat", website: "#" },
    ];
  }
  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Partenaires</h1>
      <p className="text-foreground/80 mt-2">Nos collaborations et soutiens.</p>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {partners.map((p) => (
          <a key={p.name} href={p.website || "#"} className="rounded-lg border border-white/10 p-6 text-center hover:bg-white/5">
            <div className="text-gold font-medium">{p.name}</div>
            <div className="text-xs text-foreground/60 mt-1">Partenaire</div>
          </a>
        ))}
      </div>
    </div>
  );
}
