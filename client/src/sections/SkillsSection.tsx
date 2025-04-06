import { motion } from 'framer-motion';
import SkillBar from '@/components/SkillBar';
import { frontendSkills, frameworkSkills, otherSkills } from '@/data/skills';
import RobotAnimation from '@/components/RobotAnimation';

const SkillsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };
  
  const skillTags = [
    "HTML5", "CSS3", "JavaScript", "React.js", "Redux", "Node.js", 
    "PHP", "React Native", "Google Cloud", "Kubernetes", "Bootstraps", 
    "Phaser.js", "Corel Draw"
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-background"></div>
      
      {/* Animated tech gear in background */}
      <motion.div 
        className="absolute top-1/2 -right-32 w-96 h-96 border-2 border-primary/10 rounded-full opacity-20"
        animate={{ rotate: 360 }}
        transition={{ 
          repeat: Infinity, 
          duration: 15,
          ease: "linear"
        }}
      />
      <motion.div 
        className="absolute top-1/4 -left-16 w-64 h-64 border border-secondary/10 rounded-full opacity-20"
        animate={{ rotate: -360 }}
        transition={{ 
          repeat: Infinity, 
          duration: 15,
          ease: "linear"
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-orbitron font-bold mb-2 text-white">
            Technical <span className="text-secondary">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My toolkit of technologies and frameworks that I've mastered throughout my journey as a 
            Front-End Engineer.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Frontend Skills Card */}
          <motion.div 
            className="bg-gradient-to-b from-card to-background p-1 rounded-lg shadow-[0_0_10px_rgba(77,238,234,0.5)]"
            variants={itemVariants}
          >
            <div className="bg-background bg-opacity-90 p-6 rounded-lg h-full">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 18l6-6-6-6"></path>
                    <path d="M8 6l-6 6 6 6"></path>
                  </svg>
                </div>
                <h3 className="font-orbitron text-xl font-semibold">Frontend</h3>
              </div>
              
              <div className="space-y-4">
                {frontendSkills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    name={skill.name} 
                    percentage={skill.percentage} 
                    color="primary"
                  />
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Frameworks Card */}
          <motion.div 
            className="bg-gradient-to-b from-card to-background p-1 rounded-lg shadow-[0_0_10px_rgba(77,238,234,0.5)]"
            variants={itemVariants}
          >
            <div className="bg-background bg-opacity-90 p-6 rounded-lg h-full">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="3" y1="9" x2="21" y2="9"></line>
                    <line x1="9" y1="21" x2="9" y2="9"></line>
                  </svg>
                </div>
                <h3 className="font-orbitron text-xl font-semibold">Frameworks</h3>
              </div>
              
              <div className="space-y-4">
                {frameworkSkills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    name={skill.name} 
                    percentage={skill.percentage} 
                    color="secondary"
                  />
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Other Skills Card */}
          <motion.div 
            className="bg-gradient-to-b from-card to-background p-1 rounded-lg shadow-[0_0_10px_rgba(77,238,234,0.5)]"
            variants={itemVariants}
          >
            <div className="bg-background bg-opacity-90 p-6 rounded-lg h-full">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                  </svg>
                </div>
                <h3 className="font-orbitron text-xl font-semibold">Other Skills</h3>
              </div>
              
              <div className="space-y-4">
                {otherSkills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    name={skill.name} 
                    percentage={skill.percentage} 
                    color="primary"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Dynamic Robot Showcase */}
        <motion.div 
          className="mt-20 bg-card bg-opacity-30 rounded-lg p-8 border border-primary/20 relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
            <img 
              src="https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&q=80" 
              alt="Tech background" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center">
            <div className="md:w-1/3 mb-8 md:mb-0 flex justify-center">
              <RobotAnimation size="sm" />
            </div>
            
            <div className="md:w-2/3 md:pl-8">
              <h3 className="font-orbitron text-2xl font-bold mb-4 text-white">
                My Skill <span className="text-secondary">Ecosystem</span>
              </h3>
              <p className="text-gray-300 mb-6">
                I bring a comprehensive set of technical skills that allow me to build complete, robust 
                front-end solutions. My expertise spans across modern frameworks, UI design, and cloud technologies
                to deliver exceptional user experiences.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {skillTags.map((skill, index) => (
                  <motion.span 
                    key={skill}
                    className={`${index % 2 === 0 ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'} px-3 py-1 rounded-full text-sm`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * index, duration: 0.3 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
