/**
 * Quiz Template System
 *
 * This file provides a template and type definitions for creating new quizzes.
 * Use this as a reference when building new quiz components.
 */

// ============================================================================
// CORE TYPES
// ============================================================================

/**
 * Supported languages for quiz content
 */
export type Language = 'en' | 'ga';

/**
 * Question structure - adapt the Category type for your quiz topic
 */
export interface Question<Category extends string = string> {
  id: number;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correct: number; // Index of correct option (0-based)
  category: Category;
}

/**
 * Translation structure for UI elements
 * Extend this interface with any additional UI text your quiz needs
 */
export interface BaseTranslation {
  title: string;
  subtitle: string;
  yourScore: string;
  resetQuiz: string;
  submitAnswers: string;
  answerMore: string;
  moreQuestions: string;
  moreQuestionsPlural: string;
  showOptions: string;
  keyConcepts: string;
  conceptsTitle: string;
  concepts: Record<string, string>;
}

/**
 * Category descriptor for displaying category information
 */
export interface CategoryDescriptor {
  name: string;
  description: string;
  badgeColor: {
    bg: string;  // e.g., 'bg-blue-100'
    text: string; // e.g., 'text-blue-800'
  };
  image?: string; // Optional image URL or placeholder
}

// ============================================================================
// TEMPLATE STRUCTURE
// ============================================================================

/**
 * Step-by-step guide to creating a new quiz:
 *
 * 1. DEFINE YOUR CATEGORIES
 *    - Create a type union of your category names
 *    - Example: type MyCategory = 'topic1' | 'topic2' | 'topic3';
 *
 * 2. CREATE TRANSLATION INTERFACE
 *    - Extend BaseTranslation with category names and descriptions
 *    - Add any quiz-specific UI text
 *
 * 3. BUILD QUESTION ARRAY
 *    - Create Question<MyCategory>[] array
 *    - Aim for 10 questions per category for balance
 *    - Include both English and Irish translations
 *
 * 4. IMPLEMENT QUIZ COMPONENT
 *    - Copy structure from data_validation_quiz.tsx or network_technologies_quiz.tsx
 *    - Update category types and translations
 *    - Customize category badges and colors
 *
 * 5. ADD TO APP.TSX
 *    - Import your new quiz component
 *    - Add to the quizzes array with title, description, and icon
 */

// ============================================================================
// EXAMPLE IMPLEMENTATION
// ============================================================================

/**
 * Example: Creating a new "Programming Concepts" quiz
 */

// Step 1: Define categories
type ProgrammingCategory = 'variables' | 'loops' | 'functions' | 'arrays';

// Step 2: Create translation interface
interface ProgrammingTranslation extends BaseTranslation {
  variables: string;
  variablesDesc: string;
  loops: string;
  loopsDesc: string;
  functions: string;
  functionsDesc: string;
  arrays: string;
  arraysDesc: string;
}

// Step 3: Example translations
const exampleTranslations: Record<Language, ProgrammingTranslation> = {
  en: {
    title: "Programming Concepts Quiz",
    subtitle: "Test your knowledge of variables, loops, functions, and arrays",
    yourScore: "Your Score",
    resetQuiz: "Reset Quiz",
    submitAnswers: "Submit Answers",
    answerMore: "Answer",
    moreQuestions: "more question",
    moreQuestionsPlural: "more questions",
    variables: "Variables",
    variablesDesc: "Data storage",
    loops: "Loops",
    loopsDesc: "Repetition structures",
    functions: "Functions",
    functionsDesc: "Reusable code blocks",
    arrays: "Arrays",
    arraysDesc: "Data collections",
    showOptions: "Show Options",
    keyConcepts: "Key Concepts",
    conceptsTitle: "Key Concepts for this Question",
    concepts: {}
  },
  ga: {
    title: "Tráth na gCeist ar Choincheapa Ríomhchlárúcháin",
    subtitle: "Tástáil do chuid eolais ar athróga, lúba, feidhmeanna, agus eagair",
    yourScore: "Do Scór",
    resetQuiz: "Athshocraigh an Tráth",
    submitAnswers: "Cuir Freagraí Isteach",
    answerMore: "Freagair",
    moreQuestions: "ceist eile",
    moreQuestionsPlural: "ceist eile",
    variables: "Athróga",
    variablesDesc: "Stóráil sonraí",
    loops: "Lúba",
    loopsDesc: "Struchtúir athráite",
    functions: "Feidhmeanna",
    functionsDesc: "Bloic chóid in-athúsáidte",
    arrays: "Eagair",
    arraysDesc: "Bailiúcháin sonraí",
    showOptions: "Taispeáin Roghanna",
    keyConcepts: "Príomhchoincheapa",
    conceptsTitle: "Príomhchoincheapa don Cheist seo",
    concepts: {}
  }
};

