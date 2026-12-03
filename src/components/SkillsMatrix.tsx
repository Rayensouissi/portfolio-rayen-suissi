"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { focuses, pillars, type Focus } from "@/data/portfolioData";

export default function SkillsMatrix({ focus }: { focus: Focus }) {
  const [open, setOpen] = useState("fullstack");
  const hl = focuses[focus].pillars;
  return (
    <section id="competences" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-bold sm:text-3xl">Compétences en 4 piliers</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Les piliers adaptés à votre besoin sont mis en avant. Cliquez pour ouvrir le détail.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {pillars.map((p) => (
          <motion.div layout key={p.id} className={clsx("rounded-2xl border p-5 transition", hl.includes(p.id) ? "border-emerald-500 bg-emerald-500/5" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60")}>
            <button onClick={() => setOpen(open === p.id ? "" : p.id)} aria-expanded={open === p.id} className="flex w-full items-center justify-between text-left font-semibold">
              {p.name}<span className="font-mono text-sm text-slate-500">{p.items.length}</span>
            </button>
            {open === p.id && <div className="mt-3 flex flex-wrap gap-2">{p.items.map((i) => <span key={i} className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs dark:bg-slate-800">{i}</span>)}</div>}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
