# TEAMVB Digital Universe

Interactive 3D web universe showcasing **TEAMVB**, **Study Zone**, **Kush AI**, and **Kush AI Studio**.

- **Tagline:** India ka Trusted Study Companion
- **Motto:** Ratta nahi, concept clear.
- **Official APK Releases:** https://github.com/bhairamdeen75-png/studyzone-releases/releases/latest
- **Support Email:** teamvb27@gmail.com
- **Telegram Support:** https://t.me/bkstudyzone

## Tech Stack

- React 19 + TypeScript + Vite
- Three.js (composite procedural PBR 3D scenes with `RoomEnvironment`, software-WebGL pacing, and automatic 2D fallback)
- Tailwind CSS v4
- Node built-in test runner (`node:test`) via `tsx`

## Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run pure-logic unit tests
npx tsx --test src/utils/universeLogic.test.ts

# Build for root hosting
npm run build

# Build for GitHub Pages subdirectory (/Study-Zone/)
VITE_BASE_PATH=/Study-Zone/ npm run build
```

## Structure

- `src/data/brand.ts` — Verified official links, uploaded logo/screenshot asset paths, Study Zone modules, Kush AI Guru modes, Studio areas, ecosystem nodes, and FAQs.
- `src/data/translations.ts` — English and Hindi bilingual copy.
- `src/utils/universeLogic.ts` — Pure hash routing, SEO metadata, form validation, `mailto:` builder, popup cooldown, and scroll choreography logic.
- `src/utils/webgl.ts` — Shared WebGL feature/software detection, `RoomEnvironment` reflections, `afterDraw` pacing, procedural textures, and safe disposal.
- `src/scenes/` — Modular Three.js scenes (`HeroUniverseScene`, `EcosystemCanvas`, `KushAiOrbCanvas`, `StudioLabCanvas`, `TeamVbBrandCanvas`).
- `src/components/` — Navbar, Footer, Study Zone dual-phone showcase, Kush AI, Studio, TEAMVB, Ecosystem map, Download band, Download popup, Lightbox modal.
- `src/pages/` — Help & Support page and transparent Legal pages (Privacy Policy, Terms & Conditions, Advertising Disclosure).
- `.github/workflows/deploy.yml` — Automated GitHub Pages build & deploy workflow.
- `ANDROID_WEBVIEW_GUIDE.md` — Safe WebView integration guide for Study Zone native Android.

## Transparency Notes

- No fabricated user counts, ratings, testimonials, or company registration claims.
- Study Zone Phone 1 displays the real uploaded app screenshot; Phone 2 clearly labels its module screen as an interactive structure preview.
- Kush AI displays an honest product preview (no fake hardcoded AI backend responses).
- Kush AI Studio labels each module honestly (`In Development`, `Planned Rollout`, or `Coming Soon`).
- Help & Support uses an honest validated `mailto:` draft builder addressed to `teamvb27@gmail.com`.