// Step 4: Example question structure
const exampleQuestions: Question<ProgrammingCategory>[] = [
  {
    id: 1,
    question: {
      en: "What is a variable used for in programming?",
      ga: "Cad a úsáidtear athróg chuige sa ríomhchlárúchán?"
    },
    options: {
      en: ["To store data", "To loop code", "To create functions", "To print output"],
      ga: ["Chun sonraí a stóráil", "Chun cód a lúbadh", "Chun feidhmeanna a chruthú", "Chun aschur a phriontáil"]
    },
    correct: 0,
    category: "variables"
  }
  // ... add 9 more questions per category
];

// ============================================================================
// CATEGORY CONFIGURATION
// ============================================================================

/**
 * Define category descriptors with colors and descriptions
 */
const exampleCategories: Record<ProgrammingCategory, CategoryDescriptor> = {
  variables: {
    name: "Variables",
    description: "Store and manage data in your programs",
    badgeColor: { bg: 'bg-blue-100', text: 'text-blue-800' },
    image: '/images/variables-icon.svg'
  },
  loops: {
    name: "Loops",
    description: "Repeat code efficiently",
    badgeColor: { bg: 'bg-green-100', text: 'text-green-800' },
    image: '/images/loops-icon.svg'
  },
  functions: {
    name: "Functions",
    description: "Create reusable code blocks",
    badgeColor: { bg: 'bg-purple-100', text: 'text-purple-800' },
    image: '/images/functions-icon.svg'
  },
  arrays: {
    name: "Arrays",
    description: "Manage collections of data",
    badgeColor: { bg: 'bg-orange-100', text: 'text-orange-800' },
    image: '/images/arrays-icon.svg'
  }
};

// ============================================================================
// QUIZ COMPONENT TEMPLATE
// ============================================================================

/**
 * Copy this component structure to create a new quiz:
 *
 * ```tsx
 * import React, { useState } from 'react';
 * import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';
 *
 * const YourQuizName = () => {
 *   const [language, setLanguage] = useState<Language>('en');
 *   const [answers, setAnswers] = useState<Record<number, number>>({});
 *   const [submitted, setSubmitted] = useState(false);
 *   const [score, setScore] = useState(0);
 *   const [correctCount, setCorrectCount] = useState(0);
 *
 *   // Add your translations, questions, and categories here
 *
 *   const handleAnswer = (questionId: number, optionIndex: number) => {
 *     setAnswers({ ...answers, [questionId]: optionIndex });
 *   };
 *
 *   const handleSubmit = () => {
 *     let count = 0;
 *     questions.forEach(q => {
 *       if (answers[q.id] === q.correct) {
 *         count++;
 *       }
 *     });
 *     setCorrectCount(count);
 *     setScore(Math.round((count / questions.length) * 100));
 *     setSubmitted(true);
 *   };
 *
 *   const handleReset = () => {
 *     setAnswers({});
 *     setSubmitted(false);
 *     setScore(0);
 *     setCorrectCount(0);
 *   };
 *
 *   // Return JSX following the structure of existing quizzes
 * };
 *
 * export default YourQuizName;
 * ```
 */

// ============================================================================
// COLOR SCHEMES
// ============================================================================

/**
 * Recommended Tailwind color combinations for category badges
 */
export const colorSchemes = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
  green: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
  red: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
  pink: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-200' },
  indigo: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-200' },
  teal: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200' },
  cyan: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-200' },
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Calculate quiz statistics
 */
export const calculateScore = (
  answers: Record<number, number>,
  questions: Question[]
): { score: number; correctCount: number } => {
  let correctCount = 0;
  questions.forEach(q => {
    if (answers[q.id] === q.correct) {
      correctCount++;
    }
  });
  const score = Math.round((correctCount / questions.length) * 100);
  return { score, correctCount };
};

/**
 * Get category statistics
 */
export const getCategoryStats = (
  answers: Record<number, number>,
  questions: Question[],
  category: string
): { total: number; correct: number; percentage: number } => {
  const categoryQuestions = questions.filter(q => q.category === category);
  const total = categoryQuestions.length;
  const correct = categoryQuestions.filter(q => answers[q.id] === q.correct).length;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { total, correct, percentage };
};

export default {
  colorSchemes,
  calculateScore,
  getCategoryStats
};
