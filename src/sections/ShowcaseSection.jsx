import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);
  
  const handleToggle = (index) => {
    setActiveProject(prev => prev === index ? null : index);
  };
  
  const projects = [
    {
      title: "Elliott AC: Enterprise Re-Brand & SEO Strategy",
      image: "/images/elliot_ac.webp",
      bgColor: "bg-blue-900/20",
      url: "https://github.com/haryn/elliott-ac",
      github: "https://github.com/haryn/elliott-ac",
      content: {
        challenge: "Local HVAC company needed a full identity overhaul with digital lead generation.",
        solution: "Complete brand identity system fused with high-performance SEO architecture.",
        result: "Lead volume exceeded capacity; owner sold business at 3× valuation.",
      },
      aiTransparency: {
        workflow: "Enterprise SEO Architecture",
        tools: ["Google Ad-words", "SEO optimized HTML5/CSS/JSON", "Marketing Consulting"]
      }
    },
    {
      title: "AI Trading Journal & Coaching Platform",
      image: "/images/ai-trading-coach.webp",
      bgColor: "bg-[#FFEFDB]/10",
      url: "https://github.com/haryn/ai_trading_journal",
      github: "https://github.com/haryn/ai_trading_journal",
      content: {
        challenge: "Traders suffer from recurring psychological pitfalls and inconsistent journaling.",
        solution: "Full-stack web application with journaling, analytics, and RAG-based AI coach.",
        accelerator: "AI coaching layer that analyzes behavior to reveal cognitive and core psychological gaps.",
      },
      aiTransparency: {
        workflow: "NL AI Chat bot with a trading journal interface and a RAG System implementation",
        tools: ["Google AI Studio", "Gemini 2.5", "Genkit"]
      }
    },
    {
      title: "NTXautowerks: Rapid Rebrand & SEO Recovery",
      image: "/images/ntxautowerks.webp",
      bgColor: "bg-[#FFE7EB]/10",
      url: "https://ntxautowerks.com/",
      github: "https://github.com/haryn/north-texas-autowerks/",
      content: {
        challenge: "15-year client rebranded and moved, losing first-page Google ranking.",
        solution: "Full visual rebrand aligned to new identity and updated tech stack.",
        accelerator: "A custom AI-driven workflow rebuilt the site and enhanced SEO in a few days, resulting in a #1 organic Google ranking with zero ad spend."
      },
      aiTransparency: {
        workflow: "Automated Pipeline",
        tools: ["Multi-Model CLI Automation", "React", "Next.js", "Tailwind CSS", "Firebase Deployment = 3.13MB"]
      }
    },
    {
      title: "Automated Ebook-to-Audiobook Pipeline",
      image: "/images/ebook-audiobook.webp",
      bgColor: "bg-green-900/10",
      url: "https://github.com/haryn/audiobook-pipeline/.",
      github: "https://github.com/haryn/audiobook-pipeline/.",
      content: {
        challenge: "Manual audiobook production is time-intensive and cost-prohibitive.",
        solution: "Multi-step content transformation pipeline with quality checkpoints.",
        accelerator: "End-to-end AI automation: text parsing with prosody, multilingual voice synthesis, and packaging.",
      },
      aiTransparency: {
        workflow: "Production Pipeline",
        tools: ["Python", "EdgeTTS Models", "FFmpeg", "CLI-pipeline"]
      }
    },
    {
      title: "AI-Produced Binaural Audio Series",
      image: "/images/binaural-programming.webp",
      bgColor: "bg-purple-900/10",
      url: "https://github.com/haryn/mind_mastery_audio/.",
      github: "https://github.com/haryn/mind_mastery_audio/.",
      content: {
        challenge: "Producing high-quality layered binaural audio for auto-suggestion at scale.",
        solution: "Framework combining scripting, frequency layering, and export automation.",
        accelerator: "AI pipeline automated full cycle: research,scripting, gendered/multilingual voice synthesis, and binaural mixing.",
      },
      aiTransparency: {
        workflow: "AI Frontier Research, Automated: Mixing/Mastering & Synthesis",
        tools: ["Gendered/Multilingual Local TTS and Gemini 2.5 TTS Synthesis", "Binaural Synthesis", "Audio Automation"]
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
          <div 
            className="lg:col-span-2 project-card group relative"
            onClick={() => handleToggle(0)}
          >
            <div className={`rounded-3xl overflow-hidden border border-white/10 ${projects[0].bgColor} backdrop-blur-sm`}>
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2 overflow-hidden relative">
                  <img 
                    src={projects[0].image} 
                    alt={projects[0].title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* AI Transparency Overlay */}
                  <div className={`absolute inset-0 bg-black/80 flex flex-col justify-center items-center transition-opacity duration-300 p-6 text-center ${activeProject === 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    <span className="text-blue-400 font-bold mb-2 uppercase tracking-widest text-sm">System Transparency</span>
                    <h4 className="text-white font-bold text-xl mb-4">{projects[0].aiTransparency.workflow}</h4>
                    <div className="flex flex-wrap justify-center gap-2">
                      {projects[0].aiTransparency.tools.map((tool, i) => (
                        <span key={i} className="bg-white/10 text-white/80 px-3 py-1 rounded-full text-xs">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                    {projects[0].title}
                  </h3>
                  <div className="space-y-4 text-white/70 text-lg mb-8">
                    <p><span className="font-bold text-white block">THE CHALLENGE:</span> {projects[0].content.challenge}</p>
                    <p><span className="font-bold text-white block">THE HYBRID SOLUTION:</span> {projects[0].content.solution}</p>
                    <p><span className="font-bold text-white block">STRATEGIC RESULT:</span> {projects[0].content.result}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <a 
                      href={projects[0].url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors self-start"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Project <img src="/images/arrow-right.svg" alt="arrow" className="w-4 h-4" />
                    </a>
                    <a 
                      href={projects[0].github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
                      title="View Code"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img src="/images/github.svg" alt="github" className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Projects Grid */}
          {projects.slice(1).map((project, index) => {
            const projectIndex = index + 1;
            return (
              <div 
                key={projectIndex} 
                className="project-card h-full group"
                onClick={() => handleToggle(projectIndex)}
              >
                <div className={`rounded-3xl p-8 border border-white/10 ${project.bgColor} backdrop-blur-sm h-full flex flex-col relative overflow-hidden`}>
                  <div className="rounded-2xl overflow-hidden mb-6 h-48 md:h-64 relative">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* AI Transparency Overlay */}
                    <div className={`absolute inset-0 bg-black/80 flex flex-col justify-center items-center transition-opacity duration-300 p-4 text-center ${activeProject === projectIndex ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className="text-blue-400 font-bold mb-1 uppercase tracking-widest text-xs">System Transparency</span>
                      <h4 className="text-white font-bold text-lg mb-3">{project.aiTransparency.workflow}</h4>
                      <div className="flex flex-wrap justify-center gap-2">
                        {project.aiTransparency.tools.map((tool, i) => (
                          <span key={i} className="bg-white/10 text-white/80 px-2 py-1 rounded-full text-[10px]">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <div className="space-y-3 text-white/60 text-sm mb-6">
                    <p><span className="font-bold text-white block uppercase text-[10px] tracking-wider mb-1">Challenge</span> {project.content.challenge}</p>
                    <p><span className="font-bold text-white block uppercase text-[10px] tracking-wider mb-1">Solution</span> {project.content.solution}</p>
                    <p><span className="font-bold text-blue-400 block uppercase text-[10px] tracking-wider mb-1">AI Accelerator</span> {project.content.accelerator}</p>
                    {project.content.promotion && (
                      <p className="bg-blue-500/20 text-blue-300 p-2 rounded-lg border border-blue-500/30 font-bold text-xs mt-4 animate-pulse">
                        {project.content.promotion}
                      </p>
                    )}
                  </div>
                  <div className="mt-auto pt-6 border-t border-white/5 flex flex-wrap items-center gap-3">
                     <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition-colors text-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Project <img src="/images/arrow-right.svg" alt="arrow" className="w-3 h-3" />
                    </a>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors"
                      title="View Code"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img src="/images/github.svg" alt="github" className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
