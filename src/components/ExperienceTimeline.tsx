"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, GraduationCap, Briefcase, Heart } from "lucide-react";
import { certification, education, experiences, softSkills } from "@/data/portfolioData";

function TimelineColumn({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: React.ElementType;
  items: { period: string; title: string; text: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [40, 0, 0, -40]);

  return (
    <motion.div ref={ref} style={{ opacity, y }} className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/10">
          <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>

      {/* Timeline verticale */}
      <div className="relative space-y-8 border-l-2 border-brand-500/30 pl-8">
        {items.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative"
          >
            {/* Point lumineux */}
            <div className="absolute -left-[37px] top-2 flex h-4 w-4 items-center justify-center">
              <div className="h-3 w-3 rounded-full bg-brand-500 shadow-glow" />
            </div>

            {/* Contenu */}
            <div className="space-y-1">
              <p className="font-mono text-xs font-medium uppercase tracking-wide text-brand-600 dark:text-brand-400">
                {item.period}
              </p>
              <p className="font-semibold leading-tight">{item.title}</p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function ExperienceTimeline() {
  return (
    <section id="parcours" className="mx-auto max-w-6xl px-4 py-24">
      {/* En-tête */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <p className="section-eyebrow">03 — Parcours</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="font-serif italic text-brand-600 dark:text-brand-400">Parcours</span> & Formation
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Double diplôme d'ingénieur, expériences professionnelles et certifications
        </p>
      </motion.div>

      {/* Colonnes Formation & Expériences */}
      <div className="grid gap-12 md:grid-cols-2">
        <TimelineColumn
          title="Formation"
          icon={GraduationCap}
          items={education.map((e) => ({
            period: e.period,
            title: e.title,
            text: e.place,
          }))}
        />
        <TimelineColumn
          title="Expériences"
          icon={Briefcase}
          items={experiences}
        />
      </div>

      {/* Certification & Soft Skills */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Certification Hedera */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass group rounded-3xl p-6 shadow-soft transition-all hover:shadow-soft-lg"
        >
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10">
              <Award className="h-6 w-6 text-brand-600 dark:text-brand-400" />
            </div>
            <div className="space-y-1">
              <p className="font-semibold leading-tight">{certification.title}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {certification.by}
              </p>
              <p className="font-mono text-xs font-medium uppercase tracking-wide text-brand-600 dark:text-brand-400">
                Obtenue en {certification.date}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass group rounded-3xl p-6 shadow-soft transition-all hover:shadow-soft-lg"
        >
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10">
              <Heart className="h-6 w-6 text-sky-600 dark:text-sky-400" />
            </div>
            <div className="space-y-1">
              <p className="font-semibold">Soft Skills</p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {softSkills}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
