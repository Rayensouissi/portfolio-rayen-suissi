import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { profile, type Contract } from "@/data/portfolioData";

export default function Footer({ contract, onContact }: { contract: Contract; onContact: () => void }) {
  const a = profile.availability[contract];
  return (
    <footer className="relative mt-12 border-t border-slate-200 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="glass relative overflow-hidden rounded-3xl p-8 shadow-soft-lg sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
          <p className="section-eyebrow">Contact</p>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Disponible pour un {a.label.toLowerCase()} dès le{" "}
            <span className="font-serif italic text-brand-600 dark:text-brand-400">{a.date}</span>
          </h2>
          <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">
            Échangeons 15 minutes sur vos besoins et la façon dont je peux contribuer à votre équipe.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onContact}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 px-6 py-3 font-semibold text-white shadow-glow-lg transition-all hover:-translate-y-0.5"
            >
              Me contacter
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-white/15 dark:hover:border-brand-400 dark:hover:text-brand-200"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand-600 dark:hover:text-brand-300"
          >
            <Mail className="h-4 w-4" />
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
