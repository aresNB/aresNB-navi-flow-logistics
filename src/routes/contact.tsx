import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — OTC | Devis & support" },
      { name: "description", content: "Contactez OTC pour un devis personnalisé, du support ou une demande commerciale. Bureau Dakar, support 7j/7." },
      { property: "og:title", content: "Contact — OTC" },
      { property: "og:description", content: "Demandez un devis ou contactez nos équipes." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Nom requis").max(80),
  email: z.string().trim().email("Email invalide").max(150),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  subject: z.string().trim().min(2, "Sujet requis").max(120),
  message: z.string().trim().min(10, "Message trop court").max(2000),
});

function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const result = schema.safeParse(Object.fromEntries(fd));
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Formulaire invalide");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Merci ! Nous vous répondons sous 24h.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-ink to-ink/85 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <p className="text-sm font-medium uppercase tracking-widest text-brand-glow">Contact</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-extrabold tracking-tight md:text-7xl">PARLONS DE VOTRE<br />PROCHAINE EXPÉDITION.</h1>
          <p className="mt-6 max-w-xl text-white/70">
            Notre équipe vous répond sous 24h. Demandez un devis, posez vos questions ou venez nous rencontrer à Dakar.
          </p>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border bg-card p-6 shadow-card md:p-10">
              <h2 className="text-2xl font-bold">Envoyez-nous un message</h2>
              <p className="mt-1 text-sm text-muted-foreground">Tous les champs marqués * sont obligatoires.</p>
              <form onSubmit={onSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
                <div>
                  <Label htmlFor="name">Nom complet *</Label>
                  <Input id="name" name="name" placeholder="Aminata Diallo" className="mt-2" required />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" name="email" type="email" placeholder="aminata@entreprise.sn" className="mt-2" required />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" name="phone" placeholder="+221 77 000 00 00" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="subject">Sujet *</Label>
                  <Input id="subject" name="subject" placeholder="Demande de devis" className="mt-2" required />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea id="message" name="message" rows={6} placeholder="Décrivez votre besoin (volume, origine, destination, délais)…" className="mt-2" required />
                </div>
                <div className="md:col-span-2">
                  <Button type="submit" disabled={loading} size="lg" className="rounded-full bg-brand hover:bg-brand-glow">
                    <Send className="mr-2 h-4 w-4" /> {loading ? "Envoi…" : "Envoyer le message"}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Aside */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: "Bureau Dakar", lines: ["Avenue Cheikh Anta Diop", "Plateau, Dakar — Sénégal"] },
              { icon: Phone, title: "Téléphone", lines: ["+221 77 860 89 09", "Lun–Sam · 8h–19h"] },
              { icon: Mail, title: "Email", lines: ["hello@otc.sn", "Réponse sous 24h"] },
              { icon: MessageCircle, title: "WhatsApp", lines: ["Support tracking 7j/7", "+221 77 860 89 09"] },
              { icon: Clock, title: "Horaires", lines: ["Bureau : Lun–Ven 8h–18h", "Support : 7j/7"] },
            ].map((c) => (
              <div key={c.title} className="flex gap-4 rounded-2xl border bg-card p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">{c.title}</p>
                  {c.lines.map((l) => <p key={l} className="text-sm text-muted-foreground">{l}</p>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-background pb-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="overflow-hidden rounded-3xl border shadow-card">
            <iframe
              title="Bureau OTC Dakar"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-17.46%2C14.66%2C-17.40%2C14.70&layer=mapnik&marker=14.6817%2C-17.4310"
              className="h-[420px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <p className="text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">FAQ</p>
          <h2 className="mt-2 text-center text-4xl font-extrabold tracking-tight md:text-5xl">QUESTIONS FRÉQUENTES</h2>
          <div className="mt-12 space-y-3">
            {[
              ["Comment obtenir un devis ?", "Remplissez le formulaire ci-dessus avec votre besoin (origine, destination, volume). Nous vous répondons sous 24h avec une tarification claire."],
              ["Comment suivre ma cargaison ?", "Rendez-vous sur la page Suivi Cargo et entrez votre numéro de conteneur. Vous accédez à la position en temps réel, la timeline et votre facture."],
              ["Quels modes de paiement acceptez-vous ?", "Virement bancaire, mobile money (Wave, Orange Money), carte bancaire et paiement en ligne sécurisé depuis votre espace de suivi."],
              ["Couvrez-vous toute l'Afrique de l'Ouest ?", "Oui. Nous livrons au Sénégal, Mali, Côte d'Ivoire, Burkina Faso, Guinée, et organisons le transit vers le reste du continent."],
              ["Proposez-vous une assurance cargo ?", "Oui, nous proposons des couvertures adaptées à la valeur et à la nature de votre marchandise, sur tout le trajet."],
            ].map(([q, a]) => (
              <details key={q} className="group rounded-2xl bg-background p-5 shadow-card">
                <summary className="flex cursor-pointer items-center justify-between font-semibold">
                  {q}
                  <span className="ml-4 text-brand transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
