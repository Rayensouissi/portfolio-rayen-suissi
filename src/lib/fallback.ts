import { profile } from "@/data/portfolioData";

const A = profile.availability;
const CTA = "\n\nSouhaitez-vous que je prépare une fiche de synthèse pour votre équipe technique, ou que je détaille un projet précis ?";
const DISPO = `Mohamed Rayen Suissi est disponible pour un stage à partir du ${A.stage.date} et pour une alternance à partir du ${A.alternance.date} (${profile.school}, mobile partout en France).`;

const rules: [RegExp, string][] = [
  [/cv|curriculum|télécharg|telecharg/i, `Le CV de Mohamed Rayen Suissi est disponible ici : ${profile.cvUrl} (bouton « Télécharger le CV » en haut de page).

${DISPO}`],
  [/résum|resum|manager|synth|fiche/i, `Fiche de synthèse – Mohamed Rayen Suissi\n• Profil : ${profile.school}, spécialisation Cloud Computing.\n• Stack : Java/Spring Boot, Angular, React, Node.js · Docker, Kubernetes, OpenStack · GitHub Actions, Jenkins · Playwright, OWASP.\n• Réalisations : FallahSmart (microservices sur OpenStack et Kubernetes, module IA), agent QA et sécurité TalabaTN.\n• Certification : Hedera HCDA (octobre 2026).\n• ${DISPO}`],
  [/recrut|pourquoi|atout|embauch/i, `Sans hésitation, oui ! Voici pourquoi Rayen est un atout immédiat :\n1. Une polyvalence rare : développement Full-Stack, Cloud/DevOps et QA, toute la chaîne du code au déploiement sécurisé.\n2. Une double culture académique : ESPRIT et 3iL Ingénieurs, avec le terrain en France.\n3. Des livrables concrets : FallahSmart (microservices, Kubernetes, IA) et un agent QA autonome pour TalabaTN.\n\n${DISPO}`],
  [/dispo|stage|alternance|avril|sept|quand|date/i, DISPO],
  [/cloud|devops|kube|docker|openstack|ci\/cd|jenkins|github|helm/i, "Côté Cloud et DevOps, Rayen a orchestré FallahSmart (microservices Spring Boot et Angular) sous OpenStack et Kubernetes, avec Docker, Helm et Linux Ubuntu. Il pratique Git, GitHub Actions, Jenkins et Maven pour automatiser les déploiements. Il est étudiant et progresse vite : son niveau est celui d’un futur ingénieur déjà opérationnel sur ces outils."],
  [/qa|test|playwright|owasp|sécu|secu/i, "Rayen a développé un agent de tests E2E et d’audit de sécurité OWASP entièrement automatisé (Node.js, Playwright) pour valider la fiabilité et la sécurité de plateformes web en production. Il connaît aussi Jasmine et Karma côté Angular."],
  [/\bia\b|\bai\b|llm|ollama|hedera|blockchain|python/i, "Rayen est Hedera Certified Developer Associate (HCDA, octobre 2026). Il a intégré un module IA de vérification automatique de virements bancaires dans FallahSmart et travaille avec Python, Ollama et l’intégration de LLM."],
  [/full|spring|angular|react|java|node|front|back/i, "En Full-Stack, Rayen pratique Java et Spring Boot (API REST sécurisées), Angular, React, Node.js, TypeScript, PHP/Symfony et JavaFX, avec MySQL, MongoDB et Oracle. Exemples : plateforme e-learning (Spring Boot et Angular), application MERN chez Technix, FallahSmart."],
  [/contact|mail|linkedin|entretien|appel|joindre/i, `Vous pouvez écrire à ${profile.email} ou planifier un échange de 15 minutes avec le bouton « Planifier un entretien » en haut de page.`],
];

export function fallbackAnswer(q: string): string {
  const hit = rules.find(([re]) => re.test(q));
  return (hit ? hit[1] : `Je suis RayenAI, l’assistant de Mohamed Rayen Suissi. Je peux parler de ses compétences (Full-Stack, Cloud, DevOps, QA), de ses projets, de sa certification Hedera et de ses disponibilités.\n\n${DISPO}`) + CTA;
}
