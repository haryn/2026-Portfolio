# 3D Portfolio - Change Log

This file records all architectural decisions, design evolutions, asset optimizations, and implementation milestones for the 3D Portfolio website (`_personal/new-portfolio-website/2026_porfolio/3d-portfolio`).

---

## [2026-10-26] - COREITEX Experience Card Specification & Executive Board Report

### Major Milestone:
- **COREITEX Experience & Board Directorship Report**: Authored comprehensive executive report ([`docs/COREITEX-EXPERIENCE-AND-BOARD-REPORT.md`](file:///c:/Users/haryn/projects/_personal/new-portfolio-website/2026_porfolio/3d-portfolio/docs/COREITEX-EXPERIENCE-AND-BOARD-REPORT.md)) detailing the complete lifecycle of the COREI™ engagement: initial WordPress emergency diagnostic audit, static serverless migration to Firebase Hosting Spark Tier ($0/mo), Three.js 11-zone living 3D complex simulation, MP4 video scroll-scrubbing engine, Schema.org 501(c)(3) SEO, and subsequent appointment to the 13-member Board of Directors as Director of Technical Operations & Infrastructure.
- **Experience Card Markdown Specification**: Created [`docs/experience-card-coreitex.md`](file:///c:/Users/haryn/projects/_personal/new-portfolio-website/2026_porfolio/3d-portfolio/docs/experience-card-coreitex.md) providing exact, copy-paste JavaScript object code for `expCards` in `src/constants/index.js`, JSX layout patterns for `src/sections/Experience.jsx`, alternative case study formats for `src/sections/ShowcaseSection.jsx`, and synchronized resume/CV snippets for `resume.md` and `main_example.tex`.
- **Cross-Workspace Documentation Sync**: Mirrored the comprehensive report to `_client-work/coreitex-website/docs/` and synced the experience card specification to `_personal/ai-job-search/documents/`.
- **Contact Form Security**: Implemented dynamic arithmetic CAPTCHA verification in `src/sections/Contact.jsx` to eliminate automated spam submissions before dispatching through EmailJS.
- **Navigation & Micro-Animations**: Enhanced `src/components/NavBar.jsx` and `src/index.css` with a responsive neon gradient glow (`neon-gradient-text`) and continuous shift animation on hover for Resume & Contact links, plus compact icon representations on small viewports.
- **Interactive Showcase Overlays**: Added click/touch interaction in `src/sections/ShowcaseSection.jsx` to toggle the System Transparency details on mobile and touch devices with event propagation safeguards.
- **Analytics & Production Tuning**: Integrated Google Analytics 4 (`G-CYN58B3MV2`) tracking in `index.html`, added `rollup-plugin-terser` build optimization dependency, and added `.firebase/` to `.gitignore`.
