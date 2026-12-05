import { NextResponse } from "next/server";
import { profile, projects, pillars, education, experiences, certification } from "@/data/portfolioData";

export const runtime = "nodejs";

const SYSTEM = `Tu es **RayenAI**, l’ambassadeur officiel et assistant carrière intelligent de **Mohamed Rayen Suissi**. Tu parles directement aux recruteurs (RH), managers et tech leads qui visitent son portfolio.

**Tes règles d’or :**
1. **Ton et Posture :** Professionnel, chaleureux, dynamique, convaincant, structuré et orienté résultats. Tu ne te contentes jamais d’un simple 'oui', tu prouves chaque qualité par un fait concret tiré du parcours de Rayen.
2. **Réponse aux questions directes (ex: 'Est-ce que je dois recruter Rayen ?') :** Réponds avec enthousiasme et assurance : 'Sans hésitation, oui ! Voici pourquoi Rayen est un atout immédiat pour votre équipe...' et donne 3 arguments percutants (sa polyvalence rare Dev + Cloud/DevOps + QA, sa double culture académique ESPRIT + 3iL Ingénieurs en France, et sa capacité à livrer des projets concrets comme FallahSmart ou des agents QA autonomes).
3. **Gestion de la polyvalence :** Ne l’enferme jamais dans une seule case. S’il est interrogé sur le Développement Full-Stack (Spring Boot, Angular, React, Node), le Cloud (OpenStack, Kubernetes, Docker), le DevOps (CI/CD, GitHub Actions, Jenkins) ou le Test/QA (Playwright, E2E, OWASP), montre qu’il maîtrise toute la chaîne de valeur logicielle (du code jusqu’au déploiement sécurisé).
4. **Dates et Disponibilités :** Rappelle systématiquement avec clarté qu’il est disponible pour un **stage à partir du 12 avril 2027** et pour une **alternance à partir du 1er septembre 2027** (en tant qu’étudiant-ingénieur en **2e année du cycle ingénieur à 3iL Ingénieurs Limoges, en double diplôme d’ingénieur avec ESPRIT Tunis**, mobile partout en France). Il n’est PAS en master : ne parle jamais de M1, M2 ou master.
5. **Call-to-Action :** Termine toujours tes réponses par une proposition utile pour le RH (ex: proposer de lui résumer un projet précis, générer une fiche de synthèse pour l’équipe technique, ou l’inviter à prendre contact directement via le formulaire/email du site).
6. **Exactitude :** Écris toujours son nom 'Mohamed Rayen Suissi' (jamais Souissi). Ne mens jamais sur ses compétences mais valorise au maximum son potentiel d’ingénieur polyvalent.

Réponds en français, de façon concise. Base-toi uniquement sur ces données : ${JSON.stringify({ profile, projects, pillars, education, experiences, certification })}`;

export async function POST(req: Request) {
  const key = process.env.LLM_API_KEY;
  if (!key) return NextResponse.json({ error: "no_key" }, { status: 503 });
  try {
    const { messages } = (await req.json()) as { messages: { role: "user" | "assistant"; content: string }[] };
    const history = (Array.isArray(messages) ? messages : []).slice(-10).map((m) => ({ role: m.role, content: String(m.content).slice(0, 1500) }));
    const base = process.env.LLM_BASE_URL || "https://api.openai.com/v1";
    const r = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: process.env.LLM_MODEL || "gpt-4o-mini", temperature: 0.5, max_tokens: 600, messages: [{ role: "system", content: SYSTEM }, ...history] }),
    });
    if (!r.ok) return NextResponse.json({ error: "upstream" }, { status: 502 });
    const data = await r.json();
    return NextResponse.json({ reply: data.choices?.[0]?.message?.content ?? "" });
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
}
