// Ek quiz question ka structure
export interface QuizOption {
  label: string;      // button pe dikhne wala text, jaise "Teamwork"
  value: string;      // Gemini ko bhejne wali value, jaise "teamwork"
}

export interface QuizQuestion {
  id: string;             // unique id, jaise "q1"
  question: string;       // "Teamwork ya Solo?"
  options: QuizOption[];  // clickable choices
}

// User ke saare answers ka collection (quiz complete hone ke baad)
export interface QuizAnswers {
  [questionId: string]: string; // { q1: "teamwork", q2: "chaos", ... }
}

// Gemini API se wapas aane wala structured result
export interface AuraResult {
  archetype: string;        // jaise "The Strategic Innovator"
  description: string;      // 1-2 line summary
  traits: string[];         // jaise ["Analytical", "Collaborative", "Bold"]
  colorPalette: {
    primary: string;        // hex code, jaise "#7C3AED"
    secondary: string;
    glow: string;
  };
  animationStyle: "calm" | "energetic" | "sharp" | "flowing"; // orb movement type
}