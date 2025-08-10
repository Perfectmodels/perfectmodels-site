import Link from "next/link";
import { fetchAPI } from "@/lib/strapi";
import type { StrapiListResponse } from "@/types/strapi";

type Training = { title: string; slug: string; duration?: string; level?: string };

export default async function FormationsPage() {
  let trainings: Training[] = [];
  try {
    const res = await fetchAPI<StrapiListResponse<Training>>("/api/trainings?fields=title,slug,duration,level&sort=title:asc");
    trainings = res.data.map((t: any) => t.attributes);
  } catch {
    trainings = [
      { title: "Catwalk (Walking)", slug: "catwalk", duration: "4 semaines", level: "Débutant à Intermédiaire" },
      { title: "Pose photo et expression", slug: "pose-photo", duration: "3 semaines", level: "Tous niveaux" },
    ];
  }
  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Formations</h1>
      <p className="text-foreground/80 mt-2">Programmes pour développer votre carrière de mannequin.</p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {trainings.map((t) => (
          <div key={t.slug} className="rounded-lg border border-white/10 p-6 bg-white/5">
            <div className="text-xl font-semibold">{t.title}</div>
            <div className="text-sm text-foreground/70 mt-1">{t.duration} • {t.level}</div>
            <div className="mt-4">
              <Link href={`/formations/${t.slug}`} className="text-gold">Détails et inscription →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
