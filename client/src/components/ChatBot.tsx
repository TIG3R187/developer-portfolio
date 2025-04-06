import { useState, useRef, useEffect } from 'react';
import { Send, X } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { apiRequest } from '@/lib/queryClient';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hey there! I\'m ISAAC-BOT, your friendly AI assistant for Isaac\'s portfolio! Got any questions? I\'m here to help with a touch of cosmic energy! 🚀'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFlyingAway, setIsFlyingAway] = useState(false);
  const [shouldAttractAttention, setShouldAttractAttention] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Randomly attract attention
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isOpen && Math.random() > 0.7) {
        setShouldAttractAttention(true);
        setTimeout(() => setShouldAttractAttention(false), 3000);
      }
    }, 10000);
    
    return () => clearInterval(interval);
  }, [isOpen]);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim() || isLoading) return;
    
    // Add user message to chat
    const userMessage: Message = {
      role: 'user',
      content: message.trim(),
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);
    
    try {
      // Get conversation history excluding welcome message
      const conversationHistory = messages.slice(1).map(({ role, content }) => ({ role, content }));
      
      // Send request to API
      const response = await apiRequest<{ response: string; timestamp: string }>({
        url: '/api/chat',
        method: 'POST',
        data: {
          message: userMessage.content,
          conversationHistory
        }
      });
      
      // Add assistant response to chat
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: response.response,
          timestamp: response.timestamp
        }
      ]);
    } catch (error) {
      console.error('Error sending message:', error);
      // Add error message
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Houston, we have a problem! I\'m having trouble connecting to mission control. Please try again later.',
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChat = () => {
    setIsFlyingAway(true);
    setTimeout(() => {
      setIsFlyingAway(false);
      setIsOpen(true);
    }, 600);
  };

  return (
    <>
      {/* Iron Man style Chat button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isFlyingAway 
              ? { opacity: 0, y: -300, x: 100, scale: 0.5, transition: { duration: 0.6 } }
              : shouldAttractAttention 
                ? { opacity: 1, y: [0, -15, 0], scale: [1, 1.2, 1], transition: { duration: 1, repeat: 2 } }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={{ opacity: 0, scale: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleOpenChat}
                    className="relative group"
                  >
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 opacity-75 blur-md group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 via-primary to-purple-500 shadow-xl border-2 border-white/10">
                      <div className="absolute w-full h-full rounded-full bg-black/30 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                                <path d="M4.5 19.5A2.5 2.5 0 0 1 2 17V7a2.5 2.5 0 0 1 5 0v10a2.5 2.5 0 0 1-2.5 2.5z"></path>
                                <path d="M19.5 19.5A2.5 2.5 0 0 1 17 17V7a2.5 2.5 0 0 1 5 0v10a2.5 2.5 0 0 1-2.5 2.5z"></path>
                                <line x1="12" y1="17" x2="12" y2="17.01"></line>
                                <path d="M12 13a3 3 0 0 0 0-6"></path>
                              </svg>
                            </div>
                          </motion.div>
                        </div>
                      </div>
                      
                      {/* Pulsing rings animation */}
                      <motion.div
                        animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute w-full h-full rounded-full border-2 border-cyan-400"
                      />
                      
                      {/* Mini thrusters */}
                      {shouldAttractAttention && (
                        <>
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 0.3, repeat: Infinity }}
                            className="absolute -bottom-2 left-4 w-2 h-4 bg-gradient-to-t from-orange-500 to-yellow-300 rounded-full"
                          />
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 0.3, repeat: Infinity, delay: 0.15 }}
                            className="absolute -bottom-2 right-4 w-2 h-4 bg-gradient-to-t from-orange-500 to-yellow-300 rounded-full"
                          />
                        </>
                      )}
                    </div>
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="left" className="font-semibold">
                  <span className="text-primary">Hey! Click to chat with ISAAC-BOT</span>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <div
        className={cn(
          "fixed bottom-4 right-4 w-80 sm:w-96 h-[500px] bg-background border rounded-lg shadow-lg flex flex-col overflow-hidden z-50 transition-all duration-300",
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        )}
      >
        {/* Chat header */}
        <div className="p-3 border-b flex justify-between items-center bg-primary text-primary-foreground">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="10" r="4" />
                  <line x1="8" y1="20" x2="16" y2="20" />
                </svg>
              </div>
              <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full"></span>
            </div>
            <h3 className="font-semibold">ISAAC-BOT</h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="h-8 w-8 rounded-full hover:bg-primary-foreground/20"
            aria-label="Close chat"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={cn(
                "flex",
                msg.role === 'user' ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[80%] p-3 rounded-lg",
                  msg.role === 'user'
                    ? "bg-primary text-primary-foreground rounded-tr-none"
                    : "bg-muted rounded-tl-none"
                )}
              >
                <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                {msg.timestamp && (
                  <p className="text-xs opacity-50 mt-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] p-3 rounded-lg bg-muted rounded-tl-none">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat input */}
        <form onSubmit={handleSendMessage} className="p-3 border-t flex gap-2">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="min-h-[40px] max-h-[120px] resize-none"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage(e);
              }
            }}
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={isLoading || !message.trim()}
            className="h-10 w-10 rounded-full"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </>
  );
};

export default ChatBot;