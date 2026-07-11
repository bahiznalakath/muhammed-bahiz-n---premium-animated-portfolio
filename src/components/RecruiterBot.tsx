import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Bot, Sparkles, RefreshCw, User, HelpCircle } from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
}

const suggestionChips = [
  "Why choose Muhammed for Flutter?",
  "What backend systems does he build?",
  "Explain his 'Food Street' project",
  "Is he available for remote roles?"
];

export default function RecruiterBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "Hello! I am **Bahiz AI**, the direct intelligent assistant for Muhammed Bahiz N. Ask me anything about his Flutter expertise, backend integrations, or how he can solve your engineering problems!"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest bubbles
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasNewMessage(false);
    }
  }, [messages, isOpen]);

  // Periodic visual nudge to recruiter within first 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setHasNewMessage(true);
      }
    }, 4500);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    const prompt = textToSend.trim();
    if (!prompt) return;

    // Add user message
    const updatedMessages = [...messages, { role: "user" as const, content: prompt }];
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages: updatedMessages })
      });

      if (!response.ok) {
        throw new Error("Handshake transaction failed");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model" as const, content: data.text }]);
    } catch (error) {
      console.error("AI chat communication error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "I ran into a minor connection overhead, but I can assure you Muhammed's actual builds are 100% resilient! Feel free to ask another question or mail him directly at **bahiznalakath123@gmail.com**."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatText = (text: string) => {
    // Simple robust formatter supporting double asterisks (bolding)
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="text-accent-cyan font-bold font-display">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <>
      {/* Floating launcher trigger */}
      <div className="fixed bottom-6 right-6 z-40 select-none">
        <motion.button
          id="ai-bot-trigger"
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-purple flex items-center justify-center cursor-none shadow-[0_4px_25px_rgba(0,229,255,0.35)] active:scale-90 transition-transform group"
          whileHover={{ scale: 1.1 }}
        >
          {/* Pulsing indicator loop */}
          {hasNewMessage && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-accent-green text-[9px] font-mono font-bold text-black items-center justify-center">1</span>
            </span>
          )}

          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close-icon"
                initial={{ rotate: -95, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 95, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6 text-black" />
              </motion.div>
            ) : (
              <motion.div
                key="open-icon"
                initial={{ rotate: 95, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -95, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <Bot className="w-6 h-6 text-black group-hover:scale-110 transition-transform" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Slide-open chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-chat-drawer"
            initial={{ opacity: 0, scale: 0.9, y: 50, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30, x: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-24 right-6 w-[340px] sm:w-[400px] h-[550px] rounded-3xl bg-[#0F0F0F] border border-white/5 backdrop-blur-xl shadow-[0_8px_50px_rgba(0,0,0,0.8)] z-40 overflow-hidden flex flex-col select-none"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-[#141414] to-[#111111] border-b border-white/[0.04] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-accent-cyan animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Bahiz AI Agent</h3>
                  <p className="font-mono text-[9px] text-accent-green uppercase tracking-widest font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-green" />
                    Interactive Handshake Active
                  </p>
                </div>
              </div>

              <button
                onClick={() => setMessages([{ role: "model", content: "Chat reset completed! Ask me anything about Muhammed." }])}
                title="Reset conversation"
                className="p-1.5 rounded-lg bg-white/[0.02] hover:bg-white/5 text-[#9CA3AF] hover:text-white transition-colors cursor-none"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bubble list */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-none">
              {messages.map((msg, i) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex gap-2.5 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                  >
                    {/* User / Agent icon */}
                    <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center shrink-0 border ${
                      isUser 
                        ? "bg-accent-purple/10 border-accent-purple/20 text-accent-purple" 
                        : "bg-accent-cyan/10 border-accent-cyan/20 text-accent-cyan"
                    }`}>
                      {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    <div className={`p-3.5 rounded-2xl text-xs leading-relaxed font-light ${
                      isUser 
                        ? "bg-accent-purple/5 border border-accent-purple/10 text-white rounded-tr-sm" 
                        : "bg-white/[0.02] border border-white/[0.04] text-[#E5E7EB] rounded-tl-sm"
                    }`}>
                      {formatText(msg.content)}
                    </div>
                  </motion.div>
                );
              })}

              {/* Loader dots */}
              {isLoading && (
                <div className="flex gap-2.5 max-w-[85%] mr-auto">
                  <div className="w-7.5 h-7.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.04] flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Suggetion Chips */}
            <div className="px-4 py-2 border-t border-white/[0.03] flex gap-1.5 overflow-x-auto scrollbar-none shrink-0 bg-[#0C0C0C]/50">
              {suggestionChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleSendMessage(chip)}
                  disabled={isLoading}
                  className="px-3 py-1.5 rounded-full bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-accent-cyan/25 text-[10px] text-[#9CA3AF] hover:text-white shrink-0 transition-all cursor-none disabled:opacity-50 font-mono"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input field footer bar */}
            <div className="p-4 bg-[#0A0A0A] border-t border-white/[0.04] flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                disabled={isLoading}
                placeholder="Ask Muhammed's AI..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#050505] border border-white/5 text-xs text-white focus:outline-none focus:border-accent-cyan/50 transition-colors cursor-none disabled:opacity-50"
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                disabled={isLoading || !inputValue.trim()}
                className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-cyan to-accent-purple flex items-center justify-center shrink-0 shadow-lg cursor-none hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
              >
                <Send className="w-4 h-4 text-black" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
