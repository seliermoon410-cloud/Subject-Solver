import { Calculator, FlaskConical, Hourglass, BookOpen, Terminal, Palette, Lightbulb, Brain, type LucideIcon } from "lucide-react";

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  gradient: string;
  welcomeMessage: string;
}

export const subjects: Subject[] = [
  {
    id: "math",
    name: "Mathematics",
    description: "Algebra, Calculus, Geometry, and more.",
    icon: Calculator,
    color: "hsl(220, 90%, 60%)",
    gradient: "from-blue-500 to-cyan-500",
    welcomeMessage: "Hello! I'm your Math tutor. Need help with an equation or concept?"
  },
  {
    id: "science",
    name: "Science",
    description: "Physics, Chemistry, Biology, and Astronomy.",
    icon: FlaskConical,
    color: "hsl(150, 80%, 40%)",
    gradient: "from-emerald-500 to-green-500",
    welcomeMessage: "Greetings, young scientist! What hypothesis shall we explore today?"
  },
  {
    id: "history",
    name: "History",
    description: "World history, civilizations, and historical figures.",
    icon: Hourglass,
    color: "hsl(35, 90%, 50%)",
    gradient: "from-amber-500 to-orange-500",
    welcomeMessage: "Welcome to the archives. Which era or event would you like to discuss?"
  },
  {
    id: "literature",
    name: "Literature",
    description: "Analysis, poetry, writing, and classic texts.",
    icon: BookOpen,
    color: "hsl(340, 80%, 60%)",
    gradient: "from-rose-500 to-pink-500",
    welcomeMessage: "A pleasure. Are we analyzing a text or crafting a story today?"
  },
  {
    id: "cs",
    name: "Computer Science",
    description: "Programming, algorithms, and systems.",
    icon: Terminal,
    color: "hsl(270, 80%, 60%)",
    gradient: "from-purple-500 to-violet-500",
    welcomeMessage: "System online. Ready to debug code or explain algorithms."
  },
  {
    id: "art",
    name: "Art & Design",
    description: "Theory, history, techniques, and creativity.",
    icon: Palette,
    color: "hsl(320, 80%, 60%)",
    gradient: "from-fuchsia-500 to-pink-500",
    welcomeMessage: "Creativity awaits! What masterpiece are you working on?"
  },
  {
    id: "philosophy",
    name: "Philosophy",
    description: "Logic, ethics, metaphysics, and reasoning.",
    icon: Lightbulb,
    color: "hsl(50, 90%, 50%)",
    gradient: "from-yellow-400 to-amber-400",
    welcomeMessage: "Let us ponder the big questions. What is on your mind?"
  },
  {
    id: "general",
    name: "General Knowledge",
    description: "Trivia, facts, and everyday questions.",
    icon: Brain,
    color: "hsl(180, 80%, 40%)",
    gradient: "from-teal-500 to-cyan-500",
    welcomeMessage: "I'm ready for anything! Ask me about any topic."
  }
];
