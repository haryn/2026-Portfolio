import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  
  const projects = [
    {
      title: "Elliott AC: Enterprise Re-Brand & SEO Strategy",
      image: "/images/elliot_ac.webp",
      bgColor: "bg-blue-900/20",
      content: {
        challenge: "Local HVAC company needed a full identity overhaul with digital lead generation.",
        solution: "Complete brand identity system fused with high-performance SEO architecture.",
        result: "Lead volume exceeded capacity; owner sold business at 3× valuation.",
      },
      isMain: true
    },
    {
      title: "AI Trading Journal & Coaching System",
      image: "/images/mind_edge.webp",
      bgColor: "bg-[#FFEFDB]/10",
      content: {
        challenge: "Traders suffer from recurring psychological pitfalls and inconsistent journaling.",
        solution: "Full-stack web application with journaling, analytics, and RAG-based AI coach.",
        accelerator: "AI coach layer identifies behavioral patterns and flags psychological biases.",
      }
    },
    {
      title: "NTXautowerks: Rapid Rebrand & SEO Recovery",
      image: "/images/ntxautowerks.webp",
      bgColor: "bg-[#FFE7EB]/10",
      content: {
        challenge: "15-year client rebranded and moved, losing first-page Google ranking.",
        solution: "Full visual rebrand aligned to new identity and updated tech stack.",
        accelerator: "Custom AI workflow rebuilt the site and SEO in under 3 days.",
      }
    },
    {
      title: "Automated Ebook-to-Audiobook Pipeline",
      image: "/images/programing.webp",
      bgColor: "bg-green-900/10",
      content: {
        challenge: "Manual audiobook production is time-intensive and cost-prohibitive.",
        solution: "Multi-step content transformation pipeline with quality checkpoints.",
        accelerator: "End-to-end AI automation: text parsing, voice synthesis, and packaging.",
      }
    },
    {
      title: "AI-Driven Binaural Audio Series",
      image: "/images/drone.webp",
      bgColor: "bg-purple-900/10",
      content: {
        challenge: "Producing high-quality layered binaural audio for auto-suggestion at scale.",
        solution: "Framework combining scripting, frequency layering, and export automation.",
        accelerator: "AI pipeline automated full cycle: scripting, voice generation, and mixing.",
      }
    }
  ];

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    const projectCards = gsap.utils.toArray(".project-card");
    projectCards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <section id="work" ref={sectionRef} className="py-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">
          Featured <span className="text-blue-500">Case Studies</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Main Project (Wide) */}
          <div className="lg:col-span-2 project-card">
            <div className={`rounded-3xl overflow-hidden border border-white/10 ${projects[0].bgColor} backdrop-blur-sm`}>
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2 overflow-hidden">
                  <img 
                    src={projects[0].image} 
                    alt={projects[0].title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                    {projects[0].title}
                  </h3>
                  <div className="space-y-4 text-white/70 text-lg">
                    <p><span className="font-bold text-white block">THE CHALLENGE:</span> {projects[0].content.challenge}</p>
                    <p><span className="font-bold text-white block">THE HYBRID SOLUTION:</span> {projects[0].content.solution}</p>
                    <p><span className="font-bold text-white block">STRATEGIC RESULT:</span> {projects[0].content.result}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Projects Grid */}
          {projects.slice(1).map((project, index) => (
            <div key={index} className="project-card h-full">
              <div className={`rounded-3xl p-8 border border-white/10 ${project.bgColor} backdrop-blur-sm h-full flex flex-col`}>
                <div className="rounded-2xl overflow-hidden mb-6 h-48 md:h-64">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {project.title}
                </h3>
                <div className="space-y-3 text-white/60 text-sm mt-auto">
                  <p><span className="font-bold text-white block">CHALLENGE:</span> {project.content.challenge}</p>
                  <p><span className="font-bold text-white block">SOLUTION:</span> {project.content.solution}</p>
                  <p><span className="font-bold text-white block text-blue-400">AI ACCELERATOR:</span> {project.content.accelerator}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
