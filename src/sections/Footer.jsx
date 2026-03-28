import { useState } from "react";
import { socialImgs } from "../constants";
import { legalContent } from "../constants/legal";
import LegalModal from "../components/LegalModal";

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: "", content: "" });

  const openModal = (type) => {
    setModalContent(legalContent[type]);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <footer className="footer relative">
      <LegalModal
        isOpen={isOpen}
        title={modalContent.title}
        content={modalContent.content}
        onClose={closeModal}
      />

      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <div className="flex flex-col gap-1 mb-4 md:mb-0">
            <a href="tel:+12149973944" className="text-white-50 text-sm hover:text-white transition-colors flex items-center gap-2">
              <span className="text-xs">📞</span> +1 (214) 997-3944
            </a>
            <a href="mailto:haryn@yahoo.com" className="text-white-50 text-sm hover:text-white transition-colors flex items-center gap-2">
              <span className="text-xs">✉️</span> haryn@yahoo.com
            </a>
            <a 
              href="https://resume.haryn.us" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2 px-4 rounded-full transition-colors w-fit"
            >
              📄 View Resume
            </a>
          </div>
          <div className="text-white-50 text-sm flex gap-2 mt-2">
            <button 
              onClick={() => openModal("terms")} 
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Terms & Conditions
            </button>
            <span>|</span>
            <button 
              onClick={() => openModal("privacy")} 
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <span>|</span>
            <button 
              onClick={() => openModal("accessibility")} 
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Accessibility Statement
            </button>
          </div>
        </div>

        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <a 
              key={index} 
              href={socialImg.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="icon group"
              aria-label={`Visit ${socialImg.name}`}
            >
              <img 
                src={socialImg.imgPath} 
                alt={socialImg.name} 
                className="group-hover:opacity-80 transition-opacity w-full h-full object-contain" 
              />
            </a>
          ))}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end text-white-50">
            © {new Date().getFullYear()} <img src="/images/logos/haryn_logo.webp" alt="HARYN.US Logo" style={{ height: '30px', display: 'inline-block', verticalAlign: 'middle', margin: '0 4px' }} /> — All Rights Reserved.
            <br />
            <span className="text-xs opacity-70">Engineered with React • Three.js • AI Automation</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
