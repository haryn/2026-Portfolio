import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { expCards, experienceImages } from "../constants";
import TitleHeader from "../components/TitleHeader";
import GlowCard from "../components/GlowCard";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  useGSAP(() => {
    // Animate Experience Cards (Left side mainly)
    gsap.utils.toArray(".timeline-card").forEach((card) => {
      gsap.from(card, {
        xPercent: -100,
        opacity: 0,
        transformOrigin: "left left",
        duration: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
        },
      });
    });

    // Animate New Images Slide In Left
    gsap.utils.toArray(".slide-in-left").forEach((img) => {
      gsap.from(img, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: img,
          start: "top 80%",
        },
      });
    });

    // Animate New Images Slide In Right
    gsap.utils.toArray(".slide-in-right").forEach((img) => {
      gsap.from(img, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: img,
          start: "top 80%",
        },
      });
    });

    // Timeline Growth Animation
    gsap.utils.toArray(".timeline").forEach((line) => {
        gsap.to(line, {
        transformOrigin: "bottom bottom",
        ease: "power1.inOut",
        scrollTrigger: {
            trigger: line, // Trigger each line segment individually
            start: "top center",
            end: "bottom center",
            scrub: true, // Smooth scrubbing
            onUpdate: (self) => {
             // Adjust logic if needed, but simple scrub might be better for continuous feel
             // keeping original logic approximate for now but per-element
             gsap.to(line, { scaleY: 1 - self.progress }); 
            },
        },
        });
    });


    // Text Animation
    gsap.utils.toArray(".expText").forEach((text) => {
      gsap.from(text, {
        opacity: 0,
        xPercent: 0, // Kept from original, essentially just fade in?
        duration: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: text,
          start: "top 60%",
        },
      });
    });
  }, []);

  return (
    <section
      id="experience"
      className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
    >
      <div className="w-full h-full md:px-20 px-5">
        <TitleHeader
          title="Professional Work Experience"
          sub="💼 My Career Overview"
        />
        <div className="mt-32 relative">
          <div className="relative z-50 xl:space-y-32 space-y-10">
            
            {/* ROW 1: Consulting (Left) & Design (Right) */}
            <div className="exp-card-wrapper">
                <div className="xl:w-2/6 flex justify-center items-center">
                    <GlowCard showContent={false} className="slide-in-left w-4/5 md:w-5/4">
                        <img src={experienceImages[0]} alt="Strategic Consulting and Start-up Advisory" className="w-full h-full object-contain" />
                    </GlowCard>
                </div>
                <div className="xl:w-4/6">
                  <div className="flex items-start h-full">
                    <div className="timeline-wrapper">
                      <div className="timeline" />
                      <div className="gradient-line w-1 h-full" />
                    </div>
                    <div className="flex items-center justify-start xl:pl-20 md:pl-10 pl-5 w-full">
                        <GlowCard showContent={false} className="slide-in-right w-2/3 md:w-1/2">
                            <img src={experienceImages[1]} alt="High-end Graphic and UX Design" className="w-full h-full object-contain" />
                        </GlowCard>
                    </div>
                  </div>
                </div>
            </div>

            {/* ROW 2: Experience Card 1 */}
            <div className="exp-card-wrapper timeline-card">
                <div className="xl:w-2/6">
                  <GlowCard card={expCards[0]}>
                    <div>
                      <img src={expCards[0].imgPath} alt={`Experience at ${expCards[0].title}`} />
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
                          Responsibilities
                        </p>
                        <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
                          {expCards[0].responsibilities.map(
                            (responsibility, index) => (
                              <li key={index} className="text-lg">
                                {responsibility}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
            </div>

            {/* ROW 3: Programming (Left) & Drone (Right) */}
            <div className="exp-card-wrapper">
                <div className="xl:w-2/6 flex justify-center items-center">
                    <GlowCard showContent={false} className="slide-in-left w-5/4 md:w-5/4">
                        <img src={experienceImages[2]} alt="Full-Stack Development and Software Engineering" className="w-full h-full object-contain" />
                    </GlowCard>
                </div>
                <div className="xl:w-4/6">
                  <div className="flex items-start h-full">
                    <div className="timeline-wrapper">
                      <div className="timeline" />
                      <div className="gradient-line w-1 h-full" />
                    </div>
                    <div className="flex items-center justify-start xl:pl-20 md:pl-10 pl-5 w-full">
                        <GlowCard showContent={false} className="slide-in-right w-2/3 md:w-1/2">
                            <img src={experienceImages[3]} alt="Drone Cinematography and Visual Media" className="w-full h-full object-contain" />
                        </GlowCard>
                    </div>
                  </div>
                </div>
            </div>

            {/* ROW 4: Experience Card 2 */}
            <div className="exp-card-wrapper timeline-card">
                <div className="xl:w-2/6">
                  <GlowCard card={expCards[1]}>
                    <div>
                      <img src={expCards[1].imgPath} alt={`Experience as ${expCards[1].title}`} />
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
                        <img src={expCards[1].logoPath} alt={`${expCards[1].title} Logo`} />
                      </div>
                      <div>
                        <h1 className="font-semibold text-3xl">{expCards[1].title}</h1>
                        <p className="my-5 text-white-50">
                          🗓️&nbsp;{expCards[1].date}
                        </p>
                        <p className="text-[#839CB5] italic">
                          Responsibilities
                        </p>
                        <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
                          {expCards[1].responsibilities.map(
                            (responsibility, index) => (
                              <li key={index} className="text-lg">
                                {responsibility}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
            </div>

             {/* ROW 5: Spanish (Left) & Interpreter Card (Right) */}
             <div className="exp-card-wrapper timeline-card">
                <div className="xl:w-2/6 flex justify-center items-center">
                    <GlowCard showContent={false} className="slide-in-left w-5/4 md:w-5/4">
                        <img src={experienceImages[4]} alt="Certified Spanish/English Interpretation" className="w-full h-full object-contain" />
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
                        <img src={expCards[2].logoPath} alt={`${expCards[2].title} Logo`} />
                      </div>
                      <div>
                        <h1 className="font-semibold text-3xl">{expCards[2].title}</h1>
                        <p className="my-5 text-white-50">
                          🗓️&nbsp;{expCards[2].date}
                        </p>
                        <p className="text-[#839CB5] italic">
                          Responsibilities
                        </p>
                        <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
                          {expCards[2].responsibilities.map(
                            (responsibility, index) => (
                              <li key={index} className="text-lg">
                                {responsibility}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
             </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
