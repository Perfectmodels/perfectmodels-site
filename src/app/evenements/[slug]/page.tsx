import { notFound } from "next/navigation";
import { fetchAPI } from "@/lib/strapi";
import type { StrapiListResponse, EventItem } from "@/types/strapi";

type Params = { params: { slug: string } };

async function getEvent(slug: string) {
  try {
    const res = await fetchAPI<StrapiListResponse<EventItem>>(
      `/api/events?filters[slug][$eq]=${slug}&populate=gallery`
    );
    return res.data[0];
  } catch {
    return null;
  }
}

export default async function EventPage({ params }: Params) {
  const item = await getEvent(params.slug);
  const event = item?.attributes || null;
  if (!event) return notFound();

  return (
    <div className="py-10">
      <div className="text-sm text-foreground/70">{event.date} • {event.location}</div>
      <h1 className="text-3xl font-semibold mt-1">{event.title}</h1>
      <p className="text-foreground/80 mt-4 max-w-3xl">
        La première édition de notre événement phare a marqué l'histoire de la mode gabonaise.
        Revivez les moments forts de cette soirée d'exception.
      </p>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
        {(event.gallery?.data?.length ? event.gallery.data : Array.from({ length: 6 })).map((_, i: number) => (
          <div key={i} className="aspect-[4/3] rounded-md border border-white/10 bg-black/20" />
        ))}
      </div>
    </div>
  );
}
