import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaTwitter, FaLinkedin, FaBriefcase, FaRobot } from 'react-icons/fa';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { insertMessageSchema } from '@shared/schema';
import { z } from 'zod';

// Extend the schema with validation rules
const contactFormSchema = insertMessageSchema.extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });
  
  // Create a mutation for sending contact form data
  const contactMutation = useMutation({
    mutationFn: (data: ContactFormData) => 
      apiRequest({
        method: 'POST',
        url: '/api/contact',
        data
      }),
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    },
    onError: (error) => {
      console.error('Contact form submission error:', error);
      
      toast({
        title: "Error",
        description: "There was an error sending your message. Please try again.",
        variant: "destructive"
      });
    }
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate form data
      contactFormSchema.parse(formData);
      
      // Submit form data
      contactMutation.mutate(formData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Display validation errors
        const errorMessage = error.errors.map(err => err.message).join(', ');
        toast({
          title: "Validation Error",
          description: errorMessage,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Error",
          description: "There was an error with your submission. Please try again.",
          variant: "destructive"
        });
      }
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-background"></div>
      
      {/* Background design elements */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary/5 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-full h-64 bg-gradient-to-t from-secondary/5 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-orbitron font-bold mb-2 text-white">
            Get In <span className="text-secondary">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or want to discuss potential opportunities? Feel free to reach out!
          </p>
        </motion.div>
        
        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div 
            className="lg:w-1/2"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-b from-card to-background p-1 rounded-lg shadow-[0_0_10px_rgba(77,238,234,0.5)]">
              <div className="bg-background bg-opacity-90 p-6 rounded-lg h-full">
                <h3 className="font-orbitron text-xl font-semibold mb-6">Send Message</h3>
                
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-card border border-primary/30 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Your Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-card border border-primary/30 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                    <textarea 
                      id="message" 
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-card border border-primary/30 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="Enter your message"
                      required
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-orbitron uppercase tracking-wider hover:shadow-lg hover:shadow-primary/20 transition-all flex justify-center items-center"
                    disabled={contactMutation.isPending}
                  >
                    {contactMutation.isPending ? (
                      <span className="animate-spin mr-2">
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      </span>
                    ) : null}
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-b from-card to-background p-1 rounded-lg shadow-[0_0_10px_rgba(77,238,234,0.5)]">
              <div className="bg-background bg-opacity-90 p-6 rounded-lg h-full">
                <h3 className="font-orbitron text-xl font-semibold mb-6">Connect With Me</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                      <FaEnvelope className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400">Email</h4>
                      <p className="font-medium">Iamisaacyakubu@outlook.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mr-4">
                      <FaMapMarkerAlt className="text-secondary" />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400">Location</h4>
                      <p className="font-medium">Nigeria</p>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-gray-700">
                    <h4 className="font-orbitron text-lg mb-4">Social Platforms</h4>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <a 
                        href="https://github.com/TIG3R187" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center p-3 bg-card bg-opacity-50 rounded-lg hover:bg-primary/10 transition-colors"
                      >
                        <FaGithub className="text-xl mr-3" />
                        <div>
                          <h5 className="text-xs text-gray-400">GitHub</h5>
                          <p className="text-sm font-medium">TIG3R187</p>
                        </div>
                      </a>
                      
                      <a 
                        href="https://x.com/TIG3R187" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center p-3 bg-card bg-opacity-50 rounded-lg hover:bg-primary/10 transition-colors"
                      >
                        <FaTwitter className="text-xl mr-3" />
                        <div>
                          <h5 className="text-xs text-gray-400">Twitter</h5>
                          <p className="text-sm font-medium">TIG3R187</p>
                        </div>
                      </a>
                      
                      <a 
                        href="https://www.linkedin.com/in/isaac-yakubu-511292341/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center p-3 bg-card bg-opacity-50 rounded-lg hover:bg-primary/10 transition-colors"
                      >
                        <FaLinkedin className="text-xl mr-3" />
                        <div>
                          <h5 className="text-xs text-gray-400">LinkedIn</h5>
                          <p className="text-sm font-medium">Isaac Yakubu</p>
                        </div>
                      </a>
                      
                      <a 
                        href="https://profile.indeed.com/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center p-3 bg-card bg-opacity-50 rounded-lg hover:bg-primary/10 transition-colors"
                      >
                        <FaBriefcase className="text-xl mr-3" />
                        <div>
                          <h5 className="text-xs text-gray-400">Indeed</h5>
                          <p className="text-sm font-medium">Isaac Yakubu</p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative "AI" robot assistant */}
            <motion.div 
              className="hidden lg:flex mt-8 p-4 bg-card bg-opacity-20 rounded-lg border border-secondary/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="mr-4 flex-shrink-0">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <FaRobot className="text-secondary" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-300 italic">
                  "I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision."
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
