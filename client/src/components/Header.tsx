import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Menu } from 'lucide-react';
import { useLocation } from 'wouter';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const scrollToSection = (sectionId: string) => {
    closeMobileMenu();
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-lg border-b border-opacity-10 border-primary transition-all duration-200 ${isScrolled ? 'bg-background/70' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/">
          <div className="text-primary font-orbitron text-xl md:text-2xl font-bold tracking-wider flex items-center cursor-pointer">
            <span className="animate-pulse">ISAAC</span>
            <span className="text-white ml-2">YAKUBU</span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <button 
            onClick={() => scrollToSection('home')} 
            className={`font-orbitron text-sm uppercase tracking-wider hover:text-primary transition-colors ${location === '/' && !isScrolled ? 'text-primary' : 'text-white'}`}
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('about')} 
            className="font-orbitron text-sm uppercase tracking-wider hover:text-primary transition-colors"
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('skills')} 
            className="font-orbitron text-sm uppercase tracking-wider hover:text-primary transition-colors"
          >
            Skills
          </button>
          <button 
            onClick={() => scrollToSection('projects')} 
            className="font-orbitron text-sm uppercase tracking-wider hover:text-primary transition-colors"
          >
            Projects
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="font-orbitron text-sm uppercase tracking-wider hover:text-primary transition-colors"
          >
            Contact
          </button>
          <Link href="/admin" className="font-orbitron text-sm uppercase tracking-wider hover:text-primary transition-colors">
            Admin
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white focus:outline-none" 
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-4 py-3 space-y-2 bg-card">
            <button 
              onClick={() => scrollToSection('home')} 
              className="block w-full text-left font-orbitron text-sm uppercase tracking-wider py-2"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="block w-full text-left font-orbitron text-sm uppercase tracking-wider py-2"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('skills')} 
              className="block w-full text-left font-orbitron text-sm uppercase tracking-wider py-2"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              className="block w-full text-left font-orbitron text-sm uppercase tracking-wider py-2"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="block w-full text-left font-orbitron text-sm uppercase tracking-wider py-2"
            >
              Contact
            </button>
            <Link href="/admin" className="block w-full text-left font-orbitron text-sm uppercase tracking-wider py-2">
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
