import { motion } from 'framer-motion';
import RobotAnimation from '@/components/RobotAnimation';
import SocialLinks from '@/components/SocialLinks';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative clip-path-hero min-h-screen flex items-center justify-center pb-24 overflow-hidden"
    >
      {/* Animated motion background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-background z-10 opacity-80"></div>
        <img 
          src="https://images.unsplash.com/photo-1534996858221-380b92700493?auto=format&fit=crop&q=80" 
          alt="Space background" 
          className="absolute w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 pt-20 relative z-20">
        <motion.div 
          className="flex flex-col-reverse md:flex-row items-center justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="md:w-1/2 text-center md:text-left"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-orbitron font-bold mb-4 tracking-tight">
              <span className="text-white">Hello, I'm </span>
              <motion.span 
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"
                animate={{ 
                  backgroundPosition: ['0% center', '100% center', '0% center'],
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                style={{ backgroundSize: '200% auto' }}
              >
                Isaac Yakubu
              </motion.span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-orbitron">
              Front-End Engineer & Web Developer
            </p>
            <motion.p 
              className="text-gray-400 max-w-xl mb-8 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Passionate about creating engaging, user-friendly interfaces and transforming innovative ideas into 
              functional digital experiences. Specialized in modern web technologies.
            </motion.p>
            <motion.div 
              className="flex flex-wrap gap-4 justify-center md:justify-start"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <button 
                onClick={() => scrollToSection('contact')} 
                className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-full font-orbitron text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-primary/20 transition-all"
              >
                Get in Touch
              </button>
              <button 
                onClick={() => scrollToSection('projects')} 
                className="px-8 py-3 border border-primary text-primary rounded-full font-orbitron text-sm uppercase tracking-wider hover:bg-primary/10 transition-all"
              >
                View Projects
              </button>
            </motion.div>
            
            <motion.div 
              className="mt-10"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <SocialLinks className="justify-center md:justify-start" />
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="md:w-1/2 flex justify-center mb-12 md:mb-0"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <RobotAnimation />
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.5,
          delay: 1.2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        <span className="font-orbitron text-xs uppercase tracking-widest text-gray-400 mb-2">Scroll Down</span>
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center p-1">
          <motion.div 
            className="w-1.5 h-1.5 bg-primary rounded-full mt-1"
            animate={{ y: [0, 10, 0] }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop"
            }}
          >
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
