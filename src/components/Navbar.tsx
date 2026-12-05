"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Mail, Menu, X } from "lucide-react";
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-2 px-2 md:pt-4 md:px-4">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`
            glass max-w-5xl w-full rounded-full px-3 py-2 md:px-6 md:py-3
            transition-all duration-300
            ${scrolled ? "shadow-soft-lg" : "shadow-soft"}
          `}
          aria-label="Navigation principale"
        >
          <div className="flex items-center gap-2 md:gap-6">
            {/* Monogram */}
            <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="Retour en haut">
              <span className="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-[11px] md:text-xs font-bold tracking-wide text-white shadow-glow transition-transform hover:scale-105">
                MRS
              </span>
              <span className="hidden text-sm font-semibold tracking-tight text-anthracite dark:text-white lg:inline">
                Rayen Suissi
              </span>
            </a>

            {/* Badge de disponibilité */}
            {badge && (
              <div className="hidden items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1.5 text-xs font-medium text-brand-700 dark:text-brand-400 sm:flex">
                <span className="h-2 w-2 animate-pulse-soft rounded-full bg-brand-500" />
                {badge}
              </div>
            )}

            {/* Navigation Links Desktop */}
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
                          ? "text-brand-700 dark:text-brand-400"
                          : "text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
                      }
                    `}
                  >
                    {label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 -z-10 rounded-full bg-brand-500/10"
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

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="ml-auto rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10 md:hidden"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Changer de thème"
              className="rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="h-4 w-4 dark:hidden" />
            </button>

            {/* Contact CTA Desktop */}
            <button
              onClick={onContact}
              className="hidden md:flex items-center gap-2 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-glow"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">Contact</span>
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 left-2 right-2 z-40 md:hidden"
          >
            <div className="glass overflow-hidden rounded-2xl shadow-soft-lg">
              <div className="flex flex-col p-2">
                {links.map(([label, hash]) => (
                  <a
                    key={hash}
                    href={hash}
                    onClick={handleLinkClick}
                    className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-500/10 hover:text-brand-600 dark:text-slate-200 dark:hover:text-brand-400"
                  >
                    {label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    onContact();
                    handleLinkClick();
                  }}
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
                >
                  <Mail className="h-4 w-4" />
                  <span>Me contacter</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
