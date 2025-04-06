import { motion } from 'framer-motion';

type RobotAnimationProps = {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

const RobotAnimation = ({ className = '', size = 'md' }: RobotAnimationProps) => {
  const sizeClasses = {
    sm: 'w-40 h-40',
    md: 'w-64 h-64 md:w-80 md:h-80',
    lg: 'w-96 h-96'
  };

  return (
    <motion.div 
      className={`relative ${sizeClasses[size]} ${className}`}
      animate={{ 
        x: [0, 20, -20, 0],
        rotate: [0, 5, -5, 0]
      }}
      transition={{ 
        repeat: Infinity, 
        repeatType: 'loop', 
        duration: 8,
        ease: 'easeInOut'
      }}
    >
      {/* Robot image with glowing effect */}
      <motion.div
        className="w-full h-full rounded-full bg-gradient-to-b from-primary/10 to-secondary/10 p-2 shadow-[0_0_10px_rgba(77,238,234,0.5)]"
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Robot head */}
          <rect x="65" y="30" width="70" height="70" rx="10" fill="#2A2F4F" stroke="#4DEEEA" strokeWidth="2" />
          
          {/* Robot eyes */}
          <circle cx="85" cy="60" r="10" fill="#4DEEEA" />
          <circle cx="115" cy="60" r="10" fill="#4DEEEA" />
          
          {/* Robot mouth */}
          <rect x="80" y="80" width="40" height="5" rx="2" fill="#4DEEEA" />
          
          {/* Robot body */}
          <rect x="75" y="100" width="50" height="60" rx="5" fill="#2A2F4F" stroke="#4DEEEA" strokeWidth="2" />
          
          {/* Robot arms */}
          <rect x="45" y="110" width="30" height="10" rx="5" fill="#2A2F4F" stroke="#4DEEEA" strokeWidth="2" />
          <rect x="125" y="110" width="30" height="10" rx="5" fill="#2A2F4F" stroke="#4DEEEA" strokeWidth="2" />
          
          {/* Robot legs */}
          <rect x="80" y="160" width="10" height="25" rx="5" fill="#2A2F4F" stroke="#4DEEEA" strokeWidth="2" />
          <rect x="110" y="160" width="10" height="25" rx="5" fill="#2A2F4F" stroke="#4DEEEA" strokeWidth="2" />
          
          {/* Robot antenna */}
          <line x1="100" y1="20" x2="100" y2="30" stroke="#4DEEEA" strokeWidth="2" />
          <circle cx="100" cy="15" r="5" fill="#F14EEA" />
          
          {/* Robot chest panel */}
          <rect x="85" y="115" width="30" height="20" rx="2" fill="#0A0A25" stroke="#F14EEA" strokeWidth="1" />
          <circle cx="100" cy="125" r="5" fill="#F14EEA" />
        </svg>
      </motion.div>
      
      {/* Orbital rings around robot */}
      <motion.div 
        className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ 
          repeat: Infinity, 
          duration: 15,
          ease: "linear"
        }}
      />
      <motion.div 
        className="absolute inset-4 border border-dashed border-secondary/20 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ 
          repeat: Infinity, 
          duration: 15,
          ease: "linear"
        }}
      />
    </motion.div>
  );
};

export default RobotAnimation;
