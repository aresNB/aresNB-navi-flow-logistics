import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="bg-gradient-to-br from-brand to-brand-glow py-20">
      <div className="mx-auto max-w-4xl px-4 text-center text-white md:px-8">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">PRÊT À EXPÉDIER VOS<br />MARCHANDISES ?</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/85">
          Contactez nos experts ou demandez un devis personnalisé en quelques minutes.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="rounded-full font-semibold uppercase tracking-wider">Demander un devis</Button>
          </Link>
          <Link to="/contact" className="rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white hover:underline">
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
