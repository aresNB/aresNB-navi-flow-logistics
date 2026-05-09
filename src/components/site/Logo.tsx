import { Link } from "@tanstack/react-router";
import logo from "@/assets/otc-logo.png";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link to="/" className="flex items-center gap-2">
      <img src={logo} alt="OTC — Overseas Transit & Cargo" className="h-10 w-auto md:h-12" />
      <span className="sr-only">OTC — Overseas Transit & Cargo</span>
      {/* variant kept for API compat */}
      <span className={`hidden ${variant}`} />
    </Link>
  );
}
