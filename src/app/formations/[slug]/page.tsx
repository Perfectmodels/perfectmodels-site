import { notFound } from "next/navigation";

const DATA: Record<string, any> = {
  "catwalk": {
    title: "Catwalk (Walking)",
    duration: "4 semaines",
    level: "Débutant à Intermédiaire",
  },
  "pose-photo": {
    title: "Pose photo et expression",
    duration: "3 semaines",
    level: "Tous niveaux",
  },
};

type Params = { params: { slug: string } };

export default function TrainingPage({ params }: Params) {
  const training = DATA[params.slug];
  if (!training) return notFound();

  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">{training.title}</h1>
      <div className="text-foreground/70 mt-1">{training.duration} • {training.level}</div>
      <p className="text-foreground/80 mt-4 max-w-3xl">
        Objectifs, intervenants, et compétences clés abordées pendant la formation.
      </p>

      <form className="mt-8 grid gap-4 max-w-xl">
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Nom complet</label>
          <input required className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Email</label>
          <input type="email" required className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Message</label>
          <textarea rows={4} className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <button className="mt-2 px-5 py-2.5 rounded-md bg-gold text-black font-medium w-max">S'inscrire</button>
      </form>
    </div>
  );
}
