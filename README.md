# CareerAura ✨

**Discover your professional identity as a living, glowing 3D orb — powered by AI.**

CareerAura is an interactive experience that turns a short personality quiz into a unique, AI-generated "professional aura" — visualized as an animated 3D orb whose color and motion reflect your work style, and packaged into a shareable card for LinkedIn or Instagram.

🔗 **Live Demo:** [add your Vercel link here after deployment]

---

## ✨ Features

- **6-question interactive quiz** — quick, clickable, swipe-friendly
- **AI-powered analysis** — Google Gemini generates a structured professional archetype (traits, description, color palette) from your answers
- **Animated 3D orb** — built with React Three Fiber; color, glow, and motion are dynamically driven by your AI-generated result
- **Shareable Aura Card** — download a polished PNG card to post on LinkedIn or Instagram
- **Smooth motion design** — GSAP-powered transitions, staggered reveals, and an animated intro sequence
- **Fully responsive** — works across desktop and mobile

---

## 🛠️ Tech Stack

| Category | Tech |
|---|---|
| Framework | Next.js 14 (App Router), TypeScript |
| Styling | Tailwind CSS |
| 3D Graphics | React Three Fiber, drei, Three.js |
| Animation | GSAP |
| AI | Google Gemini API (structured JSON output) |
| Image Export | html-to-image |

---

## 🧠 How It Works

1. User answers 6 quick questions about their work style
2. Answers are sent to a Next.js API route (`/api/generate-aura`)
3. The route prompts **Gemini** to return a structured JSON object: archetype, traits, description, color palette, and an animation style
4. That data drives a **live 3D orb** — its color, glow, and motion are unique to each result
5. The result is rendered into a downloadable **Aura Card** for sharing

---

## 🚀 Running Locally

```bash
git clone https://github.com/your-username/career-aura.git
cd career-aura
npm install
```

Create a `.env.local` file in the root with your Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
```

Get a free key at [Google AI Studio](https://aistudio.google.com/apikey).

Then run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📁 Project Structure

```
career-aura/
├── app/
│   ├── page.tsx              # Landing page
│   ├── quiz/                 # Quiz flow
│   ├── result/                # Result reveal (orb + card)
│   └── api/generate-aura/     # Gemini API route
├── components/
│   ├── landing/                # Hero + intro loader
│   ├── quiz/                   # Quiz card, progress bar
│   ├── orb/                    # 3D orb (React Three Fiber)
│   ├── result/                 # Loading state, Aura Card
│   └── layout/                 # Shared UI (background, navigation)
├── lib/
│   ├── types.ts                 # TypeScript types
│   ├── quizData.ts              # Quiz questions
│   └── gemini.ts                # Gemini client setup
```

---

## 👩‍💻 About

Built by **Ayesha** — a frontend developer exploring the intersection of AI, 3D graphics, and motion design.

This project was built as a portfolio piece to demonstrate practical experience with generative AI integration, React Three Fiber, and advanced animation — not as a production SaaS product.