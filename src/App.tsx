import React, { useState } from 'react';
import { BookOpen, Network, Shield } from 'lucide-react';
import DataValidationQuiz from '../data_validation_quiz.tsx';
import NetworkTechnologiesQuiz from '../network_technologies_quiz.tsx';
import CybersecurityQuiz from '../cybersecurity_quiz.tsx';

type QuizType = 'data-validation' | 'network-technologies' | 'cybersecurity';

interface QuizOption {
  id: QuizType;
  title: string;
  titleGa: string;
  description: string;
  descriptionGa: string;
  icon: React.ReactNode;
  component: React.ComponentType;
}

const App = () => {
  const [selectedQuiz, setSelectedQuiz] = useState<QuizType | null>(null);
  const [language, setLanguage] = useState<'en' | 'ga'>('en');

  const quizzes: QuizOption[] = [
    {
      id: 'data-validation',
      title: 'Data Validation Quiz',
      titleGa: 'Tráth na gCeist ar Bhailíochtú Sonraí',
      description: 'Test your knowledge of presence, length, type, format, and range checks',
      descriptionGa: 'Tástáil do chuid eolais ar sheiceálacha láithreachta, faid, cineál, formáid agus raoin',
      icon: <BookOpen className="w-12 h-12" />,
      component: DataValidationQuiz
    },
    {
      id: 'network-technologies',
      title: 'Network Technologies Quiz',
      titleGa: 'Tráth na gCeist ar Theicneolaíochtaí Líonra',
      description: 'Test your knowledge of network topologies, acronyms, technologies, and resources',
      descriptionGa: 'Tástáil do chuid eolais ar thoipeolaíochtaí líonra, acrainmneacha, teicneolaíochtaí agus acmhainní',
      icon: <Network className="w-12 h-12" />,
      component: NetworkTechnologiesQuiz
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity Quiz',
      titleGa: 'Tráth na gCeist ar Chibearshlándáil',
      description: 'Test your knowledge of cyber crimes and malware threats',
      descriptionGa: 'Tástáil do chuid eolais ar choireanna cibearshlándála agus bagairtí malware',
      icon: <Shield className="w-12 h-12" />,
      component: CybersecurityQuiz
    }
  ];

  if (selectedQuiz) {
    const quiz = quizzes.find(q => q.id === selectedQuiz);
    if (quiz) {
      const QuizComponent = quiz.component;
      return (
        <div>
          <div className="bg-indigo-600 text-white p-4 shadow-md">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
              <button
                onClick={() => setSelectedQuiz(null)}
                className="px-4 py-2 bg-white text-indigo-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
              >
                ← {language === 'en' ? 'Back to Quiz Selection' : 'Ar Ais go Roghnú Tráth'}
              </button>
            </div>
          </div>
          <QuizComponent />
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ga' : 'en')}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
            >
              {language === 'en' ? 'Gaeilge' : 'English'}
            </button>
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            {language === 'en' ? 'Quiz Selection' : 'Roghnú Tráth'}
          </h1>
          <p className="text-xl text-gray-600">
            {language === 'en'
              ? 'Choose a quiz to test your knowledge'
              : 'Roghnaigh tráth chun do chuid eolais a thástáil'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              onClick={() => setSelectedQuiz(quiz.id)}
              className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="text-indigo-600 mb-4">
                  {quiz.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  {language === 'en' ? quiz.title : quiz.titleGa}
                </h2>
                <p className="text-gray-600 mb-6">
                  {language === 'en' ? quiz.description : quiz.descriptionGa}
                </p>
                <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
                  {language === 'en' ? 'Start Quiz' : 'Tosaigh an Tráth'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
