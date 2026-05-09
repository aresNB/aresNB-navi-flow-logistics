import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Plane, Search, Ship, Truck, Warehouse } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroPort from "@/assets/hero-port.jpg";
import cargoIllu from "@/assets/cargo-illustration.png";
import trackingBg from "@/assets/tracking-banner.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OTC — Votre cargo en temps réel | Import/Export Sénégal" },
      { name: "description", content: "OTC : suivi de cargaison en temps réel, transit international et dédouanement à Dakar et en Afrique de l'Ouest." },
      { property: "og:title", content: "OTC — Plateforme Digitale Import/Export" },
      { property: "og:description", content: "Suivez vos cargaisons en temps réel. Transit, dédouanement, fret maritime et aérien." },
    ],
  }),
  component: Home,
});

const services = [
  { icon: Ship, title: "Transit International", desc: "Coordination complète de vos expéditions maritimes et aériennes avec suivi en temps réel depuis le port d'origine jusqu'à Dakar." },
  { icon: FileText, title: "Dédouanement", desc: "Gestion de toutes vos procédures d'importation et d'exportation pour les marchés d'Afrique de l'Ouest et au-delà." },
  { icon: Plane, title: "Fret Aérien", desc: "Solutions express pour les marchandises urgentes et de haute valeur avec garantie de délais." },
  { icon: Warehouse, title: "Entreposage", desc: "Stockage sécurisé et gestion d'inventaire dans nos entrepôts certifiés au cœur de Dakar." },
  { icon: Truck, title: "Livraison Last-Mile", desc: "Acheminement de votre cargaison directement à votre porte, partout au Sénégal et en Afrique de l'Ouest." },
];

function Home() {
  const [trackId, setTrackId] = useState("");
  return (
    <SiteLayout transparentHeader>
      {/* HERO */}
      <section className="relative h-[88vh] min-h-[640px] w-full overflow-hidden">
        <img src={heroPort} alt="Port de Dakar la nuit" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/80" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center text-white">
          <span className="mb-4 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest backdrop-blur">
            Import / Export · Transit · Logistique
          </span>
          <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
            VOTRE CARGO,<br />EN TEMPS<br />RÉEL
          </h1>
          <p className="mt-6 max-w-xl text-base text-white/80 md:text-lg">
            Suivez chaque étape de vos expéditions internationales depuis votre téléphone, partout, à tout moment.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link to="/services">
              <Button variant="secondary" size="lg" className="rounded-full">Découvrez nos services →</Button>
            </Link>
            <Link to="/suivi-cargo">
              <Button size="lg" className="rounded-full bg-brand hover:bg-brand-glow">
                <Search className="mr-2 h-4 w-4" /> Suivre ma cargaison
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="flex justify-center">
              <img src={cargoIllu} alt="Carte du monde des cargaisons OTC" className="w-full max-w-md" width={1024} height={1024} loading="lazy" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Nos services</p>
              <h2 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">UN TRANSIT<br />SANS FRONTIÈRES</h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                De l'origine à la livraison finale, OTC prend en charge chaque étape de votre chaîne logistique internationale.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6">
                {[["120+", "Pays desservis"], ["8K+", "Conteneurs/an"], ["99%", "Livraisons à temps"]].map(([n, l]) => (
                  <div key={l}>
                    <div className="text-3xl font-bold text-brand">{n}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRACKING BANNER */}
      <section className="bg-background pb-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="relative overflow-hidden rounded-3xl">
            <img src={trackingBg} alt="Avion cargo au coucher du soleil" className="absolute inset-0 h-full w-full object-cover" width={1920} height={800} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-brand/30" />
            <div className="relative grid gap-10 p-8 md:grid-cols-2 md:p-16">
              <div className="text-white">
                <p className="text-sm font-medium uppercase tracking-wider opacity-80">Tracking rapide — Entrez votre numéro de conteneur</p>
                <form
                  onSubmit={(e) => { e.preventDefault(); if (trackId) window.location.href = `/suivi-cargo?id=${encodeURIComponent(trackId)}`; }}
                  className="mt-6 flex max-w-md gap-2 rounded-full bg-white/95 p-2 shadow-elegant"
                >
                  <Input value={trackId} onChange={(e) => setTrackId(e.target.value)} placeholder="Ex: MSHU1038239" className="border-0 bg-transparent text-ink shadow-none focus-visible:ring-0" />
                  <Button type="submit" className="rounded-full bg-brand px-6 hover:bg-brand-glow">Suivre</Button>
                </form>
              </div>
              <div className="text-right text-white">
                <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Pourquoi OTC ?</p>
                <h3 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">L'EXCELLENCE<br />LOGISTIQUE<br />LOCALEMENT.</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES CARDS */}
      <section className="bg-background pb-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Nos services</p>
          <h2 className="mt-2 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">UN TRANSIT<br />SANS FRONTIÈRES</h2>
          <p className="mt-4 max-w-lg text-muted-foreground">
            De l'origine à la livraison finale, OTC prend en charge chaque étape de votre chaîne logistique internationale.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((s, i) => {
              const featured = i === 1;
              return (
                <div
                  key={s.title}
                  className={`group rounded-2xl p-6 transition-all hover:-translate-y-1 ${featured ? "bg-brand text-brand-foreground shadow-elegant" : "bg-secondary text-foreground hover:shadow-card"}`}
                >
                  <div className={`mb-6 flex h-11 w-11 items-center justify-center rounded-xl ${featured ? "bg-white/20" : "bg-white"}`}>
                    <s.icon className={`h-5 w-5 ${featured ? "text-white" : "text-brand"}`} />
                  </div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${featured ? "text-white/85" : "text-muted-foreground"}`}>{s.desc}</p>
                  <Link to="/services" className={`mt-6 inline-flex items-center gap-1 text-sm font-medium ${featured ? "text-white" : "text-brand"}`}>
                    En savoir plus <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
