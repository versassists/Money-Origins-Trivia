export interface Question {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export type GameState = 'loading' | 'intro' | 'quiz' | 'post-answer' | 'results';

export type Confidence = 'Low' | 'Medium' | 'High';