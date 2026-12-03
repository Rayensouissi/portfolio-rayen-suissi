"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { 
  skills, 
  masteryLevels, 
  skillDomains, 
  type MasteryLevel, 
  type SkillDomain,
  type Focus 
} from "@/data/portfolioData";

type SortMode = "mastery" | "domain";

const colorMap = {
  emerald: "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  blue: "border-blue-500 bg-blue-500/10 text-blue-700 dark:text-blue-400",
  violet: "border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-400",
  amber: "border-amber-500 bg-amber-500/10 text-amber-700 dark:text-amber-400",
};

export default function SkillsMatrix({ focus }: { focus: Focus }) {
  const [sortMode, setSortMode] = useState<SortMode>("mastery");
  const [filterDomain, setFilterDomain] = useState<SkillDomain | "all">("all");

  // Filtrer et trier les compétences
  const filteredSkills = useMemo(() => {
    let filtered = filterDomain === "all" 
      ? skills 
      : skills.filter(s => s.domains.includes(filterDomain));

    if (sortMode === "mastery") {
      return filtered.sort((a, b) => 
        masteryLevels[a.level].order - masteryLevels[b.level].order
      );
    } else {
      // Tri par domaine puis par niveau
      return filtered.sort((a, b) => {
        const domainCompare = a.domains[0].localeCompare(b.domains[0]);
        if (domainCompare !== 0) return domainCompare;
        return masteryLevels[a.level].order - masteryLevels[b.level].order;
      });
    }
  }, [sortMode, filterDomain]);

  // Grouper par niveau de maîtrise pour l'affichage
  const groupedByLevel = useMemo(() => {
    const groups: Record<MasteryLevel, typeof filteredSkills> = {
      core: [],
      advanced: [],
      solid: [],
      emerging: [],
    };
    
    filteredSkills.forEach(skill => {
      groups[skill.level].push(skill);
    });
    
    return groups;
  }, [filteredSkills]);

  return (
    <section id="competences" className="mx-auto max-w-6xl px-4 py-14">
      {/* En-tête */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold sm:text-3xl">Compétences par niveau de maîtrise</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Technologies classées par ordre de maîtrise croissant, avec preuve concrète d'usage.
        </p>
      </div>

      {/* Filtres et tri */}
      <div className="mb-6 flex flex-wrap gap-3">
        {/* Boutons de tri */}
        <div className="flex gap-2 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
          <button
            onClick={() => setSortMode("mastery")}
            className={clsx(
              "rounded-lg px-4 py-2 text-sm font-medium transition",
              sortMode === "mastery"
                ? "bg-emerald-500 text-white"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            Par maîtrise
          </button>
          <button
            onClick={() => setSortMode("domain")}
            className={clsx(
              "rounded-lg px-4 py-2 text-sm font-medium transition",
              sortMode === "domain"
                ? "bg-emerald-500 text-white"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            Par domaine
          </button>
        </div>

        {/* Filtres par domaine */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterDomain("all")}
            className={clsx(
              "rounded-lg px-3 py-2 text-sm font-medium transition",
              filterDomain === "all"
                ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            Toutes
          </button>
          {Object.values(skillDomains).map((domain) => (
            <button
              key={domain.id}
              onClick={() => setFilterDomain(domain.id)}
              className={clsx(
                "rounded-lg px-3 py-2 text-sm font-medium transition",
                filterDomain === domain.id
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              {domain.icon} {domain.label}
            </button>
          ))}
        </div>
      </div>

      {/* Affichage des compétences par niveau */}
      <motion.div layout className="space-y-8">
        {Object.entries(masteryLevels).map(([levelKey, levelData]) => {
          const levelSkills = groupedByLevel[levelKey as MasteryLevel];
          if (levelSkills.length === 0) return null;

          return (
            <motion.div
              key={levelKey}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* En-tête du niveau */}
              <div className="flex items-center gap-3">
                <div className={clsx(
                  "flex items-center gap-2 rounded-full border-2 px-4 py-1.5 text-sm font-bold",
                  colorMap[levelData.color as keyof typeof colorMap]
                )}>
                  <span className="text-lg">●</span>
                  <span>{levelData.label}</span>
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {levelData.description}
                </span>
                <span className="ml-auto font-mono text-xs text-slate-400">
                  {levelSkills.length} {levelSkills.length > 1 ? "compétences" : "compétence"}
                </span>
              </div>

              {/* Grille de compétences */}
              <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {levelSkills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      className={clsx(
                        "group relative overflow-hidden rounded-xl border-2 p-4 transition-all hover:shadow-lg",
                        colorMap[levelData.color as keyof typeof colorMap]
                      )}
                    >
                      {/* Nom de la compétence */}
                      <h3 className="font-semibold leading-tight">
                        {skill.name}
                      </h3>

                      {/* Domaines */}
                      <div className="mt-2 flex flex-wrap gap-1">
                        {skill.domains.map((domain) => (
                          <span
                            key={domain}
                            className="text-xs opacity-70"
                          >
                            {skillDomains[domain].icon}
                          </span>
                        ))}
                      </div>

                      {/* Preuve concrète */}
                      <p className="mt-3 text-xs leading-relaxed opacity-80">
                        {skill.proof}
                      </p>

                      {/* Badge niveau (au survol) */}
                      <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide dark:bg-slate-900/90">
                          Niv. {levelData.order}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Message si aucun résultat */}
      {filteredSkills.length === 0 && (
        <div className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
          <p className="text-slate-500 dark:text-slate-400">
            Aucune compétence trouvée pour ce filtre.
          </p>
        </div>
      )}
    </section>
  );
}
