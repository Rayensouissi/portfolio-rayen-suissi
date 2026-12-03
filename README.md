# Portfolio de Mohamed Rayen Suissi

Portfolio moderne avec **design "Warm Editorial Tech"** — interface bienveillante, fluide et premium pour inspirer confiance aux recruteurs.

## ✨ Caractéristiques Principales

### 🎨 Design System Premium
- **Mode Clair par défaut** (rassurant pour les RH) avec basculement vers Mode Sombre
- **Palette "Warm Editorial Tech"** : Émeraude/Sauge + touches Ambre chaleureux
- **Typographie éditoriale** : Plus Jakarta Sans + accents Instrument Serif
- **Micro-interactions fluides** avec Framer Motion (60fps)
- **Glassmorphisme & effets subtils** : grain texture, halos lumineux, shadows douces

### 🧭 Navigation "Dynamic Island"
- Barre flottante centrée avec effet backdrop-blur
- Indicateur de section active avec transition magnétique `layoutId`
- Badge de disponibilité en temps réel

### 🎯 Hero Section Immersif
- Badges de disponibilité avec pulsation douce
- Sélecteur de profil RH avec morphing fluide entre focus (360°, Full-Stack, Cloud, QA, IA)
- Transition de contenu avec `AnimatePresence`
- Carte de disponibilité glassmorphique

### 📦 Projets en Bento Grid
- Grille asymétrique harmonieuse
- Effet Spotlight qui suit le curseur au survol
- Drawer latéral (coulissant à droite) pour les études de cas détaillées

### 📚 Compétences par Niveaux de Maîtrise
- **4 niveaux hiérarchiques** : Cœur de Maîtrise → Avancée → Solide → Exploration & IA
- Filtres par domaine (Full-Stack, Cloud, QA, Blockchain & IA)
- **Preuves concrètes** pour chaque compétence (pas de pourcentages arbitraires)
- Transitions layout fluides

### ⏱️ Timeline Parcours Animée
- Animations au scroll avec `useScroll` et `useTransform`
- Points lumineux avec effet glow
- Certifications et soft skills mis en valeur

### 🤖 RayenAI – Assistant Carrière Bienveillant
- Accueil chaleureux et pédagogique
- Actions rapides contextuelles (CV, Contact, Dates)
- Suggestions horizontales scrollables
- Indicateur de frappe avec 3 points animés
- Bouton flottant avec animation d'entrée
- Chat popup avec glassmorphisme

## 🚀 Démarrage Rapide

### Installation
```bash
npm install
npm run dev
```

### Configuration

1. **CV** : Placez votre CV dans `public/CV_Rayen_Suissi.pdf`

2. **Variables d'environnement** : Copiez `.env.example` vers `.env.local`
   ```env
   # Optionnel - Pour l'agent IA RayenAI
   LLM_API_KEY=your_openai_key
   LLM_BASE_URL=https://api.openai.com/v1
   LLM_MODEL=gpt-4
   
   # Optionnel - Pour le calendrier de rendez-vous
   NEXT_PUBLIC_CALENDLY_URL=your_calendly_link
   ```
   
   > **Note** : Sans clé API, l'agent utilise son moteur de règles intégré (fallback)

3. **Données** : Modifiez vos informations dans `src/data/portfolioData.ts`

## 📦 Structure du Projet

```
src/
├── app/
│   ├── api/chat/          # Route API pour RayenAI
│   ├── globals.css        # Styles globaux + système de design
│   ├── layout.tsx         # Layout racine avec polices
│   └── page.tsx           # Page principale
├── components/
│   ├── Navbar.tsx         # Navigation flottante Dynamic Island
│   ├── HeroSection.tsx    # Section hero avec sélecteur de profil
│   ├── SkillsMatrix.tsx   # Compétences par niveaux de maîtrise
│   ├── ProjectsShowcase.tsx # Bento Grid avec Spotlight
│   ├── ExperienceTimeline.tsx # Timeline animée
│   ├── RecruiterAIAgent.tsx # Assistant IA conversationnel
│   └── ...
├── data/
│   └── portfolioData.ts   # Données du portfolio (à personnaliser)
└── lib/
    └── fallback.ts        # Moteur de règles pour l'IA (sans API)
```

## 🎨 Personnalisation

### Palette de Couleurs
Modifiez dans `tailwind.config.ts` :
```typescript
colors: {
  alabaster: "#FAF9F6",    // Fond clair
  anthracite: "#111827",   // Texte principal
  obsidian: "#0B0F17",     // Fond sombre
  emerald: { ... },        // Accent principal
  amber: { ... },          // Accent chaleureux
}
```

### Typographie
Changez les polices dans `src/app/layout.tsx` :
```typescript
const jakarta = Plus_Jakarta_Sans({ ... });
const serif = Instrument_Serif({ ... });
```

### Données Personnelles
Éditez `src/data/portfolioData.ts` pour modifier :
- Profil & disponibilités
- Focus métier (360°, Full-Stack, Cloud, QA, IA)
- Compétences par niveau de maîtrise
- Projets & expériences
- Parcours & certifications

## 🚀 Déploiement sur Vercel

1. Importez votre dépôt GitHub sur [Vercel](https://vercel.com)
2. Ajoutez les variables d'environnement (optionnelles)
3. Déployez !

Vercel détectera automatiquement Next.js et configurera tout.

## 🛠️ Technologies

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (Design System custom)
- **Framer Motion** (Animations 60fps)
- **Lucide Icons**
- **OpenAI API** (optionnel pour RayenAI)

## 📄 Licence

MIT © Mohamed Rayen Suissi

---

**Conçu avec ❤️ et une attention extrême aux détails pour créer une expérience mémorable.**
