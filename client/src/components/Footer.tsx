import { FaGithub, FaTwitter, FaLinkedin, FaBriefcase } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-background border-t border-primary/10 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <a href="#home" className="text-primary font-orbitron text-xl font-bold tracking-wider flex items-center">
              <span>ISAAC</span>
              <span className="text-white ml-2">YAKUBU</span>
            </a>
            <p className="text-gray-500 text-sm mt-2">
              Front-End Engineer & Web Developer
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="https://github.com/TIG3R187" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-primary transition-colors text-lg"
              aria-label="GitHub Profile"
            >
              <FaGithub />
            </a>
            <a 
              href="https://x.com/TIG3R187" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-primary transition-colors text-lg"
              aria-label="X Profile"
            >
              <FaTwitter />
            </a>
            <a 
              href="https://www.linkedin.com/in/isaac-yakubu-511292341/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-primary transition-colors text-lg"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin />
            </a>
            <a 
              href="https://profile.indeed.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-primary transition-colors text-lg"
              aria-label="Indeed Profile"
            >
              <FaBriefcase />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Isaac Yakubu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
