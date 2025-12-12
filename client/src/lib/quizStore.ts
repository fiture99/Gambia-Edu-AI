import { QUIZZES } from "./mockData";

export interface Quiz {
  id: number;
  title: string;
  subject: string;
  grade: string;
  date: string;
  status: string;
  avgScore: number;
  questions?: any[];
}

// Key for localStorage
const STORAGE_KEY = 'classroom_ai_quizzes';

export function getQuizzes(): Quiz[] {
  // Get local quizzes
  const local = localStorage.getItem(STORAGE_KEY);
  const localQuizzes = local ? JSON.parse(local) : [];
  
  // Combine with mock data (filtering out duplicates if any)
  return [...localQuizzes, ...QUIZZES];
}

export function getQuizById(id: number): Quiz | undefined {
  const quizzes = getQuizzes();
  return quizzes.find(q => q.id === id);
}

export function saveQuiz(quiz: Omit<Quiz, "id">): number {
  const local = localStorage.getItem(STORAGE_KEY);
  const localQuizzes: Quiz[] = local ? JSON.parse(local) : [];
  
  // Generate a random ID > 100 to avoid conflict with mocks
  const newId = Math.floor(Math.random() * 1000) + 100;
  
  const newQuiz = { ...quiz, id: newId };
  localQuizzes.unshift(newQuiz); // Add to top
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(localQuizzes));
  return newId;
}
