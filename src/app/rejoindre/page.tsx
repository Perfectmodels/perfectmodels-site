export default function RejoindrePage() {
  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Rejoindre l'agence</h1>
      <p className="text-foreground/80 mt-2 max-w-3xl">
        Nous recherchons des talents motivés répondant à nos critères de sélection. Remplissez le formulaire de candidature ci-dessous.
      </p>

      <form className="mt-8 grid gap-4 max-w-2xl">
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Prénom</label>
          <input required className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Nom</label>
          <input required className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Email</label>
          <input type="email" required className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Téléphone</label>
          <input required className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Ville / Pays</label>
          <input className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Photos (3 à 6)</label>
          <input type="file" multiple accept="image/*" className="px-3 py-2 rounded-md bg-white/5 border border-white/10" />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-foreground/80">Expériences</label>
          <textarea rows={4} className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <button className="mt-2 px-5 py-2.5 rounded-md bg-gold text-black font-medium w-max">Envoyer la candidature</button>
      </form>
    </div>
  );
}
