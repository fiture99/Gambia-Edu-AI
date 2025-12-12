import { MOCK_QUIZ_QUESTIONS } from "./mockData";

export const MOCK_QUESTIONS_BY_SUBJECT: Record<string, typeof MOCK_QUIZ_QUESTIONS> = {
  "Mathematics": [
    { id: 1, question: "Solve for x: 3x - 7 = 8", correctAnswer: "x = 5", points: 2 },
    { id: 2, question: "Calculate the area of a circle with radius 7cm (use π = 22/7)", correctAnswer: "154 cm²", points: 3 },
    { id: 3, question: "What is the square root of 144?", correctAnswer: "12", points: 1 },
    { id: 4, question: "Simplify: 2(a + 3b) - 3(a - b)", correctAnswer: "-a + 9b", points: 3 },
    { id: 5, question: "Find the mean of: 5, 8, 12, 15, 10", correctAnswer: "10", points: 2 }
  ],
  "English Language": [
    { id: 1, question: "Identify the verb in this sentence: 'The cat sleeps on the mat.'", correctAnswer: "sleeps", points: 1 },
    { id: 2, question: "What is the past tense of 'run'?", correctAnswer: "ran", points: 1 },
    { id: 3, question: "Choose the correct homophone: 'I ___ the letter yesterday.' (sent/cent)", correctAnswer: "sent", points: 1 },
    { id: 4, question: "What figure of speech is: 'The wind whispered through the trees'?", correctAnswer: "Personification", points: 2 },
    { id: 5, question: "Correct the sentence: 'She don't like apples.'", correctAnswer: "She doesn't like apples.", points: 2 }
  ],
  "Biology": [
    { id: 1, question: "What is the powerhouse of the cell?", correctAnswer: "Mitochondria", points: 1 },
    { id: 2, question: "Name the process by which plants make their own food.", correctAnswer: "Photosynthesis", points: 1 },
    { id: 3, question: "Which blood cells carry oxygen?", correctAnswer: "Red blood cells", points: 1 },
    { id: 4, question: "What is the largest organ in the human body?", correctAnswer: "Skin", points: 1 },
    { id: 5, question: "Define osmosis.", correctAnswer: "Movement of water molecules from high to low concentration through a semi-permeable membrane.", points: 3 }
  ],
  "Chemistry": [
    { id: 1, question: "What is the chemical symbol for Gold?", correctAnswer: "Au", points: 1 },
    { id: 2, question: "What is the pH of pure water?", correctAnswer: "7", points: 1 },
    { id: 3, question: "Name the gas evolved when an acid reacts with a metal.", correctAnswer: "Hydrogen", points: 2 },
    { id: 4, question: "What is the atomic number of Carbon?", correctAnswer: "6", points: 1 },
    { id: 5, question: "State Boyle's Law.", correctAnswer: "Pressure is inversely proportional to volume at constant temperature.", points: 3 }
  ],
  "Physics": [
    { id: 1, question: "What is the SI unit of Force?", correctAnswer: "Newton (N)", points: 1 },
    { id: 2, question: "Define velocity.", correctAnswer: "Rate of change of displacement with time.", points: 2 },
    { id: 3, question: "State Newton's First Law of Motion.", correctAnswer: "An object remains at rest or uniform motion unless acted upon by an external force.", points: 3 },
    { id: 4, question: "What implies potential energy?", correctAnswer: "Height / Position", points: 1 },
    { id: 5, question: "Calculate power if work done is 100J in 5s.", correctAnswer: "20 Watts", points: 2 }
  ],
  "Social Studies": [
    { id: 1, question: "What is the capital of The Gambia?", correctAnswer: "Banjul", points: 1 },
    { id: 2, question: "Name one cash crop grown in The Gambia.", correctAnswer: "Groundnut", points: 1 },
    { id: 3, question: "Who is the head of the nuclear family?", correctAnswer: "Father", points: 1 },
    { id: 4, question: "Define socialization.", correctAnswer: "Process of learning the norms and values of society.", points: 2 },
    { id: 5, question: "What is the currency of The Gambia?", correctAnswer: "Dalasi", points: 1 }
  ],
  "Economics": [
    { id: 1, question: "Define 'Opportunity Cost'.", correctAnswer: "The value of the next best alternative forgone.", points: 2 },
    { id: 2, question: "What is the basic economic problem?", correctAnswer: "Scarcity", points: 1 },
    { id: 3, question: "Mention one factor of production.", correctAnswer: "Land / Labor / Capital / Entrepreneurship", points: 1 },
    { id: 4, question: "What happens to demand when price increases (ceteris paribus)?", correctAnswer: "Demand decreases", points: 1 },
    { id: 5, question: "Who is a consumer?", correctAnswer: "An individual who uses goods and services to satisfy wants.", points: 1 }
  ],
  "Geography": [
    { id: 1, question: "What is the largest continent?", correctAnswer: "Asia", points: 1 },
    { id: 2, question: "Name the instrument used to measure rainfall.", correctAnswer: "Rain gauge", points: 1 },
    { id: 3, question: "What causes day and night?", correctAnswer: "Rotation of the earth", points: 1 },
    { id: 4, question: "Which river is the longest in Africa?", correctAnswer: "River Nile", points: 1 },
    { id: 5, question: "Define 'weather'.", correctAnswer: "Atmospheric conditions of a place over a short period.", points: 2 }
  ],
  "Government": [
    { id: 1, question: "Define Democracy.", correctAnswer: "Government of the people, by the people, for the people.", points: 2 },
    { id: 2, question: "What is the supreme law of the land?", correctAnswer: "The Constitution", points: 1 },
    { id: 3, question: "Name the three arms of government.", correctAnswer: "Executive, Legislature, Judiciary", points: 2 },
    { id: 4, question: "Who is the head of the Executive in The Gambia?", correctAnswer: "The President", points: 1 },
    { id: 5, question: "What is franchise?", correctAnswer: "The right to vote.", points: 1 }
  ],
  "Agric Science": [
    { id: 1, question: "Define Agriculture.", correctAnswer: "Cultivation of crops and rearing of animals for man's use.", points: 2 },
    { id: 2, question: "Name one tool used for digging.", correctAnswer: "Spade / Hoe", points: 1 },
    { id: 3, question: "What is photosynthesis?", correctAnswer: "Process by which plants manufacture food.", points: 1 },
    { id: 4, question: "Mention a breed of cattle.", correctAnswer: "N'dama / Friesian", points: 1 },
    { id: 5, question: "What is soil erosion?", correctAnswer: "Washing away of topsoil.", points: 1 }
  ],
  "Visual Arts": [
    { id: 1, question: "What are the primary colors?", correctAnswer: "Red, Blue, Yellow", points: 2 },
    { id: 2, question: "Define 'Line'.", correctAnswer: "A point moving in space.", points: 1 },
    { id: 3, question: "Name one shading technique.", correctAnswer: "Hatching / Cross-hatching / Stippling", points: 1 },
    { id: 4, question: "What is a hue?", correctAnswer: "The name of a color.", points: 1 },
    { id: 5, question: "Who is a sculptor?", correctAnswer: "Artist who makes sculptures.", points: 1 }
  ],
  "Home Management": [
    { id: 1, question: "What is a balanced diet?", correctAnswer: "Diet containing all food nutrients in right proportions.", points: 2 },
    { id: 2, question: "Name one method of cooking.", correctAnswer: "Boiling / Frying / Baking", points: 1 },
    { id: 3, question: "What is puberty?", correctAnswer: "Period of sexual maturation.", points: 1 },
    { id: 4, question: "Mention a cleaning agent.", correctAnswer: "Soap / Detergent", points: 1 },
    { id: 5, question: "Why do we preserve food?", correctAnswer: "To prevent spoilage / For future use.", points: 1 }
  ],
  "ICT": [
    { id: 1, question: "What does CPU stand for?", correctAnswer: "Central Processing Unit", points: 1 },
    { id: 2, question: "Is a keyboard an input or output device?", correctAnswer: "Input device", points: 1 },
    { id: 3, question: "What is the brain of the computer?", correctAnswer: "CPU", points: 1 },
    { id: 4, question: "Define 'Hardware'.", correctAnswer: "Physical components of a computer.", points: 1 },
    { id: 5, question: "Give an example of an Operating System.", correctAnswer: "Windows / Linux / macOS", points: 1 }
  ]
};
