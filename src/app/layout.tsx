import type { Metadata, Viewport } from "next";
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
  title: "Mohamed Rayen Suissi – Ingénieur logiciel Full-Stack, Cloud, DevOps & QA",
  description:
    "Étudiant-ingénieur en double diplôme ESPRIT / 3iL Limoges. Full-Stack Java & Angular, Cloud Kubernetes, DevOps et QA. Stage dès le 12 avril 2027, alternance dès le 1er septembre 2027.",
  keywords: ["Mohamed Rayen Suissi", "Full-Stack", "Spring Boot", "Angular", "Kubernetes", "DevOps", "QA", "Stage", "Alternance", "Limoges"],
  authors: [{ name: "Mohamed Rayen Suissi" }],
  openGraph: {
    title: "Mohamed Rayen Suissi – Ingénieur logiciel",
    description: "Full-Stack, Cloud, DevOps & QA. Stage dès avril 2027, alternance dès septembre 2027.",
    type: "website",
    locale: "fr_FR",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F9FC" },
    { media: "(prefers-color-scheme: dark)", color: "#060B1A" },
  ],
};

// Applique le thème avant le premier rendu pour éviter le flash
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${jakarta.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
