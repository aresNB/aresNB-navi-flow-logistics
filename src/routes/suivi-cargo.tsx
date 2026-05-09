import { createFileRoute } from "@tanstack/react-router";
import { Bell, CheckCircle2, Clock, Download, MapPin, Package, Search, Ship, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PaymentModal } from "@/components/site/PaymentModal";
import { z } from "zod";

export const Route = createFileRoute("/suivi-cargo")({
  validateSearch: (s) => z.object({ id: z.string().optional() }).parse(s),
  head: () => ({
    meta: [
      { title: "Suivi Cargo — OTC | Tracking en temps réel" },
      { name: "description", content: "Suivez votre conteneur OTC en temps réel : position GPS, étapes, facture, paiement et alertes WhatsApp." },
      { property: "og:title", content: "Suivi Cargo — OTC" },
      { property: "og:description", content: "Tracking conteneur en temps réel sur carte interactive." },
    ],
  }),
  component: Tracking,
});

const STEPS = [
  { label: "Chargement port d'origine", city: "Shanghai, CN", date: "12 Avr 2026", icon: Package, done: true },
  { label: "En transit maritime", city: "Océan Indien", date: "18 Avr 2026", icon: Ship, done: true },
  { label: "Escale", city: "Algésiras, ES", date: "28 Avr 2026", icon: MapPin, done: true },
  { label: "Arrivée Port de Dakar", city: "Dakar, SN", date: "05 Mai 2026", icon: Ship, done: false, current: true },
  { label: "Dédouanement", city: "Dakar, SN", date: "Estimé 07 Mai", icon: CheckCircle2, done: false },
  { label: "Livraison finale", city: "Dakar — Plateau", date: "Estimé 09 Mai", icon: Truck, done: false },
];

