# MindSpring AI — Your Mental Wellness Companion for Exam Success

**MindSpring AI** is an AI-powered wellness companion built for students preparing for competitive exams (JEE, NEET, UPSC, CAT, GATE, CUET). It uses **Google Gemini** to read between the lines of your journal entries, detect hidden stress triggers, and deliver personalized coping strategies — all before burnout sets in.

---

## The Problem

Students preparing for high-stakes exams face immense pressure. They normalize stress, ignore early warning signs, and have no private, non-judgmental space to process their emotions. Mental health resources are either clinical (intimidating), generic (useless), or expensive (inaccessible).

MindSpring AI bridges that gap: it's private, personalized, and purpose-built for exam stress.

## Key Features

| Feature | What It Does |
|---|---|
| **AI Check-In** | Daily mood/energy/sleep/study tracking with a Gemini-powered journal analysis |
| **Hidden Stress Detection** | Gemini reads journal entries and surfaces specific stress triggers (e.g., "pressure to meet daily study targets") |
| **Adaptive Coping Strategies** | Actionable, time-boxed suggestions that fit into an exam prep routine |
| **Continuous AI Companion** | 24/7 chat with a warm, empathetic AI that understands exam context |
| **Wellness History** | Track mood, energy, sleep, and study patterns over time |
| **Dashboard Insights** | At-a-glance view of trend data with Gemini analysis summaries |

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router) with React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **AI:** Google Gemini 2.0 Flash API
- **UI Components:** Custom Radix UI primitives (Slider, Label, Separator, Slot)
- **Icons:** Lucide React
- **Fonts:** Geist (Vercel)
- **Storage:** Browser localStorage (no backend required)

## Architecture

```
src/
├── app/
│   ├── api/
│   │   ├── analyze-journal/route.ts   # Gemini journal analysis endpoint
│   │   └── chat/route.ts              # Gemini chat companion endpoint
│   ├── dashboard/                     # Protected pages (check-in, history, companion)
│   ├── landing/                       # Marketing pages (hero, features, footer)
│   ├── layout.tsx                     # Root layout with skip-to-content
│   └── globals.css                    # Theme variables, reduced motion
├── components/
│   ├── analysis/                      # AI analysis result display
│   ├── check-in/                      # Daily check-in form with sliders
│   ├── companion/                     # Chat interface with Gemini
│   ├── dashboard/                     # Sidebar navigation, stat cards
│   ├── landing/                       # Hero, features, footer sections
│   └── ui/                            # Accessible UI primitives
├── contexts/
│   └── auth-context.tsx               # Mock authentication provider
├── lib/
│   ├── storage.ts                     # localStorage helpers
│   └── utils.ts                       # cn() utility
└── types/
    └── index.ts                       # TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js 20+
- A Google Gemini API key ([get one free](https://aistudio.google.com/apikey))

### Setup

```bash
# Clone and install
git clone <repo-url>
cd mindspring-ai
npm install

# Set your Gemini API key
# Create a .env.local file:
echo GEMINI_API_KEY=your_key_here > .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Design Decisions

### Why Gemini 2.0 Flash?
- Fast inference (critical for real-time chat and journal analysis)
- Strong instruction following (JSON output, safety guardrails)
- Free tier available for prototyping

### Why localStorage instead of a database?
- Zero backend infrastructure — the app is fully client-side
- Judges can demo without provisioning servers
- The abstraction layer (`storage.ts`) makes swapping to a real backend trivial

### Safety-First AI Prompts
Every Gemini prompt includes explicit safety rules: no diagnosis, no medication recommendations, no definitive mental health claims. The AI normalizes exam stress as a common experience and gently suggests trusted adults when distress exceeds typical exam pressure.

### Accessible by Default
- Skip-to-content navigation
- `aria-current="page"` on active nav links
- `role="meter"` with `aria-valuenow`/`aria-valuemin`/`aria-valuemax` on stress bar
- `role="alert"` on error messages, `role="status"` on loading states
- `aria-live="polite"` on chat messages and dynamic values
- `prefers-reduced-motion` respected at both CSS and JavaScript level
- Every decorative icon has `aria-hidden="true"`
- All form controls have explicit label associations via `htmlFor`/`id`

### WCAG 2.2 AA Compliance
- `focus-visible:ring-2` on all interactive elements
- Focus management on page transitions (check-in submission, error states)
- `tabIndex={-1}` on skip-to-content target and programmatically focused elements
- Color-coded stress levels with accompanying text labels (not color alone)

---

Built with ♥ for students who carry the weight of their dreams.
