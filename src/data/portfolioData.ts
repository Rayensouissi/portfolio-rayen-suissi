export type Focus = "global" | "fullstack" | "cloud" | "qa" | "ai";
export type Contract = "stage" | "alternance";
export type Domain = "fullstack" | "cloud" | "qa";

export const profile = {
  name: "Mohamed Rayen Suissi",
  email: "mohamedrayensuissi@outlook.com",
  linkedin: "https://linkedin.com/in/rayen-souissi/",
  cvUrl: "/CV_Rayen_Suissi.pdf",
  location: "Limoges, France ",
  status: "Étudiant-ingénieur en informatique en double diplôme entre l’ESPRIT (Tunisie) et 3iL Limoges (diplôme prévu en 2028)",
  availability: {
    stage: { label: "Stage", date: "12 avril 2027", iso: "2027-04-12", detail: "Stage de fin d’année / technique" },
    alternance: { label: "Alternance", date: "1er septembre 2027", iso: "2027-09-01", detail: "Contrat d’apprentissage ou de professionnalisation" },
  },
};

export const focuses: Record<Focus, { label: string; title: string; pitch: string; skills: string[]; pillars: string[]; projects: string[] }> = {
  global: { label: "Vue Globale (360°)", title: "Ingénieur logiciel polyvalent, du code au déploiement sécurisé", pitch: "Full-Stack, Cloud, DevOps et QA : Rayen maîtrise la chaîne complète, de l’API Spring Boot au cluster Kubernetes, avec des tests automatisés pour la fiabiliser.", skills: ["Spring Boot", "Angular", "Kubernetes", "GitHub Actions", "Playwright"], pillars: ["fullstack", "cloud", "devops", "qa"], projects: ["fallahsmart", "talabatn", "terranav", "callverse"] },
  fullstack: { label: "💻 Full-Stack", title: "Développeur Full-Stack Java, Angular, React et Node.js", pitch: "API REST sécurisées avec Spring Boot, interfaces Angular et React, stack MERN : Rayen livre des applications complètes et modulaires.", skills: ["Java", "Spring Boot", "Angular", "React.js", "TypeScript", "MySQL"], pillars: ["fullstack"], projects: ["fallahsmart", "callverse", "terranav", "talabatn"] },
  cloud: { label: "☁️ Cloud & DevOps", title: "Cloud & DevOps : des microservices orchestrés sous Kubernetes", pitch: "Spécialisé Cloud Computing à ESPRIT, Rayen a déployé une architecture microservices sur OpenStack et Kubernetes et automatise avec GitHub Actions et Jenkins.", skills: ["Kubernetes", "OpenStack", "Helm", "Docker", "GitHub Actions", "Jenkins"], pillars: ["cloud", "devops"], projects: ["fallahsmart", "talabatn", "callverse", "terranav"] },
  qa: { label: "🧪 QA & Tests", title: "QA et automatisation : un agent qui teste et audite pour vous", pitch: "Rayen a conçu un agent E2E et d’audit OWASP entièrement automatisé avec Playwright pour valider des plateformes web en production.", skills: ["Playwright", "Tests E2E", "OWASP", "Jasmine", "Karma"], pillars: ["qa"], projects: ["talabatn", "fallahsmart", "callverse", "terranav"] },
  ai: { label: "🔗 Blockchain / IA", title: "Blockchain et IA : de Hedera aux LLM locaux", pitch: "Certifié Hedera (HCDA), Rayen intègre aussi l’IA dans des applications réelles : vérification automatique de virements, Ollama et LLM.", skills: ["Hedera HCDA", "Ollama", "Intégration LLM", "Python"], pillars: ["qa"], projects: ["fallahsmart", "talabatn", "callverse", "terranav"] },
};

