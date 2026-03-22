import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p className="text-white-50 text-sm">Terms & Conditions | Privacy Policy | Accessibility Statement</p>
        </div>
        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <div key={index} className="icon group">
              <img src={socialImg.imgPath} alt={socialImg.name} className="group-hover:opacity-80 transition-opacity" />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end text-white-50">
            © {new Date().getFullYear()} HARYN.US — All Rights Reserved.
            <br />
            <span className="text-xs">Engineered with React • Three.js • AI Automation</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
