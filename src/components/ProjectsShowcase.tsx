"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import clsx from "clsx";
import { focuses, projects, type Domain, type Focus } from "@/data/portfolioData";

const filters: [string, Domain | "all"][] = [["Tout", "all"], ["Full-Stack", "fullstack"], ["Cloud/DevOps", "cloud"], ["QA/IA", "qa"]];

export default function ProjectsShowcase({ focus }: { focus: Focus }) {
  const [filter, setFilter] = useState<Domain | "all">("all");
  const [sel, setSel] = useState<string | null>(null);
  const order = focuses[focus].projects;
  const list = [...projects].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)).filter((p) => filter === "all" || p.domains.includes(filter));
  const cur = projects.find((p) => p.id === sel);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <section id="projets" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-bold sm:text-3xl">Projets</h2>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrer les projets">
        {filters.map(([l, v]) => <button key={v} aria-pressed={filter === v} onClick={() => setFilter(v)} className={clsx("rounded-full border px-4 py-1.5 text-sm", filter === v ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 dark:border-slate-700")}>{l}</button>)}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.button layout key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(p.id)} className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="text-sm text-emerald-700 dark:text-emerald-400">{p.tag}</p>
              <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{p.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs dark:bg-slate-800">{s}</span>)}</div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      {cur && (
        <div role="dialog" aria-modal="true" aria-label={cur.title} onClick={() => setSel(null)} className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 dark:bg-slate-900">
            <div className="flex items-start justify-between"><div><p className="text-sm text-emerald-700 dark:text-emerald-400">{cur.tag}</p><h3 className="text-xl font-bold">{cur.title}</h3></div><button onClick={() => setSel(null)} aria-label="Fermer"><X /></button></div>
            {([["Architecture", cur.architecture], ["Défis relevés", cur.challenges], ["Impact", cur.impact]] as const).map(([t, x]) => <div key={t} className="mt-4"><h4 className="font-semibold">{t}</h4><p className="text-sm text-slate-600 dark:text-slate-300">{x}</p></div>)}
          </div>
        </div>
      )}
    </section>
  );
}