export const pillars = [
  { id: "fullstack", name: "Développement Full-Stack", items: ["Java", "Spring Boot", "Angular", "React.js", "Node.js", "TypeScript", "PHP/Symfony", "JavaFX", "MySQL", "MongoDB", "Oracle SQL/PL-SQL"] },
  { id: "cloud", name: "Cloud & Orchestration", items: ["OpenStack", "Kubernetes", "Helm", "Docker", "Linux (Ubuntu)", "Microservices"] },
  { id: "devops", name: "DevOps & CI/CD", items: ["Git", "GitHub Actions", "Jenkins", "Maven", "Automatisation de déploiements"] },
  { id: "qa", name: "QA, Tests & IA", items: ["Playwright", "Jasmine", "Karma", "Tests E2E", "Sécurité OWASP", "Python", "Ollama", "Intégration LLM"] },
];

export const projects: { id: string; title: string; tag: string; domains: Domain[]; stack: string[]; summary: string; architecture: string; challenges: string; impact: string }[] = [
  { id: "fallahsmart", title: "FallahSmart", tag: "AgriTech & Microservices", domains: ["fullstack", "cloud", "qa"], stack: ["Spring Boot", "Angular", "MySQL", "OpenStack", "Kubernetes"], summary: "Plateforme de gestion agricole et marketplace, en microservices, avec un module IA de vérification automatique de virements bancaires.", architecture: "Microservices Spring Boot, front Angular, base MySQL, déploiement cloud orchestré sous OpenStack et Kubernetes.", challenges: "Découper le domaine en services indépendants, orchestrer le déploiement, intégrer un module IA dans le flux de paiement.", impact: "Une application complète, du code à l’infrastructure, qui automatise la vérification des virements." },
  { id: "talabatn", title: "TalabaTN QA & Security Agent", tag: "QA / Automatisation / SecOps", domains: ["qa"], stack: ["Node.js", "Playwright", "OWASP"], summary: "Agent de test E2E et d’audit de sécurité OWASP entièrement automatisé pour des plateformes web en production.", architecture: "Agent Node.js piloté par Playwright : exploration, authentification, scénarios E2E et contrôles de sécurité OWASP, avec rapports automatiques.", challenges: "Tester une plateforme en production de façon fiable et répétable, sans intervention manuelle.", impact: "La fiabilité et la sécurité sont validées à la demande, sans effort de test manuel." },
  { id: "terranav", title: "TerraNav-JFX", tag: "Génie logiciel & Desktop", domains: ["fullstack"], stack: ["Java", "JavaFX"], summary: "Application desktop performante en Java et JavaFX, à l’architecture orientée objet avancée.", architecture: "Architecture orientée objet en couches, interface JavaFX.", challenges: "Structurer le code pour qu’il reste maintenable et évolutif.", impact: "Démonstration de solides bases en génie logiciel." },
  { id: "callverse", title: "Callverse & Talaba Score Calculator", tag: "Web & API", domains: ["fullstack"], stack: ["Web", "API", "Front/Back"], summary: "Applications web modernes front et back-end, conçues pour la haute disponibilité et une expérience utilisateur fluide.", architecture: "Séparation front-end / back-end communiquant par API.", challenges: "Garantir disponibilité et fluidité d’usage.", impact: "Des applications web utilisables au quotidien." },
];

export const education = [
  { period: "2026 – présent", title: "Cycle ingénieur en Informatique", place: "3iL Ingénieurs, Limoges, France" },
  { period: "2022 – présent", title: "Cycle Ingénieur en Informatique, spécialisation Cloud Computing", place: "ESPRIT, Tunis" },
  { period: "2021 – 2024", title: "Licence en Informatique de Gestion, mention Bien", place: "ESEN, Manouba" },
];
export const experiences = [
  { period: "Été 2025", title: "Développeur Full-Stack, immersion d’entreprise", text: "Plateforme e-learning interactive : API REST sécurisée Spring Boot et interface Angular." },
  { period: "Technix", title: "Développeur Web Full-Stack", text: "Architecture modulaire et application web full-stack sous stack MERN (MongoDB, Express, React.js, Node.js)." },
];
export const certification = { title: "Hedera Certified Developer Associate (HCDA)", by: "The Hashgraph Association", date: "octobre 2026" };
export const softSkills = "Esprit d’équipe, leadership et pédagogie (ancien entraîneur de football pour jeunes), rigueur technique et sens du service client.";
