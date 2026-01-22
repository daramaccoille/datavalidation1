import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'concepts' | 'algorithms' | 'methods';

interface Question {
    id: number;
    question: Record<Language, string>;
    options: Record<Language, string[]>;
    correct: number;
    category: Category;
}

type Translation = {
    title: string;
    subtitle: string;
    yourScore: string;
    resetQuiz: string;
    submitAnswers: string;
    answerMore: string;
    moreQuestions: string;
    moreQuestionsPlural: string;
    concepts: string;
    conceptsDesc: string;
    algorithms: string;
    algorithmsDesc: string;
    methods: string;
    methodsDesc: string;
    showOptions: string;
    keyConcepts: string;
    conceptsTitle: string;
    conceptsT: {
        concepts: string;
        algorithms: string;
        methods: string;
    };
};

const Unit4ComputationalThinkingQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Computational Thinking",
            subtitle: "Test your knowledge of abstraction, algorithms, and problem solving",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            answerMore: "Answer",
            moreQuestions: "more question",
            moreQuestionsPlural: "more questions",
            concepts: "Core Concepts",
            conceptsDesc: "Abstraction, Decomposition, Pattern Recognition",
            algorithms: "Algorithms",
            algorithmsDesc: "Sorting, Searching, Design",
            methods: "Methods",
            methodsDesc: "Flowcharts, Pseudo-code",
            showOptions: "Show Options",
            keyConcepts: "Key Concepts",
            conceptsTitle: "Key Concepts for this Question",
            conceptsT: {
                concepts: "Abstraction (Filtering details), Decomposition (Breaking down), Pattern Rec (Identifying trends)",
                algorithms: "Instructions for solution. Linear Search (Check all), Binary Search (Halve list), Bubble/Insertion Sort",
                methods: "Pseudo-code (English-like instructions), Flowcharts (Graphical symbols)"
            }
        },
        ga: {
            title: "Aonad 4: Smaointeoireacht Ríomhaireachtúil",
            subtitle: "Tástáil do chuid eolais ar astarraingt, halgartaim, agus réiteach fadhbanna",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            answerMore: "Freagair",
            moreQuestions: "ceist eile",
            moreQuestionsPlural: "ceist eile",
            concepts: "Príomhchoincheapa",
            conceptsDesc: "Astarraingt, Dí-chomhdhéanamh, Aithint Patrún",
            algorithms: "Algartaim",
            algorithmsDesc: "Sórtáil, Cuardach, Dearadh",
            methods: "Modhanna",
            methodsDesc: "Sreabhchairteacha, Bréagchód",
            showOptions: "Taispeáin Roghanna",
            keyConcepts: "Príomhchoincheapa",
            conceptsTitle: "Príomhchoincheapa don Cheist seo",
            conceptsT: {
                concepts: "Astarraingt (Scagadh sonraí), Dí-chomhdhéanamh (Briseadh síos), Aithint Patrún (Treochtaí a aithint)",
                algorithms: "Treoracha don réiteach. Cuardach Líneach (Seiceáil gach ceann), Cuardach Dénártha (Liosta a leathadh), Sórtáil Boilgeog/Ionsáite",
                methods: "Bréagchód (Treoracha cosúil le Béarla), Sreabhchairteacha (Siombailí grafacha)"
            }
        }
    };

    const questions: Question[] = [
        {
            id: 1,
            question: {
                en: "What is 'Abstraction'?",
                ga: "Cad atá i gceist le 'Astarraingt'?"
            },
            options: {
                en: ["Filtering out unnecessary details to focus on the essential problem", "Breaking a problem down into smaller parts", "Writing code in binary", "Recognizing patterns in data"],
                ga: ["Mionsonraí neamhriachtanacha a scagadh amach chun díriú ar an bhfadhb riachtanach", "Fadhb a bhriseadh síos i gcodanna níos lú", "Cód a scríobh i ndénártha", "Patrúin a aithint i sonraí"]
            },
            correct: 0,
            category: "concepts"
        },
        {
            id: 2,
            question: {
                en: "What process is defined as 'breaking a complex problem down into smaller, more manageable sub-problems'?",
                ga: "Cén próiseas a shainmhínítear mar 'fhadhb chasta a bhriseadh síos i bhfo-fhadhbanna níos lú is féidir a láimhseáil'?"
            },
            options: {
                en: ["Pattern Recognition", "Decomposition", "Abstraction", "Debugging"],
                ga: ["Aithint Patrún", "Dí-chomhdhéanamh", "Astarraingt", "Dífhabhtú"]
            },
            correct: 1,
            category: "concepts"
        },
        {
            id: 3,
            question: {
                en: "What is an 'Algorithm'?",
                ga: "Cad is 'Algartam' ann?"
            },
            options: {
                en: ["A specific type of computer chip", "A set of step-by-step instructions representing the solution to a problem", "An error in a program", "A programming language"],
                ga: ["Cineál sonrach slis ríomhaire", "Sraith treoracha céim ar chéim a léiríonn an réiteach ar fhadhb", "Earráid i gclár", "Teanga ríomhchlárúcháin"]
            },
            correct: 1,
            category: "algorithms"
        },
        {
            id: 4,
            question: {
                en: "In a 'Binary Search', what is the first step?",
                ga: "I 'gCuardach Dénártha', cad é an chéad chéim?"
            },
            options: {
                en: ["Check the first item", "Compare the target value to the mid-point of a sorted list", "Check the last item", "Sort the list randomly"],
                ga: ["Seiceáil an chéad mhír", "Cuir an spriocluach i gcomparáid le lárphointe liosta curtha in ord", "Seiceáil an mhír dheireanach", "Sórtáil an liosta go randamach"]
            },
            correct: 1,
            category: "algorithms"
        },
        {
            id: 5,
            question: {
                en: "What is 'Pseudo-code'?",
                ga: "Cad atá i gceist le 'Bréagchód'?"
            },
            options: {
                en: ["Code that cannot run", "English-like instructions using keywords/structures to represent a solution", "Binary code", "Hexadecimal representation"],
                ga: ["Cód nach féidir a rith", "Treoracha cosúil le Béarla ag úsáid eochairfhocail/struchtúir chun réiteach a léiriú", "Cód dénártha", "Léiriú heicsidheachúil"]
            },
            correct: 1,
            category: "methods"
        },
        {
            id: 6,
            question: {
                en: "How does 'Bubble Sort' work?",
                ga: "Conas a oibríonn 'Sórtáil Boilgeog'?"
            },
            options: {
                en: ["Repeatedly steps through list, swaps adjacent items if in wrong order", "Builds a sorted sub-list one item at a time", "Splits the list in half recursively", "Randomly shuffles data until sorted"],
                ga: ["Céimeanna arís agus arís eile tríd an liosta, a mhalartaíonn míreanna cóngaracha má tá siad san ord mícheart", "Tógann sé fo-liosta curtha in ord mír amháin ag an am", "Roinneann sé an liosta ina dhá leath go hathchúrsach", "Meascann sé sonraí go randamach go dtí go bhfuil siad curtha in ord"]
            },
            correct: 0,
            category: "algorithms"
        },
        {
            id: 7,
            question: {
                en: "What does a 'Flowchart' use to represent a solution?",
                ga: "Cad a úsáideann 'Sreabhchairt' chun réiteach a léiriú?"
            },
            options: {
                en: ["Audio descriptions", "Graphical symbols and flow lines", "Paragraphs of text", "Spreadsheet logic"],
                ga: ["Cur síos fuaime", "Siombailí grafacha agus línte sreafa", "Ailt téacs", "Loighic scarbhileoige"]
            },
            correct: 1,
            category: "methods"
        },
        {
            id: 8,
            question: {
                en: "What is 'Pattern Recognition'?",
                ga: "Cad atá i gceist le 'Aithint Patrún'?"
            },
            options: {
                en: ["Identifying trends and patterns in data", "Ignoring repeated data", "Deleting old files", "Scanning for viruses"],
                ga: ["Treochtaí agus patrúin a aithint i sonraí", "Neamhaird a dhéanamh ar shonraí arís agus arís eile", "Seanchomhaid a scriosadh", "Scanadh le haghaidh víris"]
            },
            correct: 0,
            category: "concepts"
        },
        {
            id: 9,
            question: {
                en: "Which search algorithm checks every data item in a list sequentially?",
                ga: "Cén t-algartam cuardaigh a sheiceálann gach mír sonraí i liosta go seicheamhach?"
            },
            options: {
                en: ["Binary Search", "Linear Search", "Bubble Search", "Merge Search"],
                ga: ["Cuardach Dénártha", "Cuardach Líneach", "Cuardach Boilgeog", "Cuardach Cumaisc"]
            },
            correct: 1,
            category: "algorithms"
        },
        {
            id: 10,
            question: {
                en: "What is 'Refining a solution'?",
                ga: "Cad atá i gceist le 'Réiteach a bheachtú'?"
            },
            options: {
                en: ["Deleting the solution", "Reviewing/changing design to meet requirements efficiently", "Writing the code immediately", "Making the code longer"],
                ga: ["An réiteach a scriosadh", "Athbhreithniú/athrú ar an dearadh chun riachtanais a chomhlíonadh go héifeachtach", "An cód a scríobh láithreach", "An cód a dhéanamh níos faide"]
            },
            correct: 1,
            category: "methods"
        }
    ];

    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [revealed, setRevealed] = useState<Set<number>>(new Set());
    const [showConcepts, setShowConcepts] = useState(true);

    const t = translations[language];

    const handleAnswer = (questionId: number, optionIndex: number) => {
        setAnswers({ ...answers, [questionId]: optionIndex });
    };

    const handleSubmit = () => {
        let count = 0;
        questions.forEach(q => {
            if (answers[q.id] === q.correct) {
                count++;
            }
        });
        setCorrectCount(count);
        setScore(Math.round((count / questions.length) * 100));
        setSubmitted(true);
    };

    const handleReset = () => {
        setAnswers({});
        setSubmitted(false);
        setScore(0);
        setCorrectCount(0);
        setRevealed(new Set());
        setShowConcepts(true);
    };

    const toggleReveal = (id: number) => {
        const newRevealed = new Set(revealed);
        if (newRevealed.has(id)) {
            newRevealed.delete(id);
        } else {
            newRevealed.add(id);
        }
        setRevealed(newRevealed);
    };

    const getCategoryColor = (category: Category) => {
        const colors = {
            concepts: 'bg-blue-100 text-blue-800',
            algorithms: 'bg-green-100 text-green-800',
            methods: 'bg-purple-100 text-purple-800'
        };
        return colors[category];
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <div className="mb-4">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2">
                                {t.title}
                            </h1>
                            <p className="text-gray-600 mb-6">
                                {t.subtitle}
                            </p>
                        </div>

                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 mb-6">
                            <button
                                onClick={() => setShowConcepts(!showConcepts)}
                                className="flex items-center justify-between w-full text-left"
                            >
                                <h2 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                                    <span className="text-2xl">🌐</span>
                                    {t.keyConcepts}
                                </h2>
                                {showConcepts ? <ChevronUp className="text-blue-600" /> : <ChevronDown className="text-blue-600" />}
                            </button>

                            {showConcepts && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                    {(Object.entries(t.conceptsT) as [string, string][]).map(([key, desc]) => (
                                        <div key={key} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-blue-400">
                                            <div className="font-bold text-gray-700 capitalize">
                                                {t[key as keyof typeof t.conceptsT] || key}
                                            </div>
                                            <div className="text-sm text-gray-600">{desc}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {!submitted && (
                            <div className="flex justify-end mb-4">
                                <button
                                    onClick={() => setLanguage(language === 'en' ? 'ga' : 'en')}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
                                >
                                    {language === 'en' ? 'Switch to Gaeilge' : 'Athraigh go Béarla'}
                                </button>
                            </div>
                        )}
                    </div>

                    {submitted && (
                        <div className={`p-4 rounded-lg mb-4 ${score >= 70 ? 'bg-green-100 border-2 border-green-300' : 'bg-yellow-100 border-2 border-yellow-300'}`}>
                            <div className="flex items-center justify-between">
                                <span className="text-lg font-semibold">
                                    {t.yourScore}: {score}% ({correctCount}/{questions.length})
                                </span>
                                <button
                                    onClick={handleReset}
                                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    <RotateCcw size={18} />
                                    {t.resetQuiz}
                                </button>
                            </div>
                        </div>
                    )}

                    {questions.map((q, index) => {
                        const isAnswered = answers[q.id] !== undefined;
                        const isCorrect = isAnswered && answers[q.id] === q.correct;
                        const isIncorrect = submitted && (!isAnswered || answers[q.id] !== q.correct);

                        return (
                            <div key={q.id} className={`rounded-lg p-6 mb-6 ${submitted && isIncorrect ? 'bg-red-50 border-2 border-red-200' : 'bg-gray-50'}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(q.category)} capitalize`}>
                                            {t[q.category]}
                                        </span>
                                        {submitted && isCorrect && (
                                            <CheckCircle className="w-5 h-5 text-green-600" />
                                        )}
                                        {submitted && isIncorrect && (
                                            <XCircle className="w-5 h-5 text-red-600" />
                                        )}
                                    </div>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                    {index + 1}. {q.question[language]}
                                </h3>
                                <div className="space-y-2">
                                    {!submitted && !revealed.has(q.id) ? (
                                        <button
                                            onClick={() => toggleReveal(q.id)}
                                            className="w-full py-8 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all flex flex-col items-center gap-2 group"
                                        >
                                            <Eye className="w-8 h-8 group-hover:scale-110 transition-transform" />
                                            <span className="font-semibold">{t.showOptions}</span>
                                        </button>
                                    ) : (
                                        <div className="animate-fadeIn">
                                            {q.options[language].map((option, optionIndex) => (
                                                <label key={optionIndex} className={`flex items-center gap-3 p-3 rounded-lg ${!submitted ? 'hover:bg-white cursor-pointer' : 'cursor-not-allowed'}`}>
                                                    <input
                                                        type="radio"
                                                        name={`question-${q.id}`}
                                                        checked={answers[q.id] === optionIndex}
                                                        onChange={() => !submitted && handleAnswer(q.id, optionIndex)}
                                                        disabled={submitted}
                                                        className="w-4 h-4 text-blue-600"
                                                    />
                                                    <span className="text-gray-700">{option}</span>
                                                    {submitted && answers[q.id] === optionIndex && (
                                                        <div className="ml-auto">
                                                            {answers[q.id] === q.correct ? (
                                                                <CheckCircle className="w-5 h-5 text-green-600" />
                                                            ) : (
                                                                <XCircle className="w-5 h-5 text-red-600" />
                                                            )}
                                                        </div>
                                                    )}
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    <div className="text-center mt-6">
                        <button
                            onClick={handleSubmit}
                            disabled={Object.keys(answers).length === 0}
                            className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold"
                        >
                            {t.submitAnswers}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Unit4ComputationalThinkingQuiz;
