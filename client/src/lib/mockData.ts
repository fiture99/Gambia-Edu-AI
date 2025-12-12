export const STUDENTS = [
  { id: 1, name: "Fatou Jallow", grade: "A", attendance: "98%", avatar: "FJ" },
  { id: 2, name: "Lamin Touray", grade: "B+", attendance: "92%", avatar: "LT" },
  { id: 3, name: "Mariama Ceesay", grade: "A-", attendance: "95%", avatar: "MC" },
  { id: 4, name: "Ebrima Sowe", grade: "C+", attendance: "85%", avatar: "ES" },
  { id: 5, name: "Awa Bah", grade: "B", attendance: "90%", avatar: "AB" },
];

export const QUIZZES = [
  { 
    id: 1, 
    title: "Basic Algebra", 
    subject: "Mathematics", 
    grade: "Grade 9", 
    date: "2024-10-15", 
    status: "Completed",
    avgScore: 82 
  },
  { 
    id: 2, 
    title: "African Geography", 
    subject: "Social Studies", 
    grade: "Grade 8", 
    date: "2024-10-18", 
    status: "Active",
    avgScore: 0 
  },
  { 
    id: 3, 
    title: "Photosynthesis", 
    subject: "Science", 
    grade: "Grade 9", 
    date: "2024-10-20", 
    status: "Draft",
    avgScore: 0 
  },
];

export const RECENT_ACTIVITY = [
  { id: 1, type: "submission", text: "Fatou Jallow submitted 'Basic Algebra'", time: "10m ago" },
  { id: 2, type: "quiz_gen", text: "Generated quiz for 'African Geography'", time: "2h ago" },
  { id: 3, type: "alert", text: "3 students missed 'Science' homework", time: "5h ago" },
];

export const SUBJECTS = [
  "Mathematics", 
  "English Language", 
  "Biology", 
  "Chemistry", 
  "Physics", 
  "Economics", 
  "Geography", 
  "Government", 
  "Agric Science", 
  "Visual Arts", 
  "Home Management", 
  "ICT"
];
export const GRADES = ["Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"];

export const MOCK_QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is the capital city of The Gambia?",
    correctAnswer: "Banjul",
    points: 2
  },
  {
    id: 2,
    question: "Name the longest river in West Africa.",
    correctAnswer: "Niger River",
    points: 2
  },
  {
    id: 3,
    question: "Solve for x: 2x + 4 = 10",
    correctAnswer: "3",
    points: 3
  }
];

export const MOCK_STUDENT_ANSWERS = [
  {
    studentId: 1,
    studentName: "Fatou Jallow",
    answers: [
      { questionId: 1, answer: "Banjul", aiScore: 2, confidence: 0.99 },
      { questionId: 2, answer: "The River Gambia", aiScore: 0, confidence: 0.8 }, 
      { questionId: 3, answer: "3", aiScore: 3, confidence: 1.0 }
    ]
  },
  {
    studentId: 2,
    studentName: "Lamin Touray",
    answers: [
      { questionId: 1, answer: "Serrekunda", aiScore: 0, confidence: 0.9 },
      { questionId: 2, answer: "Niger River", aiScore: 2, confidence: 0.95 }, 
      { questionId: 3, answer: "x=3", aiScore: 3, confidence: 0.9 }
    ]
  }
];
