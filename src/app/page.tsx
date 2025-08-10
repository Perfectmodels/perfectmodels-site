import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(1200px_600px_at_50%_-10%,rgba(193,163,95,0.25),transparent),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]">
        <div className="relative z-10 px-6 py-20 sm:py-28 text-center">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Révélons ensemble la <span className="text-gold">beauté intemporelle</span>
          </h1>
          <p className="mt-4 text-foreground/80 max-w-2xl mx-auto">
            Depuis plus de 15 ans, Perfect Models Management accompagne les talents vers
            les collaborations les plus prestigieuses.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/talents" className="px-5 py-2.5 rounded-md bg-gold text-black font-medium">
              Découvrir nos mannequins
            </Link>
            <Link href="/rejoindre" className="px-5 py-2.5 rounded-md border border-gold text-gold font-medium">
              Devenir mannequin
            </Link>
          </div>
        </div>
      </section>

      {/* Mise en avant des talents */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Nos talents</h2>
          <Link href="/talents" className="text-sm text-gold hover:underline">Voir tous</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {["Juliana Diane", "Vanessa", "Mirabelle"].map((name, i) => (
            <div key={i} className="group overflow-hidden rounded-lg border border-white/10">
              <div className="aspect-[3/4] bg-[url('/window.svg')] bg-center bg-no-repeat bg-[length:64px] bg-black/20" />
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium">{name}</div>
                  <div className="text-xs text-foreground/60">Professionnelle</div>
                </div>
                <Link href={`/talents/${name.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm text-gold">Profil →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Événement mis en avant */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Événement exclusif</h2>
          <Link href="/evenements" className="text-sm text-gold hover:underline">Tous les événements</Link>
        </div>
        <div className="rounded-xl border border-white/10 p-6 bg-white/5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-sm text-foreground/70">25 Janvier 2025 • Libreville</div>
              <div className="text-xl font-semibold mt-1">Perfect Fashion Day — Édition 1</div>
              <p className="text-foreground/80 mt-2 max-w-2xl">
                Une soirée exceptionnelle réunissant 9 stylistes et plus de 17 mannequins. Découvrez les moments forts.
              </p>
            </div>
            <Link href="/evenements/perfect-fashion-day" className="px-5 py-2.5 rounded-md bg-gold text-black font-medium w-max">Découvrir l'événement</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
