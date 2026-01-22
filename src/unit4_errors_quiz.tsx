import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'types' | 'debugging' | 'impact';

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
    types: string;
    typesDesc: string;
    debugging: string;
    debuggingDesc: string;
    impact: string;
    impactDesc: string;
    showOptions: string;
    keyConcepts: string;
    conceptsTitle: string;
    conceptsT: {
        types: string;
        debugging: string;
        impact: string;
    };
};

const Unit4ErrorsQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Errors",
            subtitle: "Test your knowledge of programming errors and debugging",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            answerMore: "Answer",
            moreQuestions: "more question",
            moreQuestionsPlural: "more questions",
            types: "Error Types",
            typesDesc: "Syntax, Logic, Execution",
            debugging: "Debugging",
            debuggingDesc: "Process of fixing errors",
            impact: "Impact",
            impactDesc: "Consequences of errors",
            showOptions: "Show Options",
            keyConcepts: "Key Concepts",
            conceptsTitle: "Key Concepts for this Question",
            conceptsT: {
                types: "Syntax (Grammar/Spelling rules), Logic (Wrong output/behavior), Execution/Runtime (Crashes program)",
                debugging: "Debugging (Found and fixed), Dry Run (Paper check), Trace Table (Track variables)",
                impact: "Crashes, Incorrect Calculations, Infinite Loops"
            }
        },
        ga: {
            title: "Aonad 4: Earráidí",
            subtitle: "Tástáil do chuid eolais ar earráidí ríomhchlárúcháin agus dífhabhtú",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            answerMore: "Freagair",
            moreQuestions: "ceist eile",
            moreQuestionsPlural: "ceist eile",
            types: "Cineálacha Earráide",
            typesDesc: "Comhréir, Loighic, Forghníomhú",
            debugging: "Dífhabhtú",
            debuggingDesc: "Próiseas chun earráidí a cheartú",
            impact: "Tionchar",
            impactDesc: "Iarmhairtí earráidí",
            showOptions: "Taispeáin Roghanna",
            keyConcepts: "Príomhchoincheapa",
            conceptsTitle: "Príomhchoincheapa don Cheist seo",
            conceptsT: {
                types: "Comhréir (Rialacha gramadaí/litrithe), Loighic (Aschur/iompraíocht mhícheart), Forghníomhú/Am Rith (Tuairteanna clár)",
                debugging: "Dífhabhtú (Aimsithe agus socraithe), Rith Tirim (Seiceáil páipéir), Tábla Rian (Athróga a rianú)",
                impact: "Tuairteanna, Ríomhaireachtaí Mícheart, Lúba Éigríochta"
            }
        }
    };

    const questions: Question[] = [
        {
            id: 1,
            question: {
                en: "What is a 'Syntax Error'?",
                ga: "Cad is 'Earráid Chomhréire' ann?"
            },
            options: {
                en: ["An error in the logic of the program", "An error where the program crashes while running", "An error in the spelling or grammar of the code", "An error caused by hardware failure"],
                ga: ["Earráid i loighic an chláir", "Earráid ina dtuairteálann an clár agus é ag rith", "Earráid i litriú nó i ngramadach an chóid", "Earráid de bharr teip crua-earraí"]
            },
            correct: 2,
            category: "types"
        },
        {
            id: 2,
            question: {
                en: "What happens during an 'Execution Error' (Runtime Error)?",
                ga: "Cad a tharlaíonn le linn 'Earráid Forghníomhaithe' (Earráid Am Rith)?"
            },
            options: {
                en: ["The program runs but gives the wrong answer", "The program fails to compile", "The program crashes or stops unexpectedly while running", "The computer restarts"],
                ga: ["Ritheann an clár ach tugann sé an freagra mícheart", "Teipeann ar an gclár a thiomsú", "Tuairteálann an clár nó stopann sé gan choinne agus é ag rith", "Atosaíonn an ríomhaire"]
            },
            correct: 2,
            category: "types"
        },
        {
            id: 3,
            question: {
                en: "Which error is the hardest to detect because the program runs but produces incorrect results?",
                ga: "Cén earráid is deacra a bhrath toisc go ritheann an clár ach go dtáirgeann sé torthaí míchearta?"
            },
            options: {
                en: ["Execution Error", "Syntax Error", "Logic Error", "Hardware Error"],
                ga: ["Earráid Forghníomhaithe", "Earráid Chomhréire", "Earráid Loighic", "Earráid Crua-earraí"]
            },
            correct: 2,
            category: "types"
        },
        {
            id: 4,
            question: {
                en: "What defines 'Debugging'?",
                ga: "Cad a shainíonn 'Dífhabhtú'?"
            },
            options: {
                en: ["The process of writing code", "The process of detecting and correcting errors", "The process of deleting code", "The process of saving files"],
                ga: ["An próiseas chun cód a scríobh", "An próiseas chun earráidí a bhrath agus a cheartú", "An próiseas chun cód a scriosadh", "An próiseas chun comhaid a shábháil"]
            },
            correct: 1,
            category: "debugging"
        },
        {
            id: 5,
            question: {
                en: "Attempting to divide a number by zero causes which type of error?",
                ga: "Cén cineál earráide is cúis le hiarracht uimhir a roinnt ar nialas?"
            },
            options: {
                en: ["Syntax Error", "Logical Error", "Execution/Runtime Error", "Compilation Error"],
                ga: ["Earráid Chomhréire", "Earráid Loighciúil", "Earráid Forghníomhaithe/Am Rith", "Earráid Tiomsaithe"]
            },
            correct: 2,
            category: "types"
        },
        {
            id: 6,
            question: {
                en: "Leaving out a semicolon at the end of a line (in languages like C++ or Java) is a:",
                ga: "Is é an rud é leathstad a fhágáil ar lár ag deireadh líne (i dteangacha mar C ++ nó Java):"
            },
            options: {
                en: ["Logic Error", "Execution Error", "Syntax Error", "Hardware Error"],
                ga: ["Earráid Loighic", "Earráid Forghníomhaithe", "Earráid Chomhréire", "Earráid Crua-earraí"]
            },
            correct: 2,
            category: "types"
        },
        {
            id: 7,
            question: {
                en: "What is an 'Overflow' error?",
                ga: "Cad is earráid 'Tharshreabhadh' ann?"
            },
            options: {
                en: ["When a number is too large to be stored in the assigned memory space", "When too much text is typed", "When the internet is too slow", "When the screen freezes"],
                ga: ["Nuair a bhíonn uimhir ró-mhór le stóráil sa spás cuimhne sannta", "Nuair a chlóitear an iomarca téacs", "Nuair a bhíonn an t-idirlíon ró-mhall", "Nuair a reoiteann an scáileán"]
            },
            correct: 0,
            category: "types"
        },
        {
            id: 8,
            question: {
                en: "If a program calculates the average of 3 numbers but divides by 4, this is a:",
                ga: "Má ríomhann clár meán 3 uimhir ach má roinneann sé ar 4, is é seo:"
            },
            options: {
                en: ["Syntax Error", "Logic Error", "Execution Error", "System Error"],
                ga: ["Earráid Chomhréire", "Earráid Loighic", "Earráid Forghníomhaithe", "Earráid Córais"]
            },
            correct: 1,
            category: "types"
        },
        {
            id: 9,
            question: {
                en: "A 'Dry Run' helps to identify which errors?",
                ga: "Cabhraíonn 'Rith Tirim' le cén earráidí a aithint?"
            },
            options: {
                en: ["Syntax errors only", "Logic errors in the algorithm", "Hardware errors", "Execution errors only"],
                ga: ["Earráidí comhréire amháin", "Earráidí loighic san algartam", "Earráidí crua-earraí", "Earráidí forghníomhaithe amháin"]
            },
            correct: 1,
            category: "debugging"
        },
        {
            id: 10,
            question: {
                en: "Misspelling a keyword (e.g., typing 'prit' instead of 'print') causes a:",
                ga: "Cúiseanna le mílitriú eochairfhocail (m.sh., 'prit' a chlóscríobh in ionad 'print'):"
            },
            options: {
                en: ["Logic Error", "Syntax Error", "Execution Error", "User Error"],
                ga: ["Earráid Loighic", "Earráid Chomhréire", "Earráid Forghníomhaithe", "Earráid Úsáideora"]
            },
            correct: 1,
            category: "types"
        },
        {
            id: 11,
            question: {
                en: "Running out of memory (RAM) while a program is processing data causes:",
                ga: "Má ritheann tú as cuimhne (RAM) agus clár ag próiseáil sonraí, cruthaítear:"
            },
            options: {
                en: ["Syntax Error", "Execution Error", "Logic Error", "Typo"],
                ga: ["Earráid Chomhréire", "Earráid Forghníomhaithe", "Earráid Loighic", "Clóscríobh"]
            },
            correct: 1,
            category: "types"
        },
        {
            id: 12,
            question: {
                en: "What tool helps programmers step through code to find errors?",
                ga: "Cén uirlis a chuidíonn le ríomhchláraitheoirí dul tríd an gcód chun earráidí a aimsiú?"
            },
            options: {
                en: ["Complier", "Debugger", "Editor", "Browser"],
                ga: ["Tiomsaitheoir", "Dífhabhtóir", "Eagarthóir", "Brabhsálaí"]
            },
            correct: 1,
            category: "debugging"
        },
        {
            id: 13,
            question: {
                en: "Which types of errors are detected by the compiler (or interpreter) before the program runs?",
                ga: "Cén cineál earráidí a bhraitheann an tiomsaitheoir (nó an t-ateangaire) sula ritheann an clár?"
            },
            options: {
                en: ["Logic Errors", "Execution Errors", "Syntax Errors", "All errors"],
                ga: ["Earráidí Loighic", "Earráidí Forghníomhaithe", "Earráidí Comhréire", "Gach earráid"]
            },
            correct: 2,
            category: "types"
        },
        {
            id: 14,
            question: {
                en: "Using an incorrect mathematical formula is an example of:",
                ga: "Sampla is ea foirmle mhatamaiticiúil mhícheart a úsáid:"
            },
            options: {
                en: ["Logic Error", "Syntax Error", "Execution Error", "Fatal Error"],
                ga: ["Earráid Loighic", "Earráid Chomhréire", "Earráid Forghníomhaithe", "Earráid Mharfach"]
            },
            correct: 0,
            category: "types"
        },
        {
            id: 15,
            question: {
                en: "What is an infinite loop caused by?",
                ga: "Cad is cúis le lúb gan teorainn?"
            },
            options: {
                en: ["Syntax Error", "Logic Error (condition never becomes false)", "Compiling error", "Network error"],
                ga: ["Earráid Chomhréire", "Earráid Loighic (ní éiríonn coinníoll bréagach riamh)", "Earráid tiomsaithe", "Earráid líonra"]
            },
            correct: 1,
            category: "types"
        },
        {
            id: 16,
            question: {
                en: "When does a Logic Error become apparent?",
                ga: "Cathain a thagann Earráid Loighic chun solais?"
            },
            options: {
                en: ["When typing the code", "During testing when output is checked", "When installing the software", "When buying the computer"],
                ga: ["Agus an cód á chlóscríobh", "Le linn tástála nuair atá an t-aschur á sheiceáil", "Agus na bogearraí á shuiteáil", "Agus an ríomhaire á cheannach"]
            },
            correct: 1,
            category: "debugging"
        },
        {
            id: 17,
            question: {
                en: "If a program expects a number but gets text input and crashes, this is handled by:",
                ga: "Má bhíonn clár ag súil le huimhir ach má fhaigheann sé ionchur téacs agus go dtuairteálann sé, láimhseálann sé seo:"
            },
            options: {
                en: ["Robustness / Error handling code", "Better monitor", "Syntax correction", "Nothing"],
                ga: ["Cód láimhseála stóinseachta / earráide", "Monatóireacht níos fearr", "Ceartú comhréire", "Ní dhéanfaidh aon ní"]
            },
            correct: 0,
            category: "impact"
        },
        {
            id: 18,
            question: {
                en: "Which error prevents the program from being converted to machine code?",
                ga: "Cén earráid a chuireann cosc ar an gclár a thiontú go meaisínchód?"
            },
            options: {
                en: ["Execution Error", "Logic Error", "Syntax Error", "Data Error"],
                ga: ["Earráid Forghníomhaithe", "Earráid Loighic", "Earráid Chomhréire", "Earráid Sonraí"]
            },
            correct: 2,
            category: "types"
        },
        {
            id: 19,
            question: {
                en: "What is the result of accessing array index 10 in an array of size 5?",
                ga: "Cad é an toradh ar innéacs eagair 10 a rochtain i eagar de mhéid 5?"
            },
            options: {
                en: ["Logic Error", "Syntax Error", "Execution/Runtime Error (Index Out of Bounds)", "No error"],
                ga: ["Earráid Loighic", "Earráid Chomhréire", "Earráid Forghníomhaithe/Am Rith (Innéacs as Teorainneacha)", "Gan earráid"]
            },
            correct: 2,
            category: "types"
        },
        {
            id: 20,
            question: {
                en: "Why are Logic errors considered the most dangerous?",
                ga: "Cén fáth a mheastar gurb iad earráidí Loighic na cinn is contúirtí?"
            },
            options: {
                en: ["They damage hardware", "They are easy to fix", "They may go unnoticed and produce valid-looking but wrong data", "They stop the program immediately"],
                ga: ["Déanann siad damáiste do chrua-earraí", "Tá siad éasca a shocrú", "Féadfaidh siad dul faoi deara agus sonraí bailí ach mícheart a tháirgeadh", "Cuireann siad stop leis an gclár láithreach"]
            },
            correct: 2,
            category: "impact"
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
            types: 'bg-blue-100 text-blue-800',
            debugging: 'bg-green-100 text-green-800',
            impact: 'bg-purple-100 text-purple-800'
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

export default Unit4ErrorsQuiz;
