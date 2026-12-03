"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Mail } from "lucide-react";
import { profile } from "@/data/portfolioData";

const links = [
  ["Compétences", "#competences"],
  ["Projets", "#projets"],
  ["Parcours", "#parcours"],
  ["Agent IA", "#agent"],
];

export default function Navbar({ onContact }: { onContact: () => void }) {
  const [activeSection, setActiveSection] = useState("");
  const [badge, setBadge] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const d = Math.ceil(
      (new Date(profile.availability.stage.iso).getTime() - Date.now()) / 864e5
    );
    setBadge(d > 0 ? `Stage dans ${d} j` : "Disponible");
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Active section detection
      const sections = links.map(([, hash]) => hash.slice(1));
      const current = sections.find((id) => {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      setActiveSection(current || "");
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  useEffect(() => {
    try {
      // Default to light mode
      const savedTheme = localStorage.getItem("theme");
      if (!savedTheme || savedTheme === "light") {
        document.documentElement.classList.remove("dark");
      }
    } catch {}
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`
          glass max-w-5xl w-full rounded-full px-6 py-3
          transition-all duration-300
          ${scrolled ? "shadow-soft-lg" : "shadow-soft"}
        `}
        aria-label="Navigation principale"
      >
        <div className="flex items-center gap-6">
          {/* Monogram */}
          <a
            href="#top"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 font-bold text-white shadow-sm transition-transform hover:scale-105"
          >
            MRS
          </a>

          {/* Badge de disponibilité */}
          {badge && (
            <div className="hidden items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 sm:flex">
              <span className="h-2 w-2 animate-pulse-soft rounded-full bg-emerald-500" />
              {badge}
            </div>
          )}

          {/* Navigation Links avec indicateur actif */}
          <div className="relative ml-auto hidden items-center gap-1 md:flex">
            {links.map(([label, hash]) => {
              const isActive = activeSection === hash.slice(1);
              return (
                <a
                  key={hash}
                  href={hash}
                  className={`
                    relative px-3 py-1.5 text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
                    }
                  `}
                >
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 -z-10 rounded-full bg-emerald-500/10"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Changer de thème"
            className="rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="h-4 w-4 dark:hidden" />
          </button>

          {/* Contact CTA */}
          <button
            onClick={onContact}
            className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-glow-emerald"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">Contact</span>
          </button>
        </div>
      </motion.nav>
    </header>
  );
}
