import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Phone, Mail, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Msg = { role: "bot" | "user"; text: string; quick?: { label: string; value: string }[] };

const QUICK_REPLIES = [
  { label: "📦 Suivre un conteneur", value: "track" },
  { label: "💰 Demander un devis", value: "quote" },
  { label: "🚨 Urgence", value: "urgent" },
  { label: "👤 Parler à un agent", value: "agent" },
];

function botReply(value: string): Msg {
  switch (value) {
    case "track":
      return { role: "bot", text: "Vous pouvez suivre votre cargaison directement ici 👉 /suivi-cargo. Avez-vous votre numéro de conteneur ?" };
    case "quote":
      return { role: "bot", text: "Parfait ! Rendez-vous sur notre formulaire de devis : /contact — un conseiller vous répondra sous 24h." };
    case "urgent":
      return {
        role: "bot",
        text: "🚨 Pour une urgence, contactez notre hotline 24/7 :",
        quick: [
          { label: "📞 Appeler +221 77 860 89 09", value: "call" },
          { label: "✉️ Email hello@otc.sn", value: "email" },
        ],
      };
    case "agent":
      return { role: "bot", text: "Un agent vous recontacte. Laissez-nous votre numéro ou email, ou écrivez sur WhatsApp : +221 77 860 89 09." };
    case "call":
      window.location.href = "tel:+221778608909";
      return { role: "bot", text: "Lancement de l'appel…" };
    case "email":
      window.location.href = "mailto:hello@otc.sn";
      return { role: "bot", text: "Ouverture de votre client mail…" };
    default:
      return { role: "bot", text: "Merci ! Un conseiller OTC reviendra vers vous très vite. En attendant, choisissez une option :", quick: QUICK_REPLIES };
  }
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "👋 Bonjour, je suis l'Assistant OTC. Comment puis-je vous aider ?", quick: QUICK_REPLIES },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  const send = (text: string, quickValue?: string) => {
    if (!text.trim() && !quickValue) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, botReply(quickValue ?? "free")]), 400);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-elegant transition hover:scale-105 hover:bg-brand-glow md:bottom-8 md:right-8"
        aria-label="Assistance OTC"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && <span className="absolute -top-1 -right-1 flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-glow opacity-75" /><span className="relative inline-flex h-3 w-3 rounded-full bg-brand-glow" /></span>}
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 z-[60] flex h-[560px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border bg-card shadow-elegant md:bottom-28 md:right-8">
          <div className="flex items-center gap-3 bg-gradient-to-br from-brand to-brand-glow p-4 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20"><Bot className="h-5 w-5" /></div>
            <div className="flex-1">
              <p className="font-bold leading-tight">Assistance OTC</p>
              <p className="text-xs opacity-80">En ligne · répond en quelques minutes</p>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-1 hover:bg-white/20"><X className="h-4 w-4" /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-secondary/50 p-4">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${m.role === "user" ? "bg-brand text-white" : "bg-white text-ink shadow-sm"}`}>
                  {m.text}
                  {m.quick && (
                    <div className="mt-3 flex flex-col gap-1.5">
                      {m.quick.map((q) => (
                        <button key={q.value} onClick={() => send(q.label, q.value)} className="rounded-full border border-brand/30 bg-brand/5 px-3 py-1.5 text-xs font-medium text-brand transition hover:bg-brand hover:text-white">
                          {q.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="flex items-center gap-2 border-t bg-card p-3">
            <a href="tel:+221778608909" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-ink hover:bg-brand hover:text-white" aria-label="Appeler"><Phone className="h-4 w-4" /></a>
            <a href="mailto:hello@otc.sn" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-ink hover:bg-brand hover:text-white" aria-label="Email"><Mail className="h-4 w-4" /></a>
            <Input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="Écrivez un message…" className="rounded-full" />
            <Button onClick={() => send(input)} size="icon" className="shrink-0 rounded-full bg-brand hover:bg-brand-glow"><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      )}
    </>
  );
}
