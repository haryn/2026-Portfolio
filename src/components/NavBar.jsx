import { useState, useEffect } from "react";

import { navLinks } from "../constants";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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
    { name: "Force Multiplier", link: "#competitive-positioning" },
  ];

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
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

        <div className="hidden lg:flex flex-col gap-0 items-end text-sm text-white/50 font-mono tracking-tight mr-4">
          <a href="tel:+12149973944" className="hover:text-blue-400 transition-colors">+1 (214) 997-3944</a>
        </div>

        <div className="flex gap-4">
          <a href="/resume/resume.html" target="_blank" rel="noopener noreferrer" className="contact-btn group">
            <div className="inner">
              <span>Resume</span>
            </div>
          </a>

          <a href="#contact" className="contact-btn group">
            <div className="inner">
              <span>Contact</span>
            </div>
          </a>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
