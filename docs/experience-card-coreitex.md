# COREI™ Website Experience Card Specification

**Project Reference:** Community One Resources Initiatives Corporation (COREI™)  
**Live Production URL:** [https://corei-org.web.app](https://corei-org.web.app) | [https://coreitex.org](https://coreitex.org)  
**Role:** Board Member & Director of Technical Operations & Infrastructure  
**Tenure:** 2025 – Present  
**Category:** Executive Leadership · Full-Stack Web Architecture · 3D WebGL Simulation · Serverless Cloud  

---

## 1. Portfolio Experience Card Data (`expCards` in `src/constants/index.js`)

This ready-to-paste JavaScript object is designed for direct insertion into `expCards` array inside [`src/constants/index.js`](file:///c:/Users/haryn/projects/_personal/new-portfolio-website/2026_porfolio/3d-portfolio/src/constants/index.js):

```javascript
  {
    review: "Recruited to audit, modernize, and engineer an institutional digital ecosystem for a multi-million dollar rural development non-profit; appointed to the Board of Directors within weeks to lead digital transformation and technical governance.",
    imgPath: "/images/logos/corei_logo.webp",
    logoPath: "/images/logos/corei_logo.svg",
    title: "Board Member & Director of Technical Operations & Infrastructure — COREITEX (501(c)(3))",
    date: "2025 - Present",
    responsibilities: [
      "Appointed to the 13-member Board of Directors within weeks of engagement to direct technical governance, cloud architecture, and capital campaign digital strategy.",
      "Engineered an interactive 11-zone Three.js 3D Master Plan simulation matching civil blueprints with living environmental ambience (procedural hills, flocking birds, fluttering butterflies).",
      "Pioneered hardware-accelerated video scroll-scrubbing engine using keyframe-dense MP4 (GSAP ScrollTrigger), replacing 96 loose frames with a single 5.8MB asset.",
      "Architected a zero-cost serverless stack on Google Firebase Spark Tier and stealth Google Forms backend, reducing recurring hosting fees to $0/mo and code payload by 57%.",
      "Implemented Schema.org 501(c)(3) structured data and Google Analytics 4 telemetry, driving 100+ targeted East Texas visits and 100/100 Lighthouse benchmark scores.",
      "Designed and deployed an AI-driven multi-agent production harness codifying 28+ years of web engineering and technical SEO heuristics into automated workflows.",
    ],
  },
```

---

## 2. Integration into `Experience.jsx`

In [`src/sections/Experience.jsx`](file:///c:/Users/haryn/projects/_personal/new-portfolio-website/2026_porfolio/3d-portfolio/src/sections/Experience.jsx), this card slots naturally as **Experience Card 0** (most recent/active leadership role) or between the Principal Creative Technologist role and the Frontier AI Architect role.

### Layout Implementation Pattern:
```jsx
{/* ROW: COREITEX Board & Technical Operations */}
<div className="exp-card-wrapper timeline-card">
  <div className="xl:w-2/6">
    <GlowCard card={expCards[0]}>
      <div>
        <img 
          src={expCards[0].imgPath} 
          alt={`Experience as ${expCards[0].title}`} 
          className="w-full h-full object-contain p-4"
        />
      </div>
    </GlowCard>
  </div>
  <div className="xl:w-4/6">
    <div className="flex items-start">
      <div className="timeline-wrapper">
        <div className="timeline" />
        <div className="gradient-line w-1 h-full" />
      </div>
      <div className="expText flex xl:gap-20 md:gap-10 gap-5 relative z-20">
        <div className="timeline-logo">
          <img src={expCards[0].logoPath} alt={`${expCards[0].title} Logo`} />
        </div>
        <div>
          <h1 className="font-semibold text-3xl">{expCards[0].title}</h1>
          <p className="my-5 text-white-50">
            🗓️&nbsp;{expCards[0].date}
          </p>
          <p className="text-[#839CB5] italic">
            Executive Responsibilities & Governance
          </p>
          <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
            {expCards[0].responsibilities.map((responsibility, index) => (
              <li key={index} className="text-lg">
                {responsibility}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## 3. Alternative / Complementary Project Card (`ShowcaseSection.jsx`)

If featured under **Featured Projects** in [`src/sections/ShowcaseSection.jsx`](file:///c:/Users/haryn/projects/_personal/new-portfolio-website/2026_porfolio/3d-portfolio/src/sections/ShowcaseSection.jsx), use this object structure:

```javascript
{
  title: "COREI™: 3D Master Plan & Digital Transformation",
  image: "/images/corei-complex.webp",
  bgColor: "bg-emerald-950/20",
  url: "https://corei-org.web.app/",
  github: "https://github.com/haryn/coreitex-website",
  content: {
    challenge: "Non-profit's legacy WordPress site was slow, insecure, and unable to visually represent a planned multi-million dollar rural East Texas complex to donors.",
    solution: "Decoupled to serverless Firebase hosting, built a Three.js 3D living simulation of all 11 blueprint zones, and engineered an MP4 video scroll-scrubbing narrative.",
    accelerator: "Delivered 100/100 Lighthouse performance, $0/mo hosting overhead, 100+ visitors milestone, and an invitation to join the Board of Directors within weeks.",
  },
  aiTransparency: {
    workflow: "AI Multi-Agent Pipeline & 3D Living Ambience",
    tools: ["Three.js / WebGL", "GSAP ScrollTrigger", "Firebase Hosting", "FFmpeg MP4 Scrubbing", "Schema.org JSON-LD"]
  }
}
```

---

## 4. Resume & Candidate Profile Sync

### Markdown Resume Bullet Points (`resume.md` / `01-candidate-profile.md`):
```markdown
### Board Member & Director of Technical Operations & Infrastructure — COREITEX (Non-Profit) (2025 – Present)
COREITEX | Dallas–Fort Worth, TX & Mount Enterprise, TX
- Recruited to audit, repair, and modernize the non-profit's legacy web infrastructure; appointed to the 13-member Board of Directors within weeks to lead digital transformation and technical governance.
- Spearheaded the complete WordPress-to-serverless migration to Google Firebase Hosting, cutting monthly hosting costs to $0/mo and reducing codebase volume by 57%.
- Architected an interactive 11-zone Three.js 3D complex matching civil engineering blueprints with living procedural ambience (horizon hills, clouds, bird flocks, fountain spray).
- Developed a high-performance MP4 video scroll-scrubbing engine with GSAP ScrollTrigger (CRF 23, 4 keyframes/sec), cutting payload from 18.7MB to 5.8MB.
- Implemented Schema.org 501(c)(3) JSON-LD microdata, Google Analytics 4 telemetry, and serverless stealth Google Form endpoints with honeypot security.
- Deployed internal AI multi-agent workflows codifying 28+ years of engineering and SEO heuristics for rapid asset production.
```

### LaTeX CV Entry (`main_example.tex`):
```latex
\item{\cventry{2025-Present}{Board Member \& Director of Technical Operations \& Infrastructure}{COREITEX (Non-Profit)}{Dallas-Fort Worth, Texas}{}{\vspace{1pt}
\begin{itemize}
    \item Recruited to audit, repair, and modernize legacy web infrastructure; appointed to the Board of Directors within weeks to lead digital transformation and technical governance
    \item Migrated legacy WordPress monolith to Google Firebase Spark Tier, reducing monthly web hosting costs to \$0/mo and codebase volume by 57\%
    \item Built an interactive 11-zone Three.js 3D Master Plan simulation matching architectural blueprints with living procedural ambience (hills, bird flocks, clouds, fountain spray)
    \item Engineered hardware-accelerated MP4 video scroll-scrubbing with GSAP ScrollTrigger (CRF 23, 4 keyframes/sec) and serverless stealth Google Form backend
    \item Authored Schema.org 501(c)(3) JSON-LD microdata and GA4 telemetry, tracking 100+ East Texas visits and achieving 100/100 Lighthouse benchmark scores
\end{itemize}}}
```

---

## 5. Strategic Highlights & Talking Points

- **From Emergency Fix to Board Directorship:** Highlights exceptional technical trust and rapid peer recognition.
- **Enterprise Fiduciary Responsibility:** Shows ability to cut SaaS overhead to zero for mission-driven organizations.
- **Deep Technical Breadth:** Spans WebGL 3D math, video compression encoding, GSAP timeline scrubbing, serverless cloud hosting, and technical SEO schema.
