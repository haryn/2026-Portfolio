import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { words } from "../constants";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden min-h-screen w-full">
      <div className="absolute top-0 left-0 z-0 w-full h-full pointer-events-none">
        <img src="/images/bg.png" alt="" className="w-full h-full object-cover opacity-30" />
      </div>

      <div className="w-full h-full flex flex-col justify-center pt-32 pb-20 px-5 md:px-10 lg:px-20 relative z-10">
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center w-full lg:w-1/2 z-10">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>
                Converging Digital Mastery
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span
                        key={index}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
            </div>

            <div className="flex flex-col gap-2 relative z-10">
              <h1 className="text-white-50 text-2xl font-bold font-generalsans">Into AI-Powered Automated Systems</h1>
              <h3 className="text-white text-2xl font-bold font-generalsans">HARYN.US | Frontend/Backend Developer, Graphic/UX Designer,</h3><h3 className="text-white text-2xl font-bold font-generalsans"> Marketing Consultant, A.I. Multimedia Automation Architect</h3>
              <p className="text-white-50 italic md:text-xl pointer-events-none max-w-2xl">
              Leveraging a 28-year foundation of multimedia design and internet startup consulting to backend and frontend development and AI driven automations.
              </p>
            </div>

            <Button
              text="The Complete Package"
              className="md:w-80 md:h-16 w-60 h-12"
              id="counter"
            />
          </div>
        </header>

        {/* RIGHT: Background Visual */}
        <div className="absolute right-15 top-15 z-0 h-full w-full lg:w-1/3 flex items-center justify-end pointer-events-none pt-20">
          <video
            src="/images/hero_video.webm"
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-contain object-right-top drop-shadow-2xl opacity-80 lg:opacity-100"
          />
        </div>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
