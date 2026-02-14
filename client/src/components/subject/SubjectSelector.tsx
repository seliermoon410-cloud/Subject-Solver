import { useState } from "react";
import { Link } from "wouter";
import { subjects, Subject } from "@/lib/subjects";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SubjectSelectorProps {
  onSelect: (subject: Subject) => void;
  selectedId?: string;
}

export function SubjectSelector({ onSelect, selectedId }: SubjectSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {subjects.map((subject, index) => {
        const Icon = subject.icon;
        const isSelected = selectedId === subject.id;
        
        return (
          <motion.button
            key={subject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelect(subject)}
            className={cn(
              "relative group flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-300",
              "hover:scale-[1.02] hover:shadow-lg",
              isSelected 
                ? "bg-primary/10 border-primary shadow-primary/20" 
                : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10"
            )}
          >
            <div className={cn(
              "p-4 rounded-full mb-4 bg-gradient-to-br transition-transform duration-300 group-hover:scale-110",
              subject.gradient,
              "bg-opacity-20 bg-clip-padding backdrop-filter backdrop-blur-sm" // Glassy icon bg
            )}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            
            <h3 className="font-heading font-semibold text-lg mb-1">{subject.name}</h3>
            <p className="text-xs text-muted-foreground text-center line-clamp-2">{subject.description}</p>
            
            {isSelected && (
              <motion.div
                layoutId="active-ring"
                className="absolute inset-0 border-2 border-primary rounded-xl"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
