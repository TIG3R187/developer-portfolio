import { motion } from 'framer-motion';
import authorImage from '@/assets/author.jpg';

type AuthorImageProps = {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

const AuthorImage = ({ className = '', size = 'md' }: AuthorImageProps) => {
  const sizeClasses = {
    sm: 'w-40 h-40',
    md: 'w-64 h-64 md:w-80 md:h-80',
    lg: 'w-96 h-96'
  };

  return (
    <motion.div 
      className={`relative ${sizeClasses[size]} ${className}`}
      animate={{ 
        y: [0, 10, 0],
        rotate: [0, 2, -2, 0]
      }}
      transition={{ 
        repeat: Infinity, 
        repeatType: 'loop', 
        duration: 6,
        ease: 'easeInOut'
      }}
    >
      {/* Author image with glowing effect */}
      <motion.div
        className="w-full h-full rounded-full bg-gradient-to-b from-primary/30 to-secondary/30 p-1 shadow-[0_0_15px_rgba(77,238,234,0.5)]"
      >
        <img 
          src={authorImage} 
          alt="Isaac Yakubu" 
          className="w-full h-full object-cover rounded-full"
        />
      </motion.div>
      
      {/* Orbital rings around author */}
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

export default AuthorImage;