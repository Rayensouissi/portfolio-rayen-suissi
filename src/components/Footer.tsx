import { profile, type Contract } from "@/data/portfolioData";

export default function Footer({ contract, onContact }: { contract: Contract; onContact: () => void }) {
  const a = profile.availability[contract];
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="font-semibold">{profile.name}</p><p className="text-sm text-slate-500">{profile.location}</p></div>
        <div className="flex flex-wrap gap-3 text-sm">
          <button onClick={onContact} className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700">{a.label} dès le {a.date} : me contacter</button>
          <a href={`mailto:${profile.email}`} className="rounded-lg border border-slate-300 px-4 py-2 dark:border-slate-700">{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-300 px-4 py-2 dark:border-slate-700">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
