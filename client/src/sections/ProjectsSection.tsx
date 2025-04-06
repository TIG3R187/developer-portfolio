import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { FaGithub } from 'react-icons/fa';
import { useGitHubProjects } from '@/lib/useGitHubProjects';

const ProjectsSection = () => {
  const { projects, isLoading, error } = useGitHubProjects('TIG3R187');
  
  // Placeholder projects to use if GitHub API fails
  const fallbackProjects = [
    {
      title: "Modern E-commerce Platform",
      description: "A responsive e-commerce solution with a seamless checkout experience and product management dashboard.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80",
      technologies: ["React", "Redux", "Node.js"],
      githubUrl: "https://github.com/TIG3R187",
      demoUrl: "https://github.com/TIG3R187"
    },
    {
      title: "Task Management App",
      description: "A feature-rich task management application with team collaboration features and progress tracking.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80",
      technologies: ["React", "Firebase", "CSS3"],
      githubUrl: "https://github.com/TIG3R187",
      demoUrl: "https://github.com/TIG3R187"
    },
    {
      title: "Fitness Tracking Mobile App",
      description: "A cross-platform mobile application for tracking workouts, nutrition, and personal fitness goals.",
      image: "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&q=80",
      technologies: ["React Native", "Expo", "Redux"],
      githubUrl: "https://github.com/TIG3R187",
      demoUrl: "https://github.com/TIG3R187"
    }
  ];
  
  // Use actual GitHub projects or fallback to placeholder projects
  const displayProjects = projects.length > 0 ? projects : fallbackProjects;

  return (
    <section id="projects" className="py-20 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card opacity-80"></div>
      <div className="absolute inset-0 grid-bg"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-orbitron font-bold mb-2 text-white">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore a selection of my recent work showcasing my technical skills and creative problem-solving.
          </p>
        </motion.div>
        
        {isLoading ? (
          <div className="flex justify-center">
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-6 py-1">
                <div className="h-60 bg-card rounded"></div>
                <div className="space-y-3">
                  <div className="h-2 bg-card rounded"></div>
                  <div className="h-2 bg-card rounded"></div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {displayProjects.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        )}
        
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a 
            href="https://github.com/TIG3R187" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-background rounded-full font-orbitron text-sm uppercase tracking-wider border border-primary hover:bg-primary/10 transition-all"
          >
            <FaGithub />
            <span>View All Projects on GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
