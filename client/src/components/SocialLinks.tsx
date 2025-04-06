import { FaGithub, FaTwitter, FaLinkedin, FaBriefcase } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface SocialLinksProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SocialLinks = ({ size = 'md', className = '' }: SocialLinksProps) => {
  const iconSize = {
    sm: 16,
    md: 20,
    lg: 24
  };
  
  const socialLinks = [
    {
      name: 'GitHub',
      icon: <FaGithub size={iconSize[size]} />,
      url: 'https://github.com/TIG3R187',
      ariaLabel: 'GitHub Profile'
    },
    {
      name: 'X',
      icon: <FaTwitter size={iconSize[size]} />,
      url: 'https://x.com/TIG3R187',
      ariaLabel: 'X Profile'
    },
    {
      name: 'LinkedIn',
      icon: <FaLinkedin size={iconSize[size]} />,
      url: 'https://www.linkedin.com/in/isaac-yakubu-511292341/',
      ariaLabel: 'LinkedIn Profile'
    },
    {
      name: 'Indeed',
      icon: <FaBriefcase size={iconSize[size]} />,
      url: 'https://profile.indeed.com/',
      ariaLabel: 'Indeed Profile'
    }
  ];

  return (
    <div className={`flex gap-6 ${className}`}>
      {socialLinks.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-primary transition-colors"
          aria-label={social.ariaLabel}
          whileHover={{ scale: 1.2 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.3, 
            delay: 0.1 * index,
            type: "spring",
            stiffness: 200 
          }}
        >
          {social.icon}
        </motion.a>
      ))}
    </div>
  );
};

export default SocialLinks;
