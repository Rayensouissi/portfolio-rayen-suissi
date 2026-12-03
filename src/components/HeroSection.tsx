"use client";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, Download, MapPin } from "lucide-react";
import clsx from "clsx";
import { focuses, profile, type Contract, type Focus } from "@/data/portfolioData";

type Props = { focus: Focus; setFocus: (f: Focus) => void; contract: Contract; setContract: (c: Contract) => void; onContact: () => void };

export default function HeroSection({ focus, setFocus, contract, setContract, onContact }: Props) {
  const f = focuses[focus];
  const a = profile.availability[contract];
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:pt-20">
      <div className="mb-6 flex flex-wrap gap-2 text-sm">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 font-medium text-emerald-700 dark:text-emerald-400"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />Stage dès le {profile.availability.stage.date}</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 font-medium text-emerald-700 dark:text-emerald-400"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />Alternance dès le {profile.availability.alternance.date}</span>
      </div>
      <p className="font-mono text-sm text-slate-500 dark:text-slate-400">Mohamed Rayen Suissi</p>
      <div role="group" aria-label="Choisissez votre besoin" className="my-5 flex flex-wrap gap-2">
        {(Object.keys(focuses) as Focus[]).map((k) => (
          <button key={k} onClick={() => setFocus(k)} aria-pressed={focus === k} className={clsx("rounded-full border px-4 py-2 text-sm font-medium transition", focus === k ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 hover:border-emerald-500 dark:border-slate-700")}>{focuses[k].label}</button>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="min-h-[15rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={focus} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{f.title}</h1>
              <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-300">{f.pitch}</p>
              <div className="mt-5 flex flex-wrap gap-2">{f.skills.map((s) => <span key={s} className="rounded-md bg-emerald-500/10 px-2 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">{s}</span>)}</div>
            </motion.div>
          </AnimatePresence>
          <p className="mt-5 flex items-center gap-2 text-sm text-slate-500"><MapPin className="h-4 w-4" />{profile.location}</p>
          <p className="mt-1 text-sm text-slate-500">{profile.status}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="flex items-center gap-2 font-semibold"><CalendarClock className="h-5 w-5 text-emerald-600" />Quel type de contrat ?</h2>
          <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="Type de contrat">
            {(["stage", "alternance"] as Contract[]).map((c) => (
              <button key={c} aria-pressed={contract === c} onClick={() => setContract(c)} className={clsx("rounded-xl border px-3 py-2 text-sm font-medium", contract === c ? "border-emerald-600 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-slate-300 dark:border-slate-700")}>{profile.availability[c].label}</button>
            ))}
          </div>
          <p className="mt-4 text-2xl font-bold">Dès le {a.date}</p>
          <p className="text-sm text-slate-500">{a.detail}</p>
          <a href={profile.cvUrl} download className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 font-semibold text-white hover:bg-emerald-700"><Download className="h-4 w-4" />Télécharger le CV (PDF)</a>
          <button onClick={onContact} className="mt-2 w-full rounded-xl border border-emerald-600 px-4 py-2.5 font-semibold text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300">Planifier un entretien de 15 min</button>
        </div>
      </div>
    </section>
  );
}
