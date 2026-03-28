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
        <div className="mt-20 overflow-x-auto card-border rounded-2xl bg-black-100/30 backdrop-blur-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="p-6 text-blue-400 font-bold uppercase tracking-wider text-xs md:text-sm">Capability</th>
                <th className="p-6 text-white/50 font-bold uppercase tracking-wider text-xs md:text-sm text-center">Standard Dev</th>
                <th className="p-6 text-white/50 font-bold uppercase tracking-wider text-xs md:text-sm text-center">Standard Designer</th>
                <th className="p-6 text-blue-500 font-bold uppercase tracking-wider text-xs md:text-sm text-center bg-blue-500/5">Haryn (Hybrid)</th>
              </tr>
            </thead>
            <tbody className="text-white/80">
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors text-sm md:text-base">
                <td className="p-6 font-semibold">Pixel-perfect design execution</td>
                <td className="p-6 text-center text-red-500/50">✗</td>
                <td className="p-6 text-center text-green-500">✓</td>
                <td className="p-6 text-center text-green-500 bg-blue-500/5 font-bold">✓</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors text-sm md:text-base">
                <td className="p-6 font-semibold">Production-ready frontend code</td>
                <td className="p-6 text-center text-green-500">✓</td>
                <td className="p-6 text-center text-red-500/50">✗</td>
                <td className="p-6 text-center text-green-500 bg-blue-500/5 font-bold">✓</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors text-sm md:text-base">
                <td className="p-6 font-semibold">AI workflow automation</td>
                <td className="p-6 text-center text-red-500/50">✗</td>
                <td className="p-6 text-center text-red-500/50">✗</td>
                <td className="p-6 text-center text-green-500 bg-blue-500/5 font-bold">✓</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors text-sm md:text-base">
                <td className="p-6 font-semibold">Brand identity systems</td>
                <td className="p-6 text-center text-red-500/50">✗</td>
                <td className="p-6 text-center text-green-500">✓</td>
                <td className="p-6 text-center text-green-500 bg-blue-500/5 font-bold">✓</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors text-sm md:text-base">
                <td className="p-6 font-semibold">SEO architecture</td>
                <td className="p-6 text-center text-white/30">~</td>
                <td className="p-6 text-center text-red-500/50">✗</td>
                <td className="p-6 text-center text-green-500 bg-blue-500/5 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors text-sm md:text-base">
                <td className="p-6 font-semibold">AI-augmented development velocity</td>
                <td className="p-6 text-center text-red-500/50">✗</td>
                <td className="p-6 text-center text-red-500/50">✗</td>
                <td className="p-6 text-center text-green-500 bg-blue-500/5 font-bold">✓</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
