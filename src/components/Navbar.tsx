"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { profile } from "@/data/portfolioData";

const links = [["Compétences", "#competences"], ["Projets", "#projets"], ["Parcours", "#parcours"], ["Agent IA", "#agent"]];

export default function Navbar({ onContact }: { onContact: () => void }) {
  const [badge, setBadge] = useState("");
  useEffect(() => {
    const d = Math.ceil((new Date(profile.availability.stage.iso).getTime() - Date.now()) / 864e5);
    setBadge(d > 0 ? `Stage dans ${d} j` : "Disponible");
  }, []);
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  };
  useEffect(() => {
    try { if (localStorage.getItem("theme") === "light") document.documentElement.classList.remove("dark"); } catch {}
  }, []);
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-slate-50/85 backdrop-blur dark:border-slate-800 dark:bg-[#0F172A]/85">
      <nav className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4" aria-label="Navigation principale">
        <a href="#top" className="font-semibold">M. Rayen Suissi</a>
        {badge && <span className="hidden items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 sm:flex"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />{badge}</span>}
        <div className="ml-auto hidden gap-5 text-sm text-slate-600 dark:text-slate-300 md:flex">
          {links.map(([l, h]) => <a key={h} href={h} className="hover:text-emerald-600 dark:hover:text-emerald-400">{l}</a>)}
        </div>
        <button onClick={toggle} aria-label="Changer de thème" className="ml-auto rounded-lg border border-slate-300 p-2 dark:border-slate-700 md:ml-0"><Sun className="hidden h-4 w-4 dark:block" /><Moon className="h-4 w-4 dark:hidden" /></button>
        <button onClick={onContact} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-700">Contact</button>
      </nav>
    </header>
  );
}
