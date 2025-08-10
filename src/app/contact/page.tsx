export default function ContactPage() {
  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="text-foreground/80 mt-2">Nous écrire ou nous appeler.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-8">
        <form className="grid gap-4">
          <div className="grid gap-1">
            <label className="text-sm text-foreground/80">Nom</label>
            <input className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
          </div>
          <div className="grid gap-1">
            <label className="text-sm text-foreground/80">Email</label>
            <input type="email" className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
          </div>
          <div className="grid gap-1">
            <label className="text-sm text-foreground/80">Message</label>
            <textarea rows={5} className="px-3 py-2 rounded-md bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-gold" />
          </div>
          <button className="mt-2 px-5 py-2.5 rounded-md bg-gold text-black font-medium w-max">Envoyer</button>
        </form>

        <div className="text-sm">
          <div className="font-medium">Coordonnées</div>
          <ul className="mt-2 space-y-1 text-foreground/80">
            <li>perfectmodels.ga@gmail.com</li>
            <li>+241 77 50 79 50</li>
            <li>Libreville, Gabon</li>
          </ul>
          <div className="mt-6">
            <div className="font-medium">Localisation</div>
            <div className="mt-2 rounded-lg border border-white/10 bg-white/5 aspect-[4/3] flex items-center justify-center text-foreground/60">
              Carte interactive (à intégrer)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
