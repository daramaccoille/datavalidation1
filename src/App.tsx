import React, { useState } from 'react';
import { BookOpen, Network, Shield, Layout, Cpu, Database, Code, AlertTriangle, CheckSquare, Table, Terminal, Calculator, FileCode } from 'lucide-react';
import DataValidationQuiz from '../data_validation_quiz.tsx';
import NetworkTechnologiesQuiz from '../network_technologies_quiz.tsx';
import CybersecurityQuiz from '../cybersecurity_quiz.tsx';
import Unit4DevelopmentDesignQuiz from './unit4_development_design_quiz.tsx';
import Unit4ComputationalThinkingQuiz from './unit4_computational_thinking_quiz.tsx';
import Unit4DataRepresentationQuiz from './unit4_data_representation_quiz.tsx';
import Unit4ProgrammingConstructsQuiz from './unit4_programming_constructs_quiz.tsx';
import Unit4ErrorsQuiz from './unit4_errors_quiz.tsx';
import Unit4TestingQuiz from './unit4_testing_quiz.tsx';
import Unit4TruthTablesQuiz from './unit4_truth_tables_quiz.tsx';
import Unit4AlgorithmTraceQuiz from './unit4_algorithm_trace_quiz.tsx';
import Unit4NumberSystemsQuiz from './unit4_number_systems_quiz.tsx';
import Unit4ClozeQuiz from './unit4_cloze_quiz.tsx';

type QuizType = 'data-validation' | 'network-technologies' | 'cybersecurity' | 'unit4-development' | 'unit4-computational' | 'unit4-data' | 'unit4-constructs' | 'unit4-errors' | 'unit4-testing' | 'unit4-truthtables' | 'unit4-algorithm' | 'unit4-numbers' | 'unit4-cloze';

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
    },
    {
      id: 'unit4-development',
      title: 'Unit 4: Development & Design',
      titleGa: 'Aonad 4: Forbairt & Dearadh',
      description: 'Agile vs Traditional models, Requirements, and UI Design',
      descriptionGa: 'Múnlaí Agile vs Traidisiúnta, Riachtanais, agus Dearadh Chomhéadain',
      icon: <Layout className="w-12 h-12" />,
      component: Unit4DevelopmentDesignQuiz
    },
    {
      id: 'unit4-computational',
      title: 'Unit 4: Computational Thinking',
      titleGa: 'Aonad 4: Smaointeoireacht Ríomhaireachtúil',
      description: 'Decomposition, Abstraction, Patterns, and Algorithms',
      descriptionGa: 'Dí-chomhdhéanamh, Astarraingt, Patrúin, agus Algartaim',
      icon: <Cpu className="w-12 h-12" />,
      component: Unit4ComputationalThinkingQuiz
    },
    {
      id: 'unit4-data',
      title: 'Unit 4: Data Representation',
      titleGa: 'Aonad 4: Léiriú Sonraí',
      description: 'Binary, Hexadecimal, ASCII, Unicode, and Validation',
      descriptionGa: 'Dénártha, Heicsidheachúil, ASCII, Unicode, agus Bailíochtú',
      icon: <Database className="w-12 h-12" />,
      component: Unit4DataRepresentationQuiz
    },
    {
      id: 'unit4-constructs',
      title: 'Unit 4: Programming Constructs',
      titleGa: 'Aonad 4: Struchtúir Ríomhchlárúcháin',
      description: 'Sequence, Selection, Iteration, and OOP concepts',
      descriptionGa: 'Seicheamh, Roghnú, Atriall, agus coincheapa OOP',
      icon: <Code className="w-12 h-12" />,
      component: Unit4ProgrammingConstructsQuiz
    },
    {
      id: 'unit4-errors',
      title: 'Unit 4: Errors',
      titleGa: 'Aonad 4: Earráidí',
      description: 'Taxonomy of errors: Syntax, Logic, and Execution',
      descriptionGa: 'Tacsanomaíocht earráidí: Comhréir, Loighic, agus Forghníomhú',
      icon: <AlertTriangle className="w-12 h-12" />,
      component: Unit4ErrorsQuiz
    },
    {
      id: 'unit4-testing',
      title: 'Unit 4: Testing',
      titleGa: 'Aonad 4: Tástáil',
      description: 'Testing methods, levels, and data types',
      descriptionGa: 'Modhanna tástála, leibhéil, agus cineálacha sonraí',
      icon: <CheckSquare className="w-12 h-12" />,
      component: Unit4TestingQuiz
    },
    {
      id: 'unit4-truthtables',
      title: 'Unit 4: Truth Tables',
      titleGa: 'Aonad 4: Táblaí Fírinne',
      description: 'Complete the truth tables for logic gates (AND, OR, NOT)',
      descriptionGa: 'Líon na táblaí fírinne le haghaidh geataí loighce (AND, OR, NOT)',
      icon: <Table className="w-12 h-12" />,
      component: Unit4TruthTablesQuiz
    },
    {
      id: 'unit4-algorithm',
      title: 'Unit 4: Algorithm Trace',
      titleGa: 'Aonad 4: Rianú Algartam',
      description: 'Execute and trace algorithms: FOR, DO...WHILE, IF...ELSE',
      descriptionGa: 'Algartaim a fhorghníomhú agus a rianú: FOR, DO...WHILE, IF...ELSE',
      icon: <Terminal className="w-12 h-12" />,
      component: Unit4AlgorithmTraceQuiz
    },
    {
      id: 'unit4-numbers',
      title: 'Unit 4: Number Systems',
      titleGa: 'Aonad 4: Córais Uimhreacha',
      description: 'Hex, Binary, Decimal conversions and Overflow',
      descriptionGa: 'Tiontaithe Heics, Dénártha, Deachúlacha agus Tharshreabhadh',
      icon: <Calculator className="w-12 h-12" />,
      component: Unit4NumberSystemsQuiz
    },
    {
      id: 'unit4-cloze',
      title: 'Unit 4: Algorithm Correction',
      titleGa: 'Aonad 4: Ceartú Algartam',
      description: 'Fill in the blanks to complete algorithms (e.g. RentTents, Tickets)',
      descriptionGa: 'Líon na bearnaí chun algartaim a chomhlánú (m.sh. RentTents, Ticéid)',
      icon: <FileCode className="w-12 h-12" />,
      component: Unit4ClozeQuiz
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
