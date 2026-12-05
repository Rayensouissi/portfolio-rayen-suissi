"use client";
import { useEffect, useState } from "react";
import { Calendar, Check, Copy, Linkedin, Mail, X } from "lucide-react";
import { profile, type Contract } from "@/data/portfolioData";

export default function ContactModal({ open, onClose, contract }: { open: boolean; onClose: () => void; contract: Contract }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  if (!open) return null;
  const a = profile.availability[contract];
  const subject = `${a.label} à partir du ${a.date} – Mohamed Rayen Suissi`;
  const body = `Bonjour Rayen,\n\nJe vous contacte au sujet d’un ${a.label.toLowerCase()} (à partir du ${a.date}). Seriez-vous disponible pour un échange de 15 minutes ?\n\nCordialement,`;
  const cal = process.env.NEXT_PUBLIC_CALENDLY_URL;
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} };
  const row = "flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium transition-all hover:border-brand-500 hover:bg-brand-500/5 dark:border-white/10 dark:hover:border-brand-400";
  return (
    <div role="dialog" aria-modal="true" aria-label="Prendre contact" onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl dark:border-white/10 dark:bg-navy-900">
        <div className="flex items-start justify-between"><h2 className="text-xl font-bold">Prendre contact</h2><button onClick={onClose} aria-label="Fermer" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"><X className="h-5 w-5" /></button></div>
        <p className="mt-1 text-sm text-slate-500">Le message est pré-rempli pour : {a.label} dès le {a.date}.</p>
        <div className="mt-4 space-y-2">
          {cal && <a href={cal} target="_blank" rel="noopener noreferrer" className={row}><Calendar className="h-5 w-5 text-brand-600 dark:text-brand-400" />Réserver 15 min dans l’agenda</a>}
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`} className={row}><Mail className="h-5 w-5 text-brand-600 dark:text-brand-400" />Envoyer un e-mail pré-rempli</a>
          <button onClick={copy} className={`${row} w-full text-left`}>{copied ? <Check className="h-5 w-5 text-brand-600 dark:text-brand-400" /> : <Copy className="h-5 w-5 text-brand-600 dark:text-brand-400" />}{copied ? "Adresse copiée" : `Copier ${profile.email}`}</button>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={row}><Linkedin className="h-5 w-5 text-brand-600 dark:text-brand-400" />Écrire sur LinkedIn</a>
        </div>
      </div>
    </div>
  );
}
