import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/otc-logo.png";

const nav = [
  { to: "/", label: "Accueil" },
  { to: "/services", label: "Services" },
  { to: "/suivi-cargo", label: "Suivi Cargo" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);

  const wrapperCls = transparent
    ? "absolute inset-x-0 top-0 z-50"
    : "sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur";

  const logoTextCls = transparent ? "text-white" : "text-ink";

  const navWrapCls = transparent
    ? "border-white/15 bg-white/10 backdrop-blur-md"
    : "border-border bg-secondary";

  const navItemCls = transparent
    ? "text-white/90 hover:bg-white/15"
    : "text-ink/70 hover:bg-white hover:text-ink";

  const activeCls = transparent
    ? "bg-white text-ink"
    : "bg-ink text-white";

  const burgerCls = transparent ? "text-white" : "text-ink";

  return (
    <header className={wrapperCls}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className={`flex items-center justify-center rounded-xl px-2 py-1 ${transparent ? "bg-white/95" : "bg-transparent"}`}>
            <img src={logo} alt="OTC — Overseas Transit & Cargo" className="h-9 w-auto md:h-11" />
          </span>
          <span className={`sr-only ${logoTextCls}`}>OTC</span>
        </Link>

        <nav className={`hidden items-center gap-1 rounded-full border px-2 py-1.5 md:flex ${navWrapCls}`}>
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: activeCls }}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${navItemCls}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link to="/contact">
            <Button variant={transparent ? "secondary" : "outline"} size="sm" className="rounded-full">Demander un devis</Button>
          </Link>
          <Link to="/suivi-cargo">
            <Button size="sm" className="rounded-full bg-brand hover:bg-brand-glow">Suivre ma cargaison</Button>
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className={`rounded-md p-2 md:hidden ${burgerCls}`} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="mx-4 rounded-2xl bg-ink/95 p-4 backdrop-blur md:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 text-white hover:bg-white/10">
                {n.label}
              </Link>
            ))}
            <Link to="/suivi-cargo" onClick={() => setOpen(false)} className="mt-2 rounded-lg bg-brand px-4 py-3 text-center font-medium text-brand-foreground">
              Suivre ma cargaison
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
