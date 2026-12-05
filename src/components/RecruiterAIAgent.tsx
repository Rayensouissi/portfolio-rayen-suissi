"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X, Sparkles, FileText, Mail, Calendar } from "lucide-react";
import { fallbackAnswer } from "@/lib/fallback";
import { profile } from "@/data/portfolioData";

type Msg = { role: "user" | "assistant"; content: string };

const QUICK_ACTIONS = [
  { icon: FileText, label: "Télécharger le CV", action: "cv" },
  { icon: Mail, label: "Contacter Rayen", action: "contact" },
  { icon: Calendar, label: "Disponibilités", action: "dates" },
];

const SUGGESTIONS = [
  "Pourquoi recruter Rayen pour mon équipe ?",
  "Quel est son niveau en Cloud & Kubernetes ?",
  "Est-il disponible pour une alternance dès septembre 2027 ?",
  "Génère un résumé technique pour mon manager",
];

function ChatInterface({
  msgs,
  loading,
  send,
  heightClass,
  onQuickAction,
}: {
  msgs: Msg[];
  loading: boolean;
  send: (t: string) => void;
  heightClass: string;
  onQuickAction: (action: string) => void;
}) {
  const [inputValue, setInputValue] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Défile uniquement le conteneur des messages, jamais la page
    const el = listRef.current;
    if (el && msgs.length > 1) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      send(inputValue.trim());
      setInputValue("");
    }
  };

  return (
    <div className="flex flex-col">
      {/* Messages */}
      <div ref={listRef} className={`${heightClass} space-y-4 overflow-y-auto p-6`} aria-live="polite">
        <AnimatePresence initial={false}>
          {msgs.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={
                m.role === "user"
                  ? "ml-auto max-w-[85%]"
                  : "mr-auto max-w-[90%]"
              }
            >
              <div
                className={
                  m.role === "user"
                    ? "rounded-2xl rounded-br-md bg-gradient-to-br from-brand-600 to-brand-700 px-5 py-3 text-white shadow-sm"
                    : "glass rounded-2xl rounded-bl-md px-5 py-3 shadow-soft"
                }
              >
                <p className="whitespace-pre-line leading-relaxed">
                  {m.content}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Indicateur de frappe */}
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mr-auto max-w-[90%]"
          >
            <div className="glass rounded-2xl rounded-bl-md px-5 py-3 shadow-soft">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                    className="h-2 w-2 rounded-full bg-brand-500"
                  />
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                    className="h-2 w-2 rounded-full bg-brand-500"
                  />
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                    className="h-2 w-2 rounded-full bg-brand-500"
                  />
                </div>
                <span className="text-sm text-slate-500">RayenAI réfléchit…</span>
              </div>
            </div>
          </motion.div>
        )}

      </div>

      {/* Quick Actions */}
      {msgs.length <= 1 && (
        <div className="border-t border-slate-200 px-6 py-4 dark:border-white/10">
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-500">
            Actions rapides
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_ACTIONS.map(({ icon: Icon, label, action }) => (
              <button
                key={action}
                onClick={() => onQuickAction(action)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm transition-all hover:border-brand-500 hover:bg-brand-500/5 dark:border-white/10 dark:bg-white/5"
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Suggestions horizontales scrollables */}
      <div className="border-t border-slate-200 px-6 py-4 dark:border-white/10">
        <div className="no-scrollbar -mx-2 flex gap-2 overflow-x-auto px-2">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => send(suggestion)}
              className="shrink-0 rounded-full border border-slate-300 bg-white px-4 py-2 text-left text-sm transition-all hover:border-brand-500 hover:bg-brand-500/5 dark:border-white/10 dark:bg-white/5"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 border-t border-slate-200 px-6 py-4 dark:border-white/10"
      >
        <input
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          aria-label="Votre question"
          placeholder="Posez votre question à RayenAI…"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          aria-label="Envoyer"
          disabled={!inputValue.trim()}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

export default function RecruiterAIAgent() {
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Bonjour ! 👋\n\nJe suis RayenAI, l'assistant de Mohamed Rayen Suissi.\n\nVous recrutez pour un stage dès avril 2027, une alternance dès septembre 2027, ou vous souhaitez simplement explorer son profil technique ?\n\nJe suis là pour vous guider et répondre à toutes vos questions.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const send = async (text: string) => {
    const nextMsgs: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs(nextMsgs);
    setLoading(true);

    let reply = "";
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMsgs.slice(1) }),
      });
      if (r.ok) reply = (await r.json()).reply || "";
    } catch {}

    if (!reply) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reply = fallbackAnswer(text);
    }

    setMsgs([...nextMsgs, { role: "assistant", content: reply }]);
    setLoading(false);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "cv":
        window.open(profile.cvUrl, "_blank");
        send("Je voudrais télécharger le CV de Rayen");
        break;
      case "contact":
        send("Comment puis-je contacter Rayen ?");
        break;
      case "dates":
        send("Quelles sont les disponibilités de Rayen ?");
        break;
    }
  };

  return (
    <>
      {/* Section principale sur la page */}
      <section id="agent" className="mx-auto max-w-4xl px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="section-eyebrow">04 — Assistant IA</p>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-700 shadow-glow">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                RayenAI{" "}
                <span className="font-serif italic text-brand-600 dark:text-brand-400">
                  Assistant Carrière
                </span>
              </h2>
            </div>
          </div>
          <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Un concierge intelligent disponible 24/7 pour répondre à vos questions
            sur le profil, les projets et les disponibilités de Mohamed Rayen Suissi.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass overflow-hidden rounded-3xl shadow-soft-lg"
        >
          <ChatInterface
            msgs={msgs}
            loading={loading}
            send={send}
            heightClass="h-96"
            onQuickAction={handleQuickAction}
          />
        </motion.div>
      </section>

      {/* Bouton flottant */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-gradient-to-br from-brand-600 to-brand-700 px-5 py-4 font-semibold text-white shadow-soft-lg transition-all hover:scale-105 hover:shadow-glow"
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Bot className="h-5 w-5 animate-float" />
        )}
        <span className="hidden sm:inline">
          {isOpen ? "Fermer" : "Discuter avec RayenAI"}
        </span>
      </motion.button>

      {/* Chat flottant popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-40 w-[calc(100vw-3rem)] max-w-md glass overflow-hidden rounded-3xl shadow-2xl"
          >
            <ChatInterface
              msgs={msgs}
              loading={loading}
              send={send}
              heightClass="h-80"
              onQuickAction={handleQuickAction}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
