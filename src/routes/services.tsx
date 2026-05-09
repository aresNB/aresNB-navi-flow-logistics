import { createFileRoute, Link } from "@tanstack/react-router";
import { Anchor, CheckCircle2, FileText, Globe2, Plane, Ship, Truck, Warehouse } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — OTC Transit & Logistique" },
      { name: "description", content: "Transit international, dédouanement, fret maritime et aérien, entreposage, livraison last-mile. Découvrez tous les services OTC." },
      { property: "og:title", content: "Services — OTC" },
      { property: "og:description", content: "Une gamme complète de services logistiques pour vos imports et exports." },
    ],
  }),
  component: Services,
});

const services = [
  { icon: Ship, title: "Fret Maritime", desc: "Conteneurs FCL et LCL au départ des principaux ports mondiaux. Tarifs compétitifs et délais maîtrisés." },
  { icon: Plane, title: "Fret Aérien", desc: "Solutions express et standard pour vos marchandises urgentes ou de haute valeur." },
  { icon: Truck, title: "Transport Routier", desc: "Distribution dans toute l'Afrique de l'Ouest avec une flotte moderne et géolocalisée." },
  { icon: FileText, title: "Dédouanement", desc: "Procédures d'import/export simplifiées par nos commissionnaires agréés en douane." },
  { icon: Warehouse, title: "Entreposage", desc: "Stockage sécurisé courte et longue durée dans nos entrepôts à Dakar." },
  { icon: Anchor, title: "Transit Portuaire", desc: "Manutention, consignation et opérations portuaires au port autonome de Dakar." },
  { icon: Globe2, title: "Conseil Logistique", desc: "Audit, optimisation de vos flux et accompagnement à l'international." },
  { icon: CheckCircle2, title: "Assurance Cargo", desc: "Couverture sur-mesure de vos marchandises pendant toute la chaîne de transport." },
];

function Services() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-ink to-ink/80 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-medium uppercase tracking-widest text-brand-glow">Nos services</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">UNE LOGISTIQUE<br />COMPLÈTE & FIABLE.</h1>
          <p className="mt-6 max-w-xl text-white/70">
            De la prise en charge à la livraison finale, OTC déploie une expertise complète pour sécuriser vos chaînes logistiques internationales.
          </p>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <div key={s.title} className={`group rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-card ${i % 5 === 1 ? "bg-brand text-brand-foreground" : "bg-secondary"}`}>
                <div className={`mb-6 flex h-11 w-11 items-center justify-center rounded-xl ${i % 5 === 1 ? "bg-white/20" : "bg-white"}`}>
                  <s.icon className={`h-5 w-5 ${i % 5 === 1 ? "text-white" : "text-brand"}`} />
                </div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${i % 5 === 1 ? "text-white/85" : "text-muted-foreground"}`}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Notre méthode</p>
          <h2 className="mt-2 max-w-2xl text-4xl font-extrabold tracking-tight md:text-5xl">UN PROCESSUS EN 4 ÉTAPES</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              ["01", "Devis", "Vous nous décrivez votre besoin, nous vous répondons sous 24h avec un tarif clair."],
              ["02", "Enlèvement", "Nous prenons en charge votre marchandise au port d'origine ou chez votre fournisseur."],
              ["03", "Transit", "Suivi en temps réel sur la plateforme OTC, alertes WhatsApp et email à chaque étape."],
              ["04", "Livraison", "Dédouanement et acheminement jusqu'à votre porte, où que vous soyez."],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-2xl bg-background p-6 shadow-card">
                <div className="text-4xl font-extrabold text-brand">{n}</div>
                <h3 className="mt-4 text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUARANTEES */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">NOS ENGAGEMENTS</h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Chez OTC, la transparence et la fiabilité sont au cœur de notre promesse. Voici ce qui nous différencie.
              </p>
              <Link to="/contact" className="mt-8 inline-block">
                <Button size="lg" className="rounded-full bg-brand hover:bg-brand-glow">Demander un devis</Button>
              </Link>
            </div>
            <ul className="space-y-4">
              {[
                "Suivi en temps réel sur tous les conteneurs",
                "Devis sous 24h avec tarification transparente",
                "Équipe locale francophone disponible 7j/7",
                "Couverture assurance complète des marchandises",
                "Plateforme digitale et alertes WhatsApp/Email",
                "Réseau d'agents dans 120+ pays",
              ].map((g) => (
                <li key={g} className="flex items-start gap-3 rounded-xl bg-secondary p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span className="text-sm">{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
