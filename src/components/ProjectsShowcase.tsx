"use client";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink, ArrowRight } from "lucide-react";
import { focuses, projects, type Domain, type Focus } from "@/data/portfolioData";

const filters: [string, Domain | "all"][] = [
  ["Tout", "all"],
  ["Full-Stack", "fullstack"],
  ["Cloud/DevOps", "cloud"],
  ["QA/IA", "qa"],
];

export default function ProjectsShowcase({ focus }: { focus: Focus }) {
  const [filter, setFilter] = useState<Domain | "all">("all");
  const [sel, setSel] = useState<string | null>(null);
  const order = focuses[focus].projects;
  const list = [...projects]
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
    .filter((p) => filter === "all" || p.domains.includes(filter));
  const cur = projects.find((p) => p.id === sel);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <section id="projets" className="mx-auto max-w-6xl px-4 py-24">
      {/* En-tête de section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <p className="section-eyebrow">02 — Réalisations</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Projets <span className="font-serif italic text-brand-600 dark:text-brand-400">sélectionnés</span>
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Applications complètes, de l'architecture au déploiement cloud
        </p>
      </motion.div>

      {/* Filtres avec indicateur glissant */}
      <div
        className="mb-8 inline-flex flex-wrap gap-2 rounded-full bg-white/50 p-1.5 shadow-soft backdrop-blur-sm dark:bg-white/5"
        role="group"
        aria-label="Filtrer les projets"
      >
        {filters.map(([label, value]) => (
          <button
            key={value}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={`
              relative rounded-full px-4 py-2 text-sm font-semibold transition-colors
              ${
                filter === value
                  ? "text-white"
                  : "text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
              }
            `}
          >
            {filter === value && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500 to-brand-600"
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                }}
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </div>

      {/* Bento Grid asymétrique */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, idx) => (
            <ProjectCard
              key={p.id}
              project={p}
              onClick={() => setSel(p.id)}
              className={
                idx === 0
                  ? "lg:col-span-2 lg:row-span-2"
                  : idx === 3
                  ? "md:col-span-2 lg:col-span-1"
                  : ""
              }
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Drawer latéral pour les détails du projet */}
      <AnimatePresence>
        {cur && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSel(null)}
              className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 z-50 h-full w-full max-w-2xl overflow-y-auto bg-white shadow-2xl dark:bg-navy-950"
            >
              <div className="sticky top-0 z-10 glass flex items-center justify-between border-b border-slate-200 p-6 dark:border-white/10">
                <div>
                  <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                    {cur.tag}
                  </p>
                  <h3 className="text-2xl font-bold">{cur.title}</h3>
                </div>
                <button
                  onClick={() => setSel(null)}
                  aria-label="Fermer"
                  className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-white/10"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-8 p-6">
                {/* Résumé */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Résumé
                  </h4>
                  <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                    {cur.summary}
                  </p>
                </div>

                {/* Stack technique */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Stack Technique
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cur.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg border border-brand-500/20 bg-brand-500/10 px-3 py-1.5 font-mono text-sm font-medium text-brand-700 dark:text-brand-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Architecture */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Architecture
                  </h4>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                    {cur.architecture}
                  </p>
                </div>

                {/* Défis relevés */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Défis Relevés
                  </h4>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                    {cur.challenges}
                  </p>
                </div>

                {/* Impact */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Impact & Résultats
                  </h4>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                    {cur.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

// Carte de projet avec effet Spotlight
function ProjectCard({
  project,
  onClick,
  className = "",
}: {
  project: (typeof projects)[0];
  onClick: () => void;
  className?: string;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.button
      ref={cardRef}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        group relative overflow-hidden rounded-3xl glass p-6 text-left
        shadow-soft transition-all hover:shadow-soft-lg
        ${className}
      `}
    >
      {/* Effet Spotlight au survol */}
      {isHovered && (
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 200px at ${mousePosition.x}px ${mousePosition.y}px, rgba(53, 99, 240, 0.12), transparent)`,
          }}
        />
      )}

      {/* Contenu */}
      <div className="relative z-10">
        <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
          {project.tag}
        </p>
        <h3 className="mt-2 text-xl font-bold leading-tight tracking-tight">
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        {/* Stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <span
              key={s}
              className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs dark:bg-white/10"
            >
              {s}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs dark:bg-white/10">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        {/* Lien "Voir plus" */}
        <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-400">
          <span>Voir le détail</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </motion.button>
  );
}
