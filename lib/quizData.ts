import { QuizQuestion } from "./types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question: "Teamwork or Solo?",
    options: [
      { label: "Teamwork", value: "teamwork" },
      { label: "Solo Flight", value: "solo" },
    ],
  },
  {
    id: "q2",
    question: "Chaos or Structure?",
    options: [
      { label: "Thrive in Chaos", value: "chaos" },
      { label: "Love Structure", value: "structure" },
    ],
  },
  {
    id: "q3",
    question: "Do you prefer trying new ideas or proven methods?",
    options: [
      { label: "New Ideas", value: "innovative" },
      { label: "Proven Methods", value: "practical" },
    ],
  },
  {
    id: "q4",
    question: "What's your relationship with deadlines?",
    options: [
      { label: "Last Minute Rush", value: "spontaneous" },
      { label: "Well Ahead of Time", value: "planner" },
    ],
  },
  {
    id: "q5",
    question: "What's your feedback style?",
    options: [
      { label: "Direct & Honest", value: "direct" },
      { label: "Gentle & Diplomatic", value: "diplomatic" },
    ],
  },
  {
    id: "q6",
    question: "Where do you get more energy from at work?",
    options: [
      { label: "Big Picture Thinking", value: "visionary" },
      { label: "Perfecting the Details", value: "detail-oriented" },
    ],
  },
];