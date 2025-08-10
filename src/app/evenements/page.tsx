import Link from "next/link";
import { fetchAPI } from "@/lib/strapi";
import type { StrapiListResponse, EventItem } from "@/types/strapi";

export default async function EvenementsPage() {
  let events: { title: string; slug: string; date?: string; location?: string }[] = [];
  try {
    const res = await fetchAPI<StrapiListResponse<EventItem>>(
      "/api/events?fields=title,slug,date,location&sort=date:desc"
    );
    events = res.data.map((e) => e.attributes);
  } catch (e) {
    events = [
      { title: "Perfect Fashion Day — Édition 1", slug: "perfect-fashion-day", date: "25 Janvier 2025", location: "Libreville" },
      { title: "Casting International", slug: "casting-international", date: "10 Mars 2025", location: "Paris" },
    ];
  }

  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Événements</h1>
      <p className="text-foreground/80 mt-2">Calendrier et archives de nos événements.</p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((e) => (
          <div key={e.slug} className="rounded-lg border border-white/10 p-6 bg-white/5">
            <div className="text-sm text-foreground/70">{e.date} • {e.location}</div>
            <div className="text-xl font-semibold mt-1">{e.title}</div>
            <div className="mt-4">
              <Link href={`/evenements/${e.slug}`} className="text-gold">Détails →</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
