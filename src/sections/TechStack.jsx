import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import TitleHeader from "../components/TitleHeader";
import TechIconCardExperience from "../components/models/tech_logos/TechIconCardExperience";
import { techStackIcons } from "../constants";
import GlowCard from "../components/GlowCard";

const TechStack = () => {
  // Animate the tech cards in the skills section
  useGSAP(() => {
    gsap.fromTo(
      ".tech-card",
      {
        y: 50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#skills",
          start: "top center",
        },
      }
    );
  });

  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Force Multiplier Tech Stack"
          sub="28 Years of Visual and Technical Mastery"
        />
        <div className="tech-grid">
          {techStackIcons.map((techStackIcon) => (
            <div
              key={techStackIcon.name}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <TechIconCardExperience model={techStackIcon} />
                </div>
                <div className="padding-x w-full">
                  <p>{techStackIcon.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Differentiation FAQ */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-4 p-8 card-border rounded-2xl bg-black-100/50">
            <h4 className="text-white text-xl font-bold">The "Jack of All Trades" Objection?</h4>
            <p className="text-white-50 leading-relaxed text-sm md:text-base">
              In a crowded market, I stand out as a T-shaped professional. I don't just "do everything"—I cross-pollinate disciplines. I bridge the gap between creative intent and engineering execution, delivering outcomes that are measurable and forward-thinking.
            </p>
          </div>
          <div className="flex flex-col gap-4 p-8 card-border rounded-2xl bg-black-100/50">
            <h4 className="text-white text-xl font-bold">How do these skills cross-pollinate?</h4>
            <p className="text-white-50 leading-relaxed text-sm md:text-base">
              I am the rare architect who can design a high-fidelity brand system one moment and hand-code a complex, AI-augmented automation pipeline the next. This synthesis ensures that your creative vision is never lost in technical translation.
            </p>
          </div>
        </div>

        {/* Competitive Differentiation Matrix */}
        <div id="competitive-positioning" className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Competitive Positioning</h3>
            <p className="text-white-50 uppercase tracking-widest text-xs">Why hire a hybrid specialist?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Standard Dev */}
            <GlowCard className="opacity-60 hover:opacity-100 transition-opacity">
              <h4 className="text-white-50 font-bold uppercase tracking-tighter text-sm mb-2">The Specialist</h4>
              <p className="text-xl font-bold text-white mb-6">Standard Developer</p>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-white/70 text-sm">
                  <span className="text-pink-300">✗</span> Design Execution
                </li>
                <li className="flex items-center gap-3 text-cyan-400 text-sm font-semibold">
                  <span>✓</span> Frontend Code
                </li>
                <li className="flex items-center gap-3 text-pink-300 text-sm">
                  <span>✗</span> AI Automation
                </li>
                <li className="flex items-center gap-3 text-pink-300 text-sm">
                  <span>✗</span> Brand Identity
                </li>
                <li className="flex items-center gap-3 text-white/40 text-sm italic">
                  <span>~</span> SEO Architecture
                </li>
                <li className="flex items-center gap-3 text-pink-300 text-sm">
                  <span>✗</span> Hispanic Market Strategy
                </li>
              </ul>
              <div className="pt-6 border-t border-white/5 mt-auto">
                <p className="text-xs text-white/30 italic">"Focuses on technical syntax over visual intent."</p>
              </div>
            </GlowCard>

            {/* Haryn - Hybrid */}
            <GlowCard glow afterClassName="from-cyan-500 to-purple-500" className="transform md:scale-105 z-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">
                The Force Multiplier
              </div>
              <h4 className="text-cyan-400 font-bold uppercase tracking-tighter text-sm mb-2">The Hybrid</h4>
              <p className="text-2xl font-black text-white mb-6">Haryn Murillo</p>
              <ul className="space-y-5 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-cyan-400 font-bold">
                  <img src="/images/gold-star.webp" className="w-4 h-4" alt="star" /> Pixel-Perfect Design
                </li>
                <li className="flex items-center gap-3 text-cyan-400 font-bold">
                  <img src="/images/gold-star.webp" className="w-4 h-4" alt="star" /> Production-Ready Code
                </li>
                <li className="flex items-center gap-3 text-cyan-400 font-bold">
                  <img src="/images/gold-star.webp" className="w-4 h-4" alt="star" /> AI Workflow Automation
                </li>
                <li className="flex items-center gap-3 text-cyan-400 font-bold">
                  <img src="/images/gold-star.webp" className="w-4 h-4" alt="star" /> Brand Identity Systems
                </li>
                <li className="flex items-center gap-3 text-cyan-400 font-bold">
                  <img src="/images/gold-star.webp" className="w-4 h-4" alt="star" /> Strategic SEO & Marketing
                </li>
                <li className="flex items-center gap-3 text-cyan-400 font-bold">
                  <img src="/images/gold-star.webp" className="w-4 h-4" alt="star" /> Hispanic Market Fluency
                </li>
              </ul>
              <div className="pt-6 border-t border-cyan-500/20 mt-auto">
                <p className="text-sm text-cyan-400 font-bold italic">"Design-Thinking + Engineering Logic + AI Velocity."</p>
              </div>
            </GlowCard>

            {/* Standard Designer */}
            <GlowCard className="opacity-60 hover:opacity-100 transition-opacity">
              <h4 className="text-white-50 font-bold uppercase tracking-tighter text-sm mb-2">The Creative</h4>
              <p className="text-xl font-bold text-white mb-6">Standard Designer</p>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-cyan-400 text-sm font-semibold">
                  <span>✓</span> Design Execution
                </li>
                <li className="flex items-center gap-3 text-pink-300 text-sm">
                  <span>✗</span> Frontend Code
                </li>
                <li className="flex items-center gap-3 text-pink-300 text-sm">
                  <span>✗</span> AI Automation
                </li>
                <li className="flex items-center gap-3 text-cyan-400 text-sm font-semibold">
                  <span>✓</span> Brand Identity
                </li>
                <li className="flex items-center gap-3 text-pink-300 text-sm">
                  <span>✗</span> SEO Architecture
                </li>
                <li className="flex items-center gap-3 text-white/40 text-sm italic">
                  <span>~</span> Hispanic Market Strategy
                </li>
              </ul>
              <div className="pt-6 border-t border-white/5 mt-auto">
                <p className="text-xs text-white/30 italic">"Focuses on aesthetic form over functional scale."</p>
              </div>
            </GlowCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
