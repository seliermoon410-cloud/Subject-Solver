import { useState, useEffect, useRef } from "react";
import { Subject } from "@/lib/subjects";
import { generateMockResponse } from "@/lib/mock-ai";
import ReactMarkdown from "react-markdown";
import { Send, Sparkles, RefreshCw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: number;
}

interface ChatInterfaceProps {
  subject: Subject;
  onBack: () => void;
}

export function ChatInterface({ subject, onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "ai",
      content: subject.welcomeMessage,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Capitalize for JSX
  const Icon = subject.icon;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await generateMockResponse(userMsg.content, subject);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: response,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error("Failed to generate response", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[85vh] w-full max-w-4xl mx-auto glass rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5 backdrop-blur-xl z-10">
        <div className="flex items-center gap-3">
          <div className={cn("p-2 rounded-lg bg-gradient-to-br shadow-inner", subject.gradient)}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-lg leading-tight text-white">{subject.name}</h2>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <p className="text-xs text-muted-foreground font-medium">AI Tutor Active</p>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onBack} className="hover:bg-white/10 rounded-full text-muted-foreground hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth" ref={scrollRef}>
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex w-full",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] md:max-w-[75%] p-4 shadow-sm text-sm md:text-base leading-relaxed relative group",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-2xl rounded-br-sm"
                    : "bg-white/10 text-foreground backdrop-blur-md border border-white/5 rounded-2xl rounded-bl-sm"
                )}
              >
                {msg.role === "ai" ? (
                  <ReactMarkdown 
                    className="prose prose-invert prose-sm max-w-none"
                    components={{
                      p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                ) : (
                  msg.content
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-white/5 p-4 rounded-2xl rounded-bl-sm flex items-center gap-3 border border-white/5">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm text-muted-foreground">Thinking...</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/5 border-t border-white/10 backdrop-blur-xl">
        <div className="relative flex items-center">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask anything about ${subject.name}...`}
            className="bg-black/20 border-white/10 focus-visible:ring-primary/50 text-base py-6 pl-5 pr-14 rounded-xl shadow-inner placeholder:text-muted-foreground/50 transition-all hover:bg-black/30"
            disabled={isLoading}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              size="icon"
              className={cn(
                "h-9 w-9 rounded-lg transition-all duration-200",
                input.trim() 
                  ? "bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20" 
                  : "bg-white/5 text-muted-foreground hover:bg-white/10"
              )}
            >
              {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </Button>
          </div>
        </div>
        <div className="text-center mt-3">
           <p className="text-[10px] text-muted-foreground/60">OmniTutor AI can make mistakes. Verify important information.</p>
        </div>
      </div>
    </div>
  );
}
