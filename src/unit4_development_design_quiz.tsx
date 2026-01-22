import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'methodologies' | 'requirements' | 'tools';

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
    methodologies: string;
    methodologiesDesc: string;
    requirements: string;
    requirementsDesc: string;
    tools: string;
    toolsDesc: string;
    showOptions: string;
    keyConcepts: string;
    conceptsTitle: string;
    concepts: {
        methodologies: string;
        requirements: string;
        tools: string;
    };
};

const Unit4DevelopmentDesignQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Development & Design",
            subtitle: "Test your knowledge of development models, requirements, and design tools",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            answerMore: "Answer",
            moreQuestions: "more question",
            moreQuestionsPlural: "more questions",
            methodologies: "Methodologies",
            methodologiesDesc: "Agile, Traditional, Processes",
            requirements: "Requirements",
            requirementsDesc: "User, Functional, Non-functional",
            tools: "Tools & Environment",
            toolsDesc: "IDE, UI, Evaluation",
            showOptions: "Show Options",
            keyConcepts: "Key Concepts",
            conceptsTitle: "Key Concepts for this Question",
            concepts: {
                methodologies: "Agile (Iterative, specific sections), Traditional (Sequential: Analysis -> Design -> Implementation -> Testing -> Maintenance)",
                requirements: "Functional (What it does), Non-functional (How it performs), User (Expectations), Data (Input/Output)",
                tools: "SDE/IDE (Integrated tools), UI (Interaction pointers), Evaluation (Reviewing against requirements)"
            }
        },
        ga: {
            title: "Aonad 4: Forbairt & Dearadh",
            subtitle: "Tástáil do chuid eolais ar mhúnlaí forbartha, riachtanais, agus uirlisí deartha",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            answerMore: "Freagair",
            moreQuestions: "ceist eile",
            moreQuestionsPlural: "ceist eile",
            methodologies: "Modheolaíochtaí",
            methodologiesDesc: "Agile, Traidisiúnta, Próisis",
            requirements: "Riachtanais",
            requirementsDesc: "Úsáideoir, Feidhmiúil, Neamhfheidhmiúil",
            tools: "Uirlisí & Timpeallacht",
            toolsDesc: "IDE, Chomhéadain, Meastóireacht",
            showOptions: "Taispeáin Roghanna",
            keyConcepts: "Príomhchoincheapa",
            conceptsTitle: "Príomhchoincheapa don Cheist seo",
            concepts: {
                methodologies: "Agile (Atriallach, rannóga beaga), Traidisiúnta (Seicheamhach: Anailís -> Dearadh -> Cur i bhfeidhm -> Tástáil -> Cothabháil)",
                requirements: "Feidhmiúil (Cad a dhéanann sé), Neamhfheidhmiúil (Conas a fheidhmíonn sé), Úsáideoir (Ionchais), Sonraí (Ionchur/Aschur)",
                tools: "SDE/IDE (Uirlisí comhtháite), UI (Pointí idirghníomhaíochta), Meastóireacht (Athbhreithniú i gcoinne riachtanas)"
            }
        }
    };

    const questions: Question[] = [
        {
            id: 1,
            question: {
                en: "What describes the 'Agile model' of development?",
                ga: "Cad a dhéanann cur síos ar an 'múnla Agile' forbartha?"
            },
            options: {
                en: ["A linear, sequential process", "Small sections designed/tested/reviewed iteratively", "Testing only happens at the end", "No user feedback is required"],
                ga: ["Próiseas líneach, seicheamhach", "Rannóga beaga deartha/tástáilte/athbhreithnithe go hatriallach", "Ní tharlaíonn tástáil ach ag an deireadh", "Níl aon aiseolas ón úsáideoir ag teastáil"]
            },
            correct: 1,
            category: "methodologies"
        },
        {
            id: 2,
            question: {
                en: "Which represents the correct sequence of the Traditional Development Model?",
                ga: "Cé acu a léiríonn an t-ord ceart den Mhúnla Forbartha Traidisiúnta?"
            },
            options: {
                en: ["Design, Analysis, Testing, Implementation", "Analysis, Design, Implementation, Testing, Maintenance", "Testing, Design, Analysis, Maintenance", "Implementation, Analysis, Design, Testing"],
                ga: ["Dearadh, Anailís, Tástáil, Cur i bhfeidhm", "Anailís, Dearadh, Cur i bhfeidhm, Tástáil, Cothabháil", "Tástáil, Dearadh, Anailís, Cothabháil", "Cur i bhfeidhm, Anailís, Dearadh, Tástáil"]
            },
            correct: 1,
            category: "methodologies"
        },
        {
            id: 3,
            question: {
                en: "What is a 'Functional Requirement'?",
                ga: "Cad atá i gceist le 'Riachtanas Feidhmiúil'?"
            },
            options: {
                en: ["Describes performance or stability", "Describes specific tasks the system must do", "Describes the cost of the project", "Describes the legal requirements"],
                ga: ["Déanann cur síos ar fheidhmíocht nó cobhsaíocht", "Déanann cur síos ar thascanna sonracha nach mór don chóras a dhéanamh", "Déanann cur síos ar chostas an tionscadail", "Déanann cur síos ar na riachtanais dhlíthiúla"]
            },
            correct: 1,
            category: "requirements"
        },
        {
            id: 4,
            question: {
                en: "What corresponds to a 'Non-functional Requirement'?",
                ga: "Cad a fhreagraíonn do 'Riachtanas Neamhfheidhmiúil'?"
            },
            options: {
                en: ["System calculates VAT correctly", "System allows user login", "System response time is under 2 seconds", "System prints a receipt"],
                ga: ["Ríomhann an córas CBL i gceart", "Ligeann an córas logáil isteach úsáideora", "Tá am freagartha an chórais faoi 2 soicind", "Priontálann an córas admháil"]
            },
            correct: 2,
            category: "requirements"
        },
        {
            id: 5,
            question: {
                en: "What is the purpose of a Software Development Environment (SDE)?",
                ga: "Cad é cuspóir Timpeallacht Forbartha Bogearraí (SDE)?"
            },
            options: {
                en: ["To maximize electricity usage", "To provide integrated tools for building applications", "To replace the operating system", "To strictly design graphics"],
                ga: ["Chun úsáid leictreachais a uasmhéadú", "Chun uirlisí comhtháite a sholáthar chun feidhmchláir a thógáil", "Chun an córas oibriúcháin a athsholáthar", "Chun grafaicí a dhearadh go docht"]
            },
            correct: 1,
            category: "tools"
        },
        {
            id: 6,
            question: {
                en: "What defines 'Data requirements'?",
                ga: "Cad a shainíonn 'Riachtanais sonraí'?"
            },
            options: {
                en: ["The network speed needed", "The input, output, and temporary stored values", "The backup power supply", "The user's password"],
                ga: ["An luas líonra a theastaíonn", "An t-ionchur, an t-aschur, agus na luachanna stóráilte go sealadach", "An soláthar cumhachta cúltaca", "Pasfhocal an úsáideora"]
            },
            correct: 1,
            category: "requirements"
        },
        {
            id: 7,
            question: {
                en: "What is 'Evaluation' in the system lifecycle?",
                ga: "Cad é 'Meastóireacht' i saolré an chórais?"
            },
            options: {
                en: ["Continuous activity ensuring system meets user requirements", "Only executed after the system is retired", "Writing the code", "Installing the software"],
                ga: ["Gníomhaíocht leanúnach ag cinntiú go gcomhlíonann an córas riachtanais an úsáideora", "Ní dhéantar é ach tar éis don chóras a bheith ar scor", "Scríobh an chóid", "Na bogearraí a shuiteáil"]
            },
            correct: 0,
            category: "tools"
        },
        {
            id: 8,
            question: {
                en: "What constitutes the 'User Interface'?",
                ga: "Cad a chomhdhéanann an 'Comhéadan Úsáideora'?"
            },
            options: {
                en: ["The internal wiring", "Any part of the system the user interacts with (forms, buttons)", "The database server", "The programming code"],
                ga: ["An sreangú inmheánach", "Aon chuid den chóras a n-idirghníomhaíonn an t-úsáideoir leis (foirmeacha, cnaipí)", "An freastalaí bunachar sonraí", "An cód ríomhchlárúcháin"]
            },
            correct: 1,
            category: "tools"
        },
        {
            id: 9,
            question: {
                en: "What are 'User Requirements'?",
                ga: "Cad iad 'Riachtanais Úsáideora'?"
            },
            options: {
                en: ["Document detailing what the end user expects the system to do", "The hardware specs of user's PC", "The list of developers on the team", "The cost breakdown"],
                ga: ["Doiciméad ina sonraítear cad a bhfuil súil ag an úsáideoir deiridh go ndéanfaidh an córas", "Sonraíochtaí crua-earraí ríomhaire an úsáideora", "Liosta na bhforbróirí ar an bhfoireann", "Miondealú an chostais"]
            },
            correct: 0,
            category: "requirements"
        },
        {
            id: 10,
            question: {
                en: "What is a main characteristic of the 'Traditional development model'?",
                ga: "Cad é príomhthréith den 'Mhúnla forbartha traidisiúnta'?"
            },
            options: {
                en: ["It is circular and never ends", "It follows a rigid sequential set of steps", "It focuses on small code sprints", "It skips testing until the very end"],
                ga: ["Tá sé ciorclach agus ní chríochnaíonn sé choíche", "Leanann sé sraith docht céimeanna seicheamhach", "Díríonn sé ar sprints beaga cóid", "Léimeann sé thar tástáil go dtí an deireadh ar fad"]
            },
            correct: 1,
            category: "methodologies"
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
            methodologies: 'bg-blue-100 text-blue-800',
            requirements: 'bg-green-100 text-green-800',
            tools: 'bg-purple-100 text-purple-800'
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
                                    {(Object.entries(t.concepts) as [string, string][]).map(([key, desc]) => (
                                        <div key={key} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-blue-400">
                                            <div className="font-bold text-gray-700 capitalize">
                                                {t[key as keyof typeof t.concepts] || key}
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

export default Unit4DevelopmentDesignQuiz;