function Tracking() {
  const search = Route.useSearch();
  const [query, setQuery] = useState(search.id ?? "");
  const [payOpen, setPayOpen] = useState(false);
  const submitted = search.id ?? "";

  const progress = useMemo(() => (STEPS.filter((s) => s.done).length / STEPS.length) * 100 + 8, []);

  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-ink to-ink/85 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-medium uppercase tracking-widest text-brand-glow">Suivi Cargo</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-extrabold tracking-tight md:text-6xl">VOTRE CARGAISON,<br />EN UN COUP D'ŒIL.</h1>
          <form
            onSubmit={(e) => { e.preventDefault(); if (query) window.location.search = `?id=${encodeURIComponent(query)}`; }}
            className="mt-10 flex max-w-2xl gap-2 rounded-full bg-white p-2 shadow-elegant"
          >
            <div className="flex flex-1 items-center gap-2 px-4">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Numéro de conteneur (ex: MSHU1038239)" className="border-0 bg-transparent text-ink shadow-none focus-visible:ring-0" />
            </div>
            <Button type="submit" size="lg" className="rounded-full bg-brand px-8 hover:bg-brand-glow">Rechercher</Button>
          </form>
        </div>
      </section>

      {!submitted ? (
        <section className="bg-background py-24">
          <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
            <Package className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-2xl font-bold">Entrez un numéro de conteneur</h2>
            <p className="mt-2 text-muted-foreground">Saisissez votre identifiant ci-dessus pour visualiser la position et l'avancement de votre cargaison en temps réel.</p>
            <p className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">Exemples : MSHU1038239 · OOLU7512330 · CMAU4451100</p>
          </div>
        </section>
      ) : (
        <section className="bg-background py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 md:px-8 lg:grid-cols-3">
            {/* MAP */}
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-3xl border bg-card shadow-card">
                <div className="flex items-center justify-between border-b p-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Conteneur</p>
                    <p className="font-mono text-lg font-bold">{submitted}</p>
                  </div>
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">EN TRANSIT</span>
                </div>
                <FakeMap progress={progress} />
                <div className="grid grid-cols-3 gap-2 border-t p-4 text-center text-xs">
                  <div><p className="text-muted-foreground">Origine</p><p className="font-semibold">Shanghai 🇨🇳</p></div>
                  <div><p className="text-muted-foreground">Position</p><p className="font-semibold">Atlantique</p></div>
                  <div><p className="text-muted-foreground">Destination</p><p className="font-semibold">Dakar 🇸🇳</p></div>
                </div>
              </div>

              {/* TIMELINE */}
              <div className="mt-6 rounded-3xl border bg-card p-6 shadow-card">
                <h3 className="text-lg font-bold">Progression de la cargaison</h3>
                <ol className="mt-6 space-y-5">
                  {STEPS.map((s) => (
                    <li key={s.label} className="flex gap-4">
                      <div className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${s.done ? "bg-brand text-white" : s.current ? "bg-brand/15 text-brand ring-4 ring-brand/20" : "bg-secondary text-muted-foreground"}`}>
                        <s.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 pb-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold">{s.label}</p>
                          <p className="text-xs text-muted-foreground">{s.date}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">{s.city}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* SIDEBAR */}
            <div className="space-y-6">
              <div className="rounded-3xl border bg-card p-6 shadow-card">
                <h3 className="font-bold">Détails de l'expédition</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  {[
                    ["Type", "FCL — 40' HC"], ["Poids", "18 540 kg"], ["Marchandise", "Électronique grand public"],
                    ["Transporteur", "OTC Lines"], ["BL", "OTC-2026-04-1142"], ["ETA", "09 Mai 2026"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-dashed pb-2 last:border-0">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-glow p-6 text-white shadow-elegant">
                <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Facture</p>
                <p className="mt-2 text-3xl font-extrabold">2 145 000 FCFA</p>
                <p className="mt-1 text-sm opacity-80">Échéance : 12 Mai 2026</p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button variant="secondary" className="w-full rounded-full"><Download className="mr-2 h-4 w-4" />Télécharger</Button>
                  <Button onClick={() => setPayOpen(true)} className="w-full rounded-full bg-ink text-white hover:bg-ink/80">Payer en ligne</Button>
                </div>
              </div>
              <PaymentModal open={payOpen} onClose={() => setPayOpen(false)} amount="2 145 000 FCFA" reference={submitted || "OTC-2026-04-1142"} />

              <div className="rounded-3xl border bg-card p-6 shadow-card">
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-brand" />
                  <h3 className="font-bold">Alertes</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Recevez chaque mise à jour par WhatsApp et email.</p>
                <div className="mt-4 space-y-2">
                  <Button variant="outline" className="w-full justify-start rounded-full">📱 Activer WhatsApp</Button>
                  <Button variant="outline" className="w-full justify-start rounded-full">✉️ Activer Email</Button>
                </div>
              </div>

              <div className="rounded-3xl border bg-card p-6 shadow-card">
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-brand" />
                  <h3 className="font-bold">Livraison à domicile</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Faites livrer votre marchandise directement chez vous après dédouanement.</p>
                <Button className="mt-4 w-full rounded-full bg-brand hover:bg-brand-glow">Demander la livraison</Button>
              </div>

              <div className="flex items-center gap-3 rounded-3xl border bg-secondary p-4 text-sm">
                <Clock className="h-5 w-5 text-brand" />
                <p>Dernière mise à jour il y a <strong>4 minutes</strong></p>
              </div>
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

function FakeMap({ progress }: { progress: number }) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden bg-[oklch(0.92_0.04_240)]">
      {/* grid */}
      <svg className="absolute inset-0 h-full w-full opacity-40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(0.7 0.05 240)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {/* continents (decorative blobs) */}
      <div className="absolute left-[5%] top-[20%] h-32 w-44 rounded-[40%] bg-[oklch(0.85_0.08_140)] opacity-70" />
      <div className="absolute right-[5%] top-[10%] h-44 w-56 rounded-[45%] bg-[oklch(0.85_0.08_140)] opacity-70" />
      <div className="absolute bottom-[10%] left-[30%] h-40 w-72 rounded-[40%] bg-[oklch(0.85_0.08_140)] opacity-70" />

      {/* route */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 420" preserveAspectRatio="none">
        <path d="M 80 120 Q 300 40 500 200 T 720 320" fill="none" stroke="oklch(0.55 0.24 265)" strokeWidth="3" strokeDasharray="6 6" />
      </svg>

      {/* origin pin */}
      <Pin x="9%" y="25%" label="Shanghai" color="oklch(0.55 0.24 265)" />
      {/* destination pin */}
      <Pin x="86%" y="73%" label="Dakar" color="oklch(0.65 0.22 30)" />

      {/* moving ship */}
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${10 + progress * 0.7}%`, top: "45%" }}>
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-full bg-brand/30" />
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-elegant">
            <Ship className="h-6 w-6" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink shadow">
        🛰️ Position en temps réel · Simulation
      </div>
    </div>
  );
}

function Pin({ x, y, label, color }: { x: string; y: string; label: string; color: string }) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-full" style={{ left: x, top: y }}>
      <div className="flex flex-col items-center">
        <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-ink shadow">{label}</span>
        <MapPin className="mt-0.5 h-7 w-7 drop-shadow" style={{ color }} fill={color} />
      </div>
    </div>
  );
}
