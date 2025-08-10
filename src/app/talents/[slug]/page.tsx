import { notFound } from "next/navigation";
import Image from "next/image";
import { fetchAPI, getStrapiURL } from "@/lib/strapi";
import type { StrapiListResponse, Talent } from "@/types/strapi";

type Params = { params: { slug: string } };

async function getTalent(slug: string) {
  try {
    const res = await fetchAPI<StrapiListResponse<Talent>>(
      `/api/talents?filters[slug][$eq]=${slug}&populate=portrait`
    );
    return res.data[0];
  } catch {
    return null;
  }
}

export default async function TalentProfile({ params }: Params) {
  const item = await getTalent(params.slug);
  const profile = item?.attributes || null;
  if (!profile) return notFound();

  const portraitUrl = profile.portrait?.data?.attributes?.url;

  return (
    <div className="py-10">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {portraitUrl ? (
          <div className="aspect-[3/4] rounded-lg border border-white/10 overflow-hidden relative">
            <Image
              src={portraitUrl.startsWith("http") ? portraitUrl : getStrapiURL(portraitUrl)}
              alt={profile.portrait?.data?.attributes?.alternativeText || profile.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        ) : (
          <div className="aspect-[3/4] rounded-lg border border-white/10 bg-black/20 bg-[url('/window.svg')] bg-center bg-no-repeat bg-[length:96px]" />
        )}
        <div>
          <h1 className="text-3xl font-semibold">{profile.name}</h1>
          <div className="text-gold mt-1">{profile.level}</div>
          <p className="text-foreground/80 mt-4">
            Bio courte du mannequin. Expériences, collaborations et spécificités.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-foreground/60">Hauteur</div>
              <div>178 cm</div>
            </div>
            <div>
              <div className="text-foreground/60">Poitrine</div>
              <div>84 cm</div>
            </div>
            <div>
              <div className="text-foreground/60">Taille</div>
              <div>60 cm</div>
            </div>
            <div>
              <div className="text-foreground/60">Hanches</div>
              <div>90 cm</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Portfolio</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-md border border-white/10 bg-black/20" />
          ))}
        </div>
      </div>
    </div>
  );
}
