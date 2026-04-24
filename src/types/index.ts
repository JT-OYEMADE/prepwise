
export type LearningLevel = "beginner" | "intermediate" | "advanced" | "not-sure";

export type ExamBody =
  | "JAMB"
  | "WAEC"
  | "NECO"
  | "GCE"
  | "IELTS"
  | "TOEFL"
  | "SAT"
  | "ACT"
  | "GCSE"
  | "A-Levels"
  | "University";

export interface StudySetup {
  level: LearningLevel;
  examBody: ExamBody;
  subject: string;
  topic: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface MCQOption {
  label: "A" | "B" | "C" | "D";
  text: string;
}

export interface MCQQuestion {
  id: string;
  question: string;
  options: MCQOption[];
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface MCQResult {
  questionId: string;
  selectedAnswer: "A" | "B" | "C" | "D";
  isCorrect: boolean;
  timeTaken: number;
}

export interface GradingResult {
  score: number;
  maxScore: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  modelAnswer: string;
}

