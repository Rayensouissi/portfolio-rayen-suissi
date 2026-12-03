import { Award } from "lucide-react";
import { certification, education, experiences, softSkills } from "@/data/portfolioData";

function Col({ title, items }: { title: string; items: { period: string; title: string; text: string }[] }) {
  return (
    <div>
      <h3 className="mb-4 text-lg font-semibold">{title}</h3>
      <ol className="space-y-5 border-l-2 border-emerald-500/40 pl-5">
        {items.map((i) => (
          <li key={i.title} className="relative">
            <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-emerald-500" />
            <p className="font-mono text-xs text-slate-500">{i.period}</p>
            <p className="font-medium">{i.title}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{i.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ExperienceTimeline() {
  return (
    <section id="parcours" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-bold sm:text-3xl">Parcours</h2>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <Col title="Formation" items={education.map((e) => ({ period: e.period, title: e.title, text: e.place }))} />
        <Col title="Expériences" items={experiences} />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="flex gap-3 rounded-2xl border border-emerald-500 bg-emerald-500/5 p-5"><Award className="h-6 w-6 shrink-0 text-emerald-600" /><div><p className="font-semibold">{certification.title}</p><p className="text-sm text-slate-600 dark:text-slate-300">{certification.by}, obtenue en {certification.date}</p></div></div>
        <div className="rounded-2xl border border-slate-200 p-5 text-sm dark:border-slate-800"><p className="font-semibold">Soft skills</p><p className="mt-1 text-slate-600 dark:text-slate-300">{softSkills}</p></div>
      </div>
    </section>
  );
}
