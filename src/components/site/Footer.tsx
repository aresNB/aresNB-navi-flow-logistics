import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/otc-logo.png";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center rounded-xl bg-white/95 px-3 py-2">
              <img src={logo} alt="OTC — Overseas Transit & Cargo" className="h-12 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-white/60">
              Plateforme digitale d'import/export & transit. Suivez vos cargaisons en temps réel, partout en Afrique de l'Ouest.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Instagram, Youtube, Linkedin, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Services", links: [["Transit International", "/services"], ["Dédouanement", "/services"], ["Fret maritime", "/services"], ["Fret aérien", "/services"]] },
            { title: "Entreprise", links: [["À propos", "/a-propos"], ["Suivi Cargo", "/suivi-cargo"], ["Contact", "/contact"], ["Devis", "/contact"]] },
            { title: "Ressources", links: [["FAQ", "/contact"], ["Blog", "#"], ["Support", "/contact"], ["Mentions légales", "#"]] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white/90">{col.title}</h4>
              <ul className="mt-4 space-y-2">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to as string} className="text-sm text-white/60 transition hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center">
          <p>© 2026 OTC — Plateforme Digitale Import/Export. Tous droits réservés.</p>
          <p>Dakar, Sénégal · hello@otc.sn · +221 77 860 89 09</p>
        </div>
      </div>
    </footer>
  );
}
