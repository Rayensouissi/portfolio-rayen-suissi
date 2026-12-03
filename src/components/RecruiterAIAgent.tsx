"use client";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { fallbackAnswer } from "@/lib/fallback";

type Msg = { role: "user" | "assistant"; content: string };
const CHIPS = [
  "Pourquoi devrais-je recruter Rayen ?",
  "Est-il disponible pour une alternance en sept. 2027 ou un stage en avril 2027 ?",
  "Quel est son niveau en Cloud, DevOps et Kubernetes ?",
  "Génère un résumé de son profil pour mon manager technique",
];

function Chat({ msgs, loading, send, h }: { msgs: Msg[]; loading: boolean; send: (t: string) => void; h: string }) {
  const [v, setV] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [msgs, loading]);
  return (
    <div className="flex flex-col">
      <div className={`${h} space-y-3 overflow-y-auto p-4`} aria-live="polite">
        {msgs.map((m, i) => <div key={i} className={m.role === "user" ? "ml-auto max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-sm bg-emerald-600 px-4 py-2 text-white" : "max-w-[90%] whitespace-pre-line rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-2 dark:bg-slate-800"}>{m.content}</div>)}
        {loading && <div className="max-w-[90%] rounded-2xl bg-slate-100 px-4 py-2 text-slate-500 dark:bg-slate-800">RayenAI réfléchit…</div>}
        <div ref={end} />
      </div>
      <div className="flex flex-wrap gap-2 px-4 pb-3">{CHIPS.map((c) => <button key={c} onClick={() => send(c)} className="rounded-full border border-slate-300 px-3 py-1 text-left text-xs hover:border-emerald-500 dark:border-slate-700">{c}</button>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); if (v.trim()) { send(v.trim()); setV(""); } }} className="flex border-t border-slate-200 dark:border-slate-800">
        <input value={v} onChange={(e) => setV(e.target.value)} aria-label="Votre question" placeholder="Posez votre question…" className="min-w-0 flex-1 bg-transparent px-4 py-3 outline-none" />
        <button aria-label="Envoyer" className="px-4 text-emerald-600"><Send className="h-5 w-5" /></button>
      </form>
    </div>
  );
}

export default function RecruiterAIAgent() {
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: "Bonjour ! Je suis RayenAI, l’assistant de Mohamed Rayen Suissi. Posez-moi vos questions sur son profil, ses projets et ses disponibilités : stage dès le 12 avril 2027, alternance dès le 1er septembre 2027." }]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const send = async (text: string) => {
    const next: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs(next);
    setLoading(true);
    let reply = "";
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(1) }) });
      if (r.ok) reply = (await r.json()).reply || "";
    } catch {}
    if (!reply) { await new Promise((r) => setTimeout(r, 500)); reply = fallbackAnswer(text); }
    setMsgs([...next, { role: "assistant", content: reply }]);
    setLoading(false);
  };

  return (
    <>
      <section id="agent" className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="text-2xl font-bold sm:text-3xl">Interrogez mon agent IA</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">RayenAI répond à vos questions à toute heure, à partir du parcours réel de Rayen.</p>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60"><Chat msgs={msgs} loading={loading} send={send} h="h-80" /></div>
      </section>
      <button onClick={() => setOpen(!open)} className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 font-semibold text-white shadow-lg hover:bg-emerald-700" aria-expanded={open}>
        {open ? <X className="h-5 w-5" /> : <Bot className="h-5 w-5" />}<span className="hidden sm:inline">{open ? "Fermer" : "Discuter avec l’agent de Rayen 🤖"}</span>
      </button>
      {open && <div className="fixed bottom-20 right-4 z-30 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"><Chat msgs={msgs} loading={loading} send={send} h="h-72" /></div>}
    </>
  );
}
