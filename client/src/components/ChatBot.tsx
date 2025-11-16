import { useState, useRef, useEffect } from 'react';
import { Send, X } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
// REMOVED: apiRequest import — no backend calls
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

// Simple client-side reply generator (no API keys, no server)
function generateBotReply(userText: string, history: Array<Pick<Message, 'role' | 'content'>>) {
  const text = userText.toLowerCase();

  // Quick keyword routing
  const isGreeting = /\b(hi|hello|hey|yo|what's up|sup)\b/.test(text);
  const wantsProjects = /\b(project|build|repo|github|work|portfolio)\b/.test(text);
  const wantsContact = /\b(contact|email|reach|hire|work with|collab)\b/.test(text);
  const wantsStack = /\b(stack|tech|tools|framework|library|language|typescript|react|tailwind|framer)\b/.test(text);
  const wantsAbout = /\b(about|who are you|who is isaac|bio|background)\b/.test(text);
  const wantsResume = /\b(cv|resume|download)\b/.test(text);
  const wantsDeploy = /\b(vercel|deploy|domain|production)\b/.test(text);
  const thanks = /\b(thanks|thank you|appreciate|cheers)\b/.test(text);
  const joke = /\b(joke|funny|laugh)\b/.test(text);
  const bye = /\b(bye|goodbye|later|see ya)\b/.test(text);

  if (isGreeting) {
    return "Hey there! I’m ISAAC‑BOT — your guide through Isaac’s universe. Want projects, tech stack, or contact info? 🚀";
  }
  if (wantsProjects) {
    return "You’ll love this: the Projects section highlights my best builds with tech tags and links. Want a quick pick, a deep dive, or the GitHub profile?";
  }
  if (wantsContact) {
    return "You can reach Isaac at Iamisaacyakubu@outlook.com. Prefer socials? GitHub, LinkedIn, and X are linked in the footer and the README.";
  }
  if (wantsStack) {
    return "Core stack: React 18, TypeScript, Tailwind CSS, Framer Motion, Vite, and Wouter. Smooth, fast, and beautifully animated.";
  }
  if (wantsAbout) {
    return "Isaac is a builder who cares about clarity, speed, and craft. Clean UI, strong DX, and performance‑first decisions. Want the short bio or the long story?";
  }
  if (wantsResume) {
    return "I can surface a downloadable CV section. Do you want a PDF link on the navbar or a prominent button in the About section?";
  }
  if (wantsDeploy) {
    return "Deployment tip: put favicons in public/, set proper meta theme colors, and enable image optimization. Vercel + custom domain keeps it professional.";
  }
  if (thanks) {
    return "Anytime — happy to help. Want me to point you to a specific project or summarize the stack?";
  }
  if (joke) {
    return "Okay, one dev joke: Why did the component break up with the stylesheet? Too many conflicting classes. 😅";
  }
  if (bye) {
    return "Catch you in orbit. If you need me, tap the reactor again — ISAAC‑BOT will be here. 🌌";
  }

  // Fallback: keep it warm and helpful
  const lastUser = history.filter(m => m.role === 'user').slice(-1)[0]?.content;
  if (lastUser && lastUser.length < 12) {
    return "Tell me more — are you looking for projects, the tech stack, or ways to contact Isaac?";
  }
  return "Got it. I can guide you to projects, explain the stack, or share contact details. What would you like to see next?";
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hey there! I'm ISAAC-BOT, your friendly AI assistant for Isaac's portfolio! Got any questions? I'm here to help with a touch of cosmic energy! 🚀",
    },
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
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    try {
      // Create a lightweight conversation history (exclude welcome message)
      const conversationHistory = messages.slice(1).map(({ role, content }) => ({ role, content }));

      // Simulate thinking delay
      await new Promise((r) => setTimeout(r, 600));

      // Generate local response (no API)
      const reply = generateBotReply(userMessage.content, conversationHistory);

      // Add assistant response to chat
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: reply,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (error) {
      console.error('Local chatbot error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "Houston, we have a glitch in the local reactor. I'll keep it simple — need projects, stack, or contact?",
          timestamp: new Date().toISOString(),
        },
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
            animate={
              isFlyingAway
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
                          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                            <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-3 h-3"
                              >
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
          'fixed bottom-4 right-4 w-80 sm:w-96 h-[500px] bg-background border rounded-lg shadow-lg flex flex-col overflow-hidden z-50 transition-all duration-300',
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        )}
      >
        {/* Chat header */}
        <div className="p-3 border-b flex justify-between items-center bg-primary text-primary-foreground">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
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
            <div key={index} className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
              <div
                className={cn(
                  'max-w-[80%] p-3 rounded-lg',
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground rounded-tr-none'
                    : 'bg-muted rounded-tl-none'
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
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '300ms' }} />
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
          <Button type="submit" size="icon" disabled={isLoading || !message.trim()} className="h-10 w-10 rounded-full">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </>
  );
};

export default ChatBot;
