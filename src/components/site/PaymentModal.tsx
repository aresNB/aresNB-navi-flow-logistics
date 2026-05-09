import { useState } from "react";
import { Check, Loader2, Smartphone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type Method = { id: string; name: string; color: string; logo: string; tag: string };

const METHODS: Method[] = [
  { id: "wave",   name: "Wave",         color: "bg-[#1BC8FF]", logo: "Wave", tag: "Sans frais" },
  { id: "om",     name: "Orange Money", color: "bg-[#FF7900]", logo: "OM",   tag: "Populaire" },
  { id: "free",   name: "Free Money",   color: "bg-[#CD0067]", logo: "Free", tag: "Rapide"   },
];

export function PaymentModal({ open, onClose, amount, reference }: { open: boolean; onClose: () => void; amount: string; reference: string }) {
  const [step, setStep] = useState<"choose" | "phone" | "processing" | "success">("choose");
  const [method, setMethod] = useState<Method | null>(null);
  const [phone, setPhone] = useState("");

  if (!open) return null;

  const reset = () => { setStep("choose"); setMethod(null); setPhone(""); };
  const close = () => { reset(); onClose(); };

  const pay = () => {
    if (!/^\+?\d{8,}$/.test(phone.replace(/\s/g, ""))) {
      toast.error("Numéro invalide");
      return;
    }
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      toast.success(`Paiement ${method?.name} confirmé !`);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm md:items-center" onClick={close}>
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-card shadow-elegant" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between bg-gradient-to-br from-ink to-ink/85 p-5 text-white">
          <div>
            <p className="text-xs uppercase tracking-widest opacity-70">Paiement sécurisé</p>
            <p className="text-2xl font-extrabold">{amount}</p>
            <p className="text-xs opacity-70">Réf : {reference}</p>
          </div>
          <button onClick={close} className="rounded-full p-2 hover:bg-white/10"><X className="h-5 w-5" /></button>
        </div>

        <div className="p-6">
          {step === "choose" && (
            <>
              <p className="mb-4 text-sm font-semibold text-ink">Choisissez votre moyen de paiement mobile</p>
              <div className="space-y-2">
                {METHODS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => { setMethod(m); setStep("phone"); }}
                    className="flex w-full items-center gap-3 rounded-2xl border-2 border-border p-3 text-left transition hover:border-brand hover:bg-brand/5"
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${m.color} text-white font-extrabold text-sm`}>
                      {m.logo}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-ink">{m.name}</p>
                      <p className="text-xs text-muted-foreground">Paiement instantané · Sénégal</p>
                    </div>
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-ink">{m.tag}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-center text-[11px] text-muted-foreground">🔒 Transactions chiffrées · Conformité PCI-DSS</p>
            </>
          )}

          {step === "phone" && method && (
            <>
              <div className="mb-4 flex items-center gap-3 rounded-2xl bg-secondary p-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${method.color} text-white text-xs font-extrabold`}>{method.logo}</div>
                <p className="text-sm font-semibold">Paiement via {method.name}</p>
              </div>
              <label className="text-sm font-medium text-ink">Numéro de téléphone {method.name}</label>
              <div className="mt-2 flex items-center gap-2 rounded-full border-2 border-border px-4 focus-within:border-brand">
                <Smartphone className="h-4 w-4 text-muted-foreground" />
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+221 77 000 00 00" className="border-0 shadow-none focus-visible:ring-0" />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Vous recevrez une notification pour confirmer le paiement de {amount}.</p>
              <div className="mt-5 flex gap-2">
                <Button variant="outline" className="flex-1 rounded-full" onClick={() => setStep("choose")}>Retour</Button>
                <Button className="flex-1 rounded-full bg-brand hover:bg-brand-glow" onClick={pay}>Payer {amount}</Button>
              </div>
            </>
          )}

          {step === "processing" && (
            <div className="py-8 text-center">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-brand" />
              <p className="mt-4 font-semibold text-ink">Validation en cours…</p>
              <p className="mt-1 text-sm text-muted-foreground">Confirmez la transaction sur votre téléphone {method?.name}.</p>
            </div>
          )}

          {step === "success" && (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <p className="mt-4 text-xl font-bold text-ink">Paiement réussi !</p>
              <p className="mt-1 text-sm text-muted-foreground">{amount} payés via {method?.name}.<br />Un reçu vous a été envoyé par email.</p>
              <Button className="mt-6 w-full rounded-full bg-brand hover:bg-brand-glow" onClick={close}>Fermer</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
