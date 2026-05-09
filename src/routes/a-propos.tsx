import { createFileRoute } from "@tanstack/react-router";
import { Award, Globe2, Heart, Target, Users } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — OTC | Notre histoire & notre mission" },
      { name: "description", content: "OTC est une entreprise sénégalaise spécialisée dans l'import/export et le transit. Notre mission : digitaliser la logistique en Afrique de l'Ouest." },
      { property: "og:title", content: "À propos — OTC" },
      { property: "og:description", content: "Notre histoire, notre équipe et notre mission." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-ink to-ink/85 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-medium uppercase tracking-widest text-brand-glow">À propos d'OTC</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">CONNECTER L'AFRIQUE<br />AU MONDE.</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            Depuis Dakar, OTC bâtit la nouvelle génération d'opérateurs logistiques : digital, transparent, ancré localement et connecté mondialement.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 md:grid-cols-2 md:px-8">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Notre histoire</p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight md:text-5xl">FONDÉE PAR DES PROFESSIONNELS DU TRANSIT.</h2>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>OTC est née d'un constat simple : en Afrique de l'Ouest, importateurs et exportateurs manquent de visibilité sur leurs cargaisons et perdent des journées entières à courir après une information.</p>
            <p>Nous avons réuni une équipe d'experts du transit, du dédouanement et du digital pour construire une plateforme qui fait gagner du temps, sécurise les flux et rend la logistique transparente.</p>
            <p>Aujourd'hui, nous accompagnons des centaines d'entreprises dans leurs opérations d'import/export, depuis Dakar et au-delà.</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-4 md:px-8">
          {[["8 000+", "Conteneurs traités"], ["120", "Pays partenaires"], ["98%", "Clients satisfaits"], ["24/7", "Support local"]].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="text-5xl font-extrabold text-brand md:text-6xl">{n}</div>
              <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Nos valeurs</p>
          <h2 className="mt-2 max-w-2xl text-4xl font-extrabold tracking-tight md:text-5xl">CE QUI NOUS GUIDE</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Heart, title: "Proximité", desc: "Une équipe locale francophone, joignable et disponible." },
              { icon: Target, title: "Fiabilité", desc: "Des engagements tenus, des délais respectés." },
              { icon: Globe2, title: "Ouverture", desc: "Un réseau d'agents dans plus de 120 pays." },
              { icon: Award, title: "Excellence", desc: "Des process certifiés et une qualité de service constante." },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl bg-secondary p-6">
                <v.icon className="h-8 w-8 text-brand" />
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex items-center gap-3">
            <Users className="h-6 w-6 text-brand" />
            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">L'équipe</p>
          </div>
          <h2 className="mt-2 max-w-2xl text-4xl font-extrabold tracking-tight md:text-5xl">DES EXPERTS À VOTRE SERVICE</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Mazamesso C. Teou", "Directeur Général", "MT"],
              ["Aminata Diallo", "Responsable Transit", "AD"],
              ["Ousmane Sall", "Chef Opérations Douane", "OS"],
            ].map(([name, role, init]) => (
              <div key={name} className="rounded-3xl bg-background p-6 text-center shadow-card">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-glow text-2xl font-bold text-white">
                  {init}
                </div>
                <h3 className="mt-4 text-lg font-bold">{name}</h3>
                <p className="text-sm text-muted-foreground">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}
