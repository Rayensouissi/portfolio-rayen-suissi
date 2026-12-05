"use client";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  CalendarClock,
  Download,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { focuses, profile, projects, type Contract, type Focus } from "@/data/portfolioData";

type Props = {
  focus: Focus;
  setFocus: (f: Focus) => void;
  contract: Contract;
  setContract: (c: Contract) => void;
  onContact: () => void;
};

const stats = [
  { icon: Layers, value: `${projects.length}+`, label: "Projets livrés" },
  { icon: GraduationCap, value: "2", label: "Diplômes d'ingénieur" },
  { icon: Award, value: "HCDA", label: "Certifié Hedera" },
];

export default function HeroSection({ focus, setFocus, contract, setContract, onContact }: Props) {
  const f = focuses[focus];
  const a = profile.availability[contract];

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24 sm:pt-28"
    >
      {/* Décor de fond */}
      <div className="hero-grid" aria-hidden />
      <div className="hero-glow" aria-hidden />

      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          {/* Colonne gauche */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-white/70 px-3 py-1.5 text-xs font-medium text-brand-800 shadow-soft backdrop-blur dark:border-brand-400/20 dark:bg-white/5 dark:text-brand-200 sm:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
              </span>
              Ouvert aux opportunités · Stage avril 2027 · Alternance sept. 2027
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-anthracite dark:text-white sm:text-5xl lg:text-6xl"
            >
              Mohamed Rayen
              <br />
              <span className="text-gradient">Suissi</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 sm:text-sm"
            >
              Ingénieur logiciel · Full-Stack · Cloud · DevOps · QA
            </motion.p>

            {/* Contenu adapté au besoin */}
            <div className="mt-6 min-h-[9.5rem] sm:min-h-[8rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={focus}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <p className="text-lg font-semibold leading-snug text-anthracite dark:text-slate-100 sm:text-xl">
                    {f.title}
                  </p>
                  <p className="mt-2 max-w-xl leading-relaxed text-slate-600 dark:text-slate-300">
                    {f.pitch}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {f.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-brand-500/15 bg-brand-500/[0.06] px-2.5 py-1 font-mono text-xs font-medium text-brand-800 dark:border-brand-400/20 dark:text-brand-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <button
                onClick={onContact}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 px-6 py-3.5 font-semibold text-white shadow-glow-lg transition-all hover:-translate-y-0.5 hover:from-brand-600 hover:to-brand-800"
              >
                Planifier un entretien
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href={profile.cvUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 font-semibold text-anthracite backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-brand-400 dark:hover:text-brand-200"
              >
                <Download className="h-4 w-4" />
                Télécharger le CV
              </a>
            </motion.div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {profile.location}
              </span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-600 dark:hover:text-brand-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-600 dark:hover:text-brand-300"
              >
                <Mail className="h-4 w-4" />
                E-mail
              </a>
            </div>
          </div>

          {/* Colonne droite : carte recruteur */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass relative rounded-3xl p-6 shadow-soft-lg sm:p-8"
          >
            <div className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-brand-500/70 to-transparent" />

            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
              Vous recrutez un profil
            </p>
            <div role="group" aria-label="Profil recherché" className="mt-3 flex flex-wrap gap-1.5">
              {(Object.keys(focuses) as Focus[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setFocus(k)}
                  aria-pressed={focus === k}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    focus === k
                      ? "bg-brand-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-700 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {focuses[k].label}
                </button>
              ))}
            </div>

            <div className="my-6 h-px bg-slate-200 dark:bg-white/10" />

            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
              <CalendarClock className="h-4 w-4 text-brand-600 dark:text-brand-400" />
              Type de contrat
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-white/5" role="group" aria-label="Type de contrat">
              {(["stage", "alternance"] as Contract[]).map((c) => (
                <button
                  key={c}
                  aria-pressed={contract === c}
                  onClick={() => setContract(c)}
                  className={`relative rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    contract === c ? "text-brand-700 dark:text-white" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {contract === c && (
                    <motion.span
                      layoutId="contractPill"
                      className="absolute inset-0 rounded-lg bg-white shadow-soft dark:bg-brand-600"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{profile.availability[c].label}</span>
                </button>
              ))}
            </div>

            <p className="mt-5 text-3xl font-bold tracking-tight text-anthracite dark:text-white">
              Dès le {a.date}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{a.detail}</p>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="text-center">
                  <Icon className="mx-auto h-4 w-4 text-brand-600 dark:text-brand-400" />
                  <p className="mt-1.5 text-lg font-bold text-anthracite dark:text-white">{value}</p>
                  <p className="text-[11px] leading-tight text-slate-500 dark:text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>

      <a
        href="#competences"
        aria-label="Découvrir la suite"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center justify-center rounded-full border border-slate-300 p-2 text-slate-500 transition-colors hover:border-brand-500 hover:text-brand-600 dark:border-white/15 dark:text-slate-400 md:flex"
      >
        <ArrowDown className="h-4 w-4 animate-float" />
      </a>
    </section>
  );
}
