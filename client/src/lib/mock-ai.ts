import { Subject } from "./subjects";

interface Message {
  role: "user" | "ai";
  content: string;
}

export async function generateMockResponse(prompt: string, subject: Subject): Promise<string> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000));

  const lowerPrompt = prompt.toLowerCase();

  // Subject-specific logic
  if (subject.id === "math") {
    if (lowerPrompt.includes("solve") || lowerPrompt.includes("calc")) {
      return "Let's break this down step-by-step.\n\n1. First, we identify the variables.\n2. Apply the relevant formula.\n3. Simplify the expression.\n\nThe answer is derived through logical deduction.";
    }
    return `As a mathematics expert, I can help you with that. The concept of "${prompt}" is fundamental. In calculus, for instance...`;
  }

  if (subject.id === "science") {
    return `From a scientific perspective, "${prompt}" is fascinating. \n\nDid you know that in standard conditions, this phenomenon exhibits unique properties? Let's look at the data...`;
  }

  if (subject.id === "history") {
    return `Ah, "${prompt}". This reminds me of the events of the late 19th century. \n\nHistorically speaking, context is key. The primary sources suggest...`;
  }

  if (subject.id === "cs") {
    return "Here's a code snippet that might help:\n\n```javascript\nconst solution = () => {\n  console.log('Optimized!');\n}\n```\n\nMake sure to handle edge cases!";
  }

  // Default generic fallback
  const starters = [
    "That's an excellent question.",
    "Let's explore this together.",
    "Here is what you need to know about that.",
    "Interesting point. Consider this angle:",
  ];
  
  const randomStarter = starters[Math.floor(Math.random() * starters.length)];
  
  return `${randomStarter} \n\nRegarding **${subject.name}**, the topic of "${prompt}" is quite extensive. \n\n*   Point 1: Key concept\n*   Point 2: Application\n*   Point 3: Implication\n\nWould you like to go deeper?`;
}
