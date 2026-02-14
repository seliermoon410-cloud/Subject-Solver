import { useState } from "react";
import { SubjectSelector } from "@/components/subject/SubjectSelector";
import { ChatInterface } from "@/components/chat/ChatInterface";
import { Subject } from "@/lib/subjects";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
        
        <AnimatePresence mode="wait">
          {!selectedSubject ? (
            <motion.div 
              key="selector"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center gap-8"
            >
              <div className="text-center space-y-4 mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-medium text-primary-foreground/80 mb-4">
                  <Sparkles className="w-3 h-3 text-primary" />
                  <span>Powered by OmniTutor AI</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/50 drop-shadow-sm">
                  Master Any Subject
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Select a domain below to begin your personalized learning session with our advanced AI tutor.
                </p>
              </div>

              <div className="w-full glass rounded-3xl p-1 md:p-2 shadow-2xl shadow-black/20">
                <SubjectSelector onSelect={setSelectedSubject} />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="w-full flex justify-center"
            >
              <ChatInterface 
                subject={selectedSubject} 
                onBack={() => setSelectedSubject(null)} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
