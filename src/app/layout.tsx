import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"], 
  variable: "--font-jakarta",
  display: "swap",
});

const serif = Instrument_Serif({ 
  subsets: ["latin"], 
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const mono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohamed Rayen Suissi – Full-Stack, Cloud, DevOps & QA",
  description: "Étudiant EADL à 3iL Ingénieurs Limoges. Stage dès le 12 avril 2027, alternance dès le 1er septembre 2027. Interrogez mon agent IA.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html 
      lang="fr" 
      className={`${jakarta.variable} ${serif.variable} ${mono.variable}`} 
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
