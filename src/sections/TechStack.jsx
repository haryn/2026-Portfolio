import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import TitleHeader from "../components/TitleHeader";
import TechIconCardExperience from "../components/models/tech_logos/TechIconCardExperience";
import { techStackIcons } from "../constants";
// import { techStackImgs } from "../constants";

const TechStack = () => {
  // Animate the tech cards in the skills section
  useGSAP(() => {
    // This animation is triggered when the user scrolls to the #skills wrapper
    // The animation starts when the top of the wrapper is at the center of the screen
    // The animation is staggered, meaning each card will animate in sequence
    // The animation ease is set to "power2.inOut", which is a slow-in fast-out ease
    gsap.fromTo(
      ".tech-card",
      {
        // Initial values
        y: 50, // Move the cards down by 50px
        opacity: 0, // Set the opacity to 0
      },
      {
        // Final values
        y: 0, // Move the cards back to the top
        opacity: 1, // Set the opacity to 1
        duration: 1, // Duration of the animation
        ease: "power2.inOut", // Ease of the animation
        stagger: 0.2, // Stagger the animation by 0.2 seconds
        scrollTrigger: {
          trigger: "#skills", // Trigger the animation when the user scrolls to the #skills wrapper
          start: "top center", // Start the animation when the top of the wrapper is at the center of the screen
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
          {/* Loop through the techStackIcons array and create a component for each item. 
              The key is set to the name of the tech stack icon, and the classnames are set to 
              card-border, tech-card, overflow-hidden, and group. The xl:rounded-full and rounded-lg 
              classes are only applied on larger screens. */}
          {techStackIcons.map((techStackIcon) => (
            <div
              key={techStackIcon.name}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              {/* The tech-card-animated-bg div is used to create a background animation when the 
                  component is hovered. */}
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                {/* The tech-icon-wrapper div contains the TechIconCardExperience component, 
                    which renders the 3D model of the tech stack icon. */}
                <div className="tech-icon-wrapper">
                  <TechIconCardExperience model={techStackIcon} />
                </div>
                {/* The padding-x and w-full classes are used to add horizontal padding to the 
                    text and make it take up the full width of the component. */}
                <div className="padding-x w-full">
                  {/* The p tag contains the name of the tech stack icon. */}
                  <p>{techStackIcon.name}</p>
                </div>
              </div>
            </div>
          ))}

          {/* This is for the img part */}
          {/* {techStackImgs.map((techStackIcon, index) => (
            <div
              key={index}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <img src={techStackIcon.imgPath} alt={`${techStackIcon.name} Icon`} />
                </div>
                <div className="padding-x w-full">
                  <p>{techStackIcon.name}</p>
                </div>
              </div>
            </div>
          ))} */}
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
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Competitive Positioning</h3>
            <p className="text-white-50 uppercase tracking-widest text-xs">Why hire a hybrid specialist?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Standard Dev */}
            <div className="card-border rounded-3xl p-8 bg-black-100/20 flex flex-col opacity-60 hover:opacity-100 transition-opacity">
              <h4 className="text-white-50 font-bold uppercase tracking-tighter text-sm mb-2">The Specialist</h4>
              <p className="text-xl font-bold text-white mb-6">Standard Developer</p>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-white/70 text-sm">
                  <span className="text-red-500">✗</span> Design Execution
                </li>
                <li className="flex items-center gap-3 text-green-500 text-sm font-semibold">
                  <span>✓</span> Frontend Code
                </li>
                <li className="flex items-center gap-3 text-red-500 text-sm">
                  <span>✗</span> AI Automation
                </li>
                <li className="flex items-center gap-3 text-red-500 text-sm">
                  <span>✗</span> Brand Identity
                </li>
                <li className="flex items-center gap-3 text-white/40 text-sm italic">
                  <span>~</span> SEO Architecture
                </li>
                <li className="flex items-center gap-3 text-red-500 text-sm">
                  <span>✗</span> Hispanic Market Strategy
                </li>
              </ul>
              <div className="pt-6 border-t border-white/5 mt-auto">
                <p className="text-xs text-white/30 italic">"Focuses on technical syntax over visual intent."</p>
              </div>
            </div>

            {/* Haryn - Hybrid */}
            <div className="card-border rounded-3xl p-8 bg-blue-600/10 border-blue-500/50 flex flex-col relative transform md:scale-105 z-10 shadow-2xl shadow-blue-500/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">
                The Force Multiplier
              </div>
              <h4 className="text-blue-400 font-bold uppercase tracking-tighter text-sm mb-2">The Hybrid</h4>
              <p className="text-2xl font-black text-white mb-6">Haryn Murillo</p>
              <ul className="space-y-5 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-green-500 font-bold">
                  <img src="/images/star.webp" className="w-4 h-4" alt="star" /> Pixel-Perfect Design
                </li>
                <li className="flex items-center gap-3 text-green-500 font-bold">
                  <img src="/images/star.webp" className="w-4 h-4" alt="star" /> Production-Ready Code
                </li>
                <li className="flex items-center gap-3 text-green-500 font-bold">
                  <img src="/images/star.webp" className="w-4 h-4" alt="star" /> AI Workflow Automation
                </li>
                <li className="flex items-center gap-3 text-green-500 font-bold">
                  <img src="/images/star.webp" className="w-4 h-4" alt="star" /> Brand Identity Systems
                </li>
                <li className="flex items-center gap-3 text-green-500 font-bold">
                  <img src="/images/star.webp" className="w-4 h-4" alt="star" /> Strategic SEO & Marketing
                </li>
                <li className="flex items-center gap-3 text-green-500 font-bold">
                  <img src="/images/star.webp" className="w-4 h-4" alt="star" /> Hispanic Market Fluency
                </li>
              </ul>
              <div className="pt-6 border-t border-blue-500/20 mt-auto">
                <p className="text-sm text-blue-400 font-bold italic">"Design-Thinking + Engineering Logic + AI Velocity."</p>
              </div>
            </div>

            {/* Standard Designer */}
            <div className="card-border rounded-3xl p-8 bg-black-100/20 flex flex-col opacity-60 hover:opacity-100 transition-opacity">
              <h4 className="text-white-50 font-bold uppercase tracking-tighter text-sm mb-2">The Creative</h4>
              <p className="text-xl font-bold text-white mb-6">Standard Designer</p>
              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-green-500 text-sm font-semibold">
                  <span>✓</span> Design Execution
                </li>
                <li className="flex items-center gap-3 text-red-500 text-sm">
                  <span>✗</span> Frontend Code
                </li>
                <li className="flex items-center gap-3 text-red-500 text-sm">
                  <span>✗</span> AI Automation
                </li>
                <li className="flex items-center gap-3 text-green-500 text-sm font-semibold">
                  <span>✓</span> Brand Identity
                </li>
                <li className="flex items-center gap-3 text-red-500 text-sm">
                  <span>✗</span> SEO Architecture
                </li>
                <li className="flex items-center gap-3 text-white/40 text-sm italic">
                  <span>~</span> Hispanic Market Strategy
                </li>
              </ul>
              <div className="pt-6 border-t border-white/5 mt-auto">
                <p className="text-xs text-white/30 italic">"Focuses on aesthetic form over functional scale."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
