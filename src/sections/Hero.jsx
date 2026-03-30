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
        <img src="/images/bg.webp" alt="" className="w-full h-full object-cover opacity-30" />
      </div>

      <div className="w-full h-full flex flex-col justify-center pt-32 pb-20 px-5 md:px-10 lg:px-20 relative z-10">
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center w-full lg:w-1/2 z-10">
          <div className="flex flex-col gap-7">
            <div className="hero-text pt-10">
              <h1>
                Digital Mastery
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

            <div className="flex flex-col gap-2 relative z-10 pt-5 pb-2">
              <h2 className="text-white-50 text-2xl font-bold font-generalsans">Designing AI-Enhanced Experiences</h2>
              <h3 className="text-white text-2xl font-bold font-generalsans">Graphic Designer | Frontend Developer | AI Workflow Architect</h3>
              <p className="text-white-50 italic md:text-xl pointer-events-none max-w-2xl">
              Leveraging 28 years of digital evolution to act as a Force Multiplier for your team. I combine the eye of a designer with the logic of an engineer, using AI to build production-ready systems at scale.
              </p>
            </div>

            <Button
              text="Explore Projects"
              className="md:w-80 md:h-16 w-60 h-12 my-8"
              id="counter"
            />

            {/* Mobile Video Visual */}
            <div className="lg:hidden w-full aspect-video rounded-xl overflow-hidden mb-10 border border-white/10 shadow-2xl bg-black/20">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/Zz9xRr2AA00?autoplay=1&mute=1&loop=1&playlist=Zz9xRr2AA00&controls=0&showinfo=0&rel=0&modestbranding=1"
                title="Haryn Murillo Portfolio"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="opacity-80"
              />
            </div>
          </div>
        </header>

        {/* RIGHT: Background Visual (Desktop) */}
        <div className="absolute right-15 top-15 z-0 h-full w-full lg:w-1/3 hidden lg:flex items-center justify-end pointer-events-none pt-20">
          <div className="w-full aspect-video lg:aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/20 backdrop-blur-sm">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/Zz9xRr2AA00?autoplay=1&mute=1&loop=1&playlist=Zz9xRr2AA00&controls=0&showinfo=0&rel=0&modestbranding=1"
              title="Haryn Murillo Portfolio"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="scale-150 pointer-events-none"
            />
          </div>
        </div>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
