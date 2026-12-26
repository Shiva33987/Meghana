# Meghana Hospital — Architecture & Design Tokens

## Stack
- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript (clean multi-page routing, SEO metadata, fast client interactivity)
- **Styling**: Tailwind CSS + CSS Custom Properties (`tokens.css`) derived from the Meghana Hospital logo
- **Animation**: Framer Motion + CSS Keyframes (cinematic logo preloader, scroll reveals, reduced-motion support)
- **Icons**: Lucide React (clean medical & UI SVG icons, zero emoji icons)
- **AI & Voice**: Gravitas AI Concierge component with rule-based + contextual medical triage and Web Speech API (`SpeechRecognition` + `SpeechSynthesis`)

## Color Grading (From Meghana Hospital Logo)
- `--color-crimson`: `#C82032` (Heart + MEGHANA wordmark, emergency, primary action)
- `--color-crimson-dark`: `#A31827` (Hover / active state)
- `--color-crimson-soft`: `#FDF2F3` (Subtle badge / alert tint)
- `--color-blue`: `#0072BC` (Caring Hand + HOSPITAL wordmark, primary brand accent)
- `--color-blue-dark`: `#0B3C68` (Deep medical navy for headings, footer, dark bands)
- `--color-blue-soft`: `#EFF7FC` (Soft clinical surface tint)
- `--color-bg`: `#FFFFFF`
- `--color-surface`: `#F8FAFC`
- `--color-text`: `#0F172A`
- `--color-text-muted`: `#475569`
- `--color-border`: `#E2E8F0`

