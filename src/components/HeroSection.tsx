"use client";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, Download, MapPin, Sparkles } from "lucide-react";
import { focuses, profile, type Contract, type Focus } from "@/data/portfolioData";

type Props = {
  focus: Focus;
  setFocus: (f: Focus) => void;
  contract: Contract;
  setContract: (c: Contract) => void;
  onContact: () => void;
};

export default function HeroSection({
  focus,
  setFocus,
  contract,
  setContract,
  onContact,
}: Props) {
  const f = focuses[focus];
  const a = profile.availability[contract];

  return (
    <section id="top" className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:pb-24 sm:pt-32 md:pt-40">
      {/* Halo lumineux subtil */}
      <div className="hero-glow" />

      {/* Badges de disponibilité avec pulsation douce */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 flex flex-wrap gap-2 sm:mb-8 sm:gap-3"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 backdrop-blur-sm dark:text-emerald-400 sm:px-4 sm:py-2 sm:text-sm">
          <span className="h-2 w-2 animate-pulse-soft rounded-full bg-emerald-500 shadow-glow-emerald sm:h-2.5 sm:w-2.5" />
          <span className="text-xs sm:text-sm">
            Stage dès le {profile.availability.stage.date}
          </span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-700 backdrop-blur-sm dark:text-amber-400 sm:px-4 sm:py-2 sm:text-sm">
          <span className="h-2 w-2 animate-pulse-soft rounded-full bg-amber-500 sm:h-2.5 sm:w-2.5" />
          <span className="text-xs sm:text-sm">
            Alternance dès le {profile.availability.alternance.date}
          </span>
        </div>
      </motion.div>

      {/* Nom avec typographie éditoriale */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xs font-mono tracking-wide text-slate-500 dark:text-slate-400 sm:text-sm"
      >
        Mohamed Rayen Suissi
      </motion.p>

      {/* Sélecteur de profil RH avec indicateur glissant */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        role="group"
        aria-label="Choisissez votre besoin"
        className="my-4 inline-flex w-full flex-wrap gap-2 overflow-x-auto rounded-2xl bg-white/50 p-1.5 shadow-soft backdrop-blur-sm dark:bg-slate-900/50 sm:my-6 sm:w-auto sm:rounded-full"
      >
        {(Object.keys(focuses) as Focus[]).map((k) => (
          <button
            key={k}
            onClick={() => setFocus(k)}
            aria-pressed={focus === k}
            className={`
              relative shrink-0 rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:px-5 sm:py-2.5 sm:text-sm
              ${
                focus === k
                  ? "text-white"
                  : "text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
              }
            `}
          >
            {focus === k && (
              <motion.div
                layoutId="activeFocus"
                className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-glow-emerald"
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                }}
              />
            )}
            <span className="relative z-10">{focuses[k].label}</span>
          </button>
        ))}
      </motion.div>

      {/* Contenu principal avec transition fluide */}
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        {/* Colonne gauche : Titre, pitch, compétences */}
        <div className="min-h-[20rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={focus}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {/* Titre principal avec accent serif sur un mot */}
              <h1 className="text-2xl font-bold leading-tight tracking-tight text-anthracite dark:text-white sm:text-4xl md:text-5xl lg:text-6xl">
                {f.title.split(" ").map((word, i) =>
                  i === 0 ? (
                    <span key={i} className="font-serif italic text-emerald-600 dark:text-emerald-400">
                      {word}{" "}
                    </span>
                  ) : (
                    <span key={i}>{word} </span>
                  )
                )}
              </h1>

              {/* Pitch avec espacement généreux */}
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {f.pitch}
              </p>

              {/* Compétences clés */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                {f.skills.map((s) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-700 backdrop-blur-sm dark:text-emerald-300"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Localisation et statut */}
          <div className="mt-10 space-y-2">
            <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </p>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {profile.status}
            </p>
          </div>
        </div>

        {/* Colonne droite : Carte de disponibilité */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-3xl p-8 shadow-soft-lg"
        >
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <CalendarClock className="h-5 w-5 text-emerald-600" />
            Quel type de contrat ?
          </h2>

          {/* Sélecteur de contrat */}
          <div
            className="mt-5 grid grid-cols-2 gap-3"
            role="group"
            aria-label="Type de contrat"
          >
            {(["stage", "alternance"] as Contract[]).map((c) => (
              <button
                key={c}
                aria-pressed={contract === c}
                onClick={() => setContract(c)}
                className={`
                  rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all
                  ${
                    contract === c
                      ? "border-emerald-600 bg-emerald-500/10 text-emerald-700 shadow-sm dark:text-emerald-300"
                      : "border-slate-200 bg-white hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/50"
                  }
                `}
              >
                {profile.availability[c].label}
              </button>
            ))}
          </div>

          {/* Date et détails */}
          <div className="mt-6 space-y-2">
            <p className="text-3xl font-bold tracking-tight text-anthracite dark:text-white">
              Dès le {a.date}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {a.detail}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-8 space-y-3">
            <a
              href={profile.cvUrl}
              download
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 px-5 py-3 font-semibold text-white shadow-sm transition-all hover:shadow-glow-emerald"
            >
              <Download className="h-4 w-4" />
              Télécharger le CV (PDF)
            </a>
            <button
              onClick={onContact}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-emerald-600 px-5 py-3 font-semibold text-emerald-700 transition-all hover:bg-emerald-500/10 dark:text-emerald-400"
            >
              <Sparkles className="h-4 w-4" />
              Planifier un entretien de 15 min
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
