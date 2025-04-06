import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    image: string;
    technologies: string[];
    githubUrl: string;
    demoUrl?: string;
  };
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <motion.div 
      className="bg-gradient-to-b from-card to-background p-1 rounded-lg group cursor-pointer"
      whileHover={{ 
        y: -10,
        boxShadow: '0 10px 25px -5px rgba(77, 238, 234, 0.3)'
      }}
      transition={{ duration: 0.2 }}
    >
      <div className="bg-background bg-opacity-90 p-5 rounded-lg h-full flex flex-col">
        <div className="h-48 overflow-hidden rounded-lg mb-4">
          <motion.img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          />
        </div>
        <h3 className="font-orbitron text-lg font-bold mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 flex-grow">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <span key={index} className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex justify-between">
          {project.demoUrl && (
            <a 
              href={project.demoUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-secondary text-sm font-medium hover:underline"
            >
              View Project
            </a>
          )}
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-400 hover:text-primary transition-colors"
          >
            <FaGithub size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
