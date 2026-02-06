
export interface ScienceCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  image: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ScienceFact {
  title: string;
  content: string;
  category: string;
}
