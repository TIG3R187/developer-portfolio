import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoPath from '../assets/favicon.png';

interface LoadingScreenProps {
  minLoadingTime?: number;
}

const LoadingScreen = ({ minLoadingTime = 2000 }: LoadingScreenProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, minLoadingTime);

    return () => clearTimeout(timer);
  }, [minLoadingTime]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-32 h-32 mb-8"
          >
            <img src={logoPath} alt="Loading" className="w-full h-full object-contain" />
          </motion.div>
          
          <div className="space-y-2 text-center">
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-primary font-orbitron"
            >
              ISAAC YAKUBU
            </motion.h2>
            
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 rounded-full max-w-[200px] mx-auto"
            />
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 italic"
            >
              Initializing space dimension...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;