export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
}

export interface Answer {
  questionId: number;
  selectedOption: string;
}
