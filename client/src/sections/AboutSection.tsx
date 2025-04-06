import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card opacity-80"></div>
      <div className="absolute inset-0 grid-bg"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="flex flex-col lg:flex-row gap-12 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="lg:w-2/5"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-1 shadow-[0_0_10px_rgba(77,238,234,0.5)]">
                <div className="w-full h-full rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80" 
                    alt="Space tech environment" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Decorative elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-primary"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 }}
              />
              <motion.div 
                className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-secondary"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6 }}
              />
            </div>
          </motion.div>
          
          <motion.div 
            className="lg:w-3/5"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-orbitron font-bold mb-2 text-white">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mb-6"></div>
            
            <div className="space-y-4 text-gray-300">
              <p>
                I am Isaac Yakubu, a young Nigerian with 5 years experience in Graphics Design (Corel Draw) and Web3. After completing and attaining a four year degree in (B.Sc.) Educational Technology from the University of Ilorin, I was posted to a Manufacturing company as a Youth Corper for a year.
              </p>
              <p>
                During my service year, I worked as a Web Designer (WordPress) and a Graphics designer, where I was actively in charge of restoring websites to proper manner, executing daily checks on plugins updates, redesigning new WordPress websites to meet company's aesthetic needs, configuration of company's business Email through the cPanel, and restoration of company's social media accounts.
              </p>
              <p>
                After successful completion, I took Front-end engineering courses to help boost my career opportunities to the next level. I'm passionate about creating immersive digital experiences that combine aesthetics with functionality.
              </p>
            </div>
            
            <motion.div 
              className="mt-8 flex flex-col sm:flex-row gap-6"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div>
                <h3 className="font-orbitron text-lg font-semibold text-primary mb-3">Education</h3>
                <div className="space-y-2">
                  <div className="bg-background bg-opacity-50 p-3 rounded-lg border border-primary/20">
                    <p className="font-semibold">B.Sc. Educational Technology</p>
                    <p className="text-sm text-gray-400">University of Ilorin, Nigeria</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-orbitron text-lg font-semibold text-secondary mb-3">Experience</h3>
                <div className="space-y-2">
                  <div className="bg-background bg-opacity-50 p-3 rounded-lg border border-secondary/20">
                    <p className="font-semibold">Web Designer (WordPress)</p>
                    <p className="text-sm text-gray-400">Manufacturing Company | 1 year</p>
                  </div>
                  <div className="bg-background bg-opacity-50 p-3 rounded-lg border border-secondary/20">
                    <p className="font-semibold">Graphics Designer</p>
                    <p className="text-sm text-gray-400">Corel Draw | 5 years</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
