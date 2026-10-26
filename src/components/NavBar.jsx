import { useState, useEffect } from "react";
import { navLinks } from "../constants";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const experienceLinks = [
    { name: "Skills", link: "#skills" },
    { name: "Clients", link: "#logo-showcase" },
    { name: "Industries", link: "#abilities" },
    { name: "Multiplier", link: "#competitive-positioning" },
  ];

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        <div className="xl:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>

        <a href="#hero" className="logo"><img src="/images/logos/haryn_logo.webp" alt="HARYN.US Logo" style={{ height: '70px' }} /></a>

        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }) => (
              name === "EXPERIENCE" ? (
                <li 
                  key={name} 
                  className="group relative"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <a href={link}>
                    <span>{name}</span>
                    <span className="underline" />
                  </a>
                  {isDropdownOpen && (
                    <ul className="absolute top-full left-0 bg-black-100/80 backdrop-blur-sm rounded-md shadow-lg py-2">
                      {experienceLinks.map(({ link, name }) => (
                        <li key={name} className="group">
                          <a href={link} className="px-4 py-2 block text-white hover:text-blue-400">
                            {name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={name} className="group">
                  <a href={link}>
                    <span>{name}</span>
                    <span className="underline" />
                  </a>
                </li>
              )
            ))}
          </ul>
        </nav>

        <div className="hidden xl:flex flex-col gap-0 items-end text-sm text-white/50 font-mono tracking-tight mr-4">
          <a href="tel:+12149973944" className="hover:text-blue-400 transition-colors">+1 (214) 997-3944</a>
        </div>

        <div className="flex gap-4">
          <div className="neon-gradient-text flex items-center gap-1 text-[16px]">
            <a href="/resume/index.html" target="_blank" rel="noopener noreferrer">
              <span className="hidden sm:inline">Resume</span>
              <span className="inline sm:hidden text-lg">📃</span>
            </a>
            <span className="select-none mx-1">|</span>
            <a href="#contact">
              <span className="hidden sm:inline">Contact</span>
              <span className="inline sm:hidden text-lg">📬</span>
            </a>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-0 left-0 w-full h-screen bg-black-100/90 backdrop-blur-sm z-50">
          <div className="flex justify-end p-4">
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <nav className="flex flex-col items-center justify-center h-full">
            <ul>
              {navLinks.map(({ link, name }) => (
                <li key={name} className="group py-4">
                  <a href={link} onClick={() => setIsMobileMenuOpen(false)}>
                    <span>{name}</span>
                  </a>
                </li>
              ))}
              {experienceLinks.map(({ link, name }) => (
                <li key={name} className="group py-4">
                  <a href={link} onClick={() => setIsMobileMenuOpen(false)}>
                    <span>{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}

export default NavBar;
