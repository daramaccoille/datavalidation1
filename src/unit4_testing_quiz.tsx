import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'methods' | 'data' | 'levels';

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
    methods: string;
    methodsDesc: string;
    data: string;
    dataDesc: string;
    levels: string;
    levelsDesc: string;
    showOptions: string;
    keyConcepts: string;
    conceptsTitle: string;
    conceptsT: {
        methods: string;
        data: string;
        levels: string;
    };
};

const Unit4TestingQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Testing",
            subtitle: "Test your knowledge of testing methods, data, and levels",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            answerMore: "Answer",
            moreQuestions: "more question",
            moreQuestionsPlural: "more questions",
            methods: "Testing Methods",
            methodsDesc: "Black box, White box, Iterative",
            data: "Test Data",
            dataDesc: "Valid, Invalid, Extreme, Null",
            levels: "Testing Levels",
            levelsDesc: "Unit, Integration, System",
            showOptions: "Show Options",
            keyConcepts: "Key Concepts",
            conceptsTitle: "Key Concepts for this Question",
            conceptsT: {
                methods: "Black Box (Functional, input/output only), White Box (Structural, code logic), Dry Run (Manual check)",
                data: "Valid (Normal), Invalid (Error expected), Extreme (Boundary limits), Null (Empty)",
                levels: "Unit (Individual modules), Integration (Combined modules), System (Full system vs requirements)"
            }
        },
        ga: {
            title: "Aonad 4: Tástáil",
            subtitle: "Tástáil do chuid eolais ar mhodhanna tástála, sonraí, agus leibhéil",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            answerMore: "Freagair",
            moreQuestions: "ceist eile",
            moreQuestionsPlural: "ceist eile",
            methods: "Modhanna Tástála",
            methodsDesc: "Bosca Dubh, Bosca Bán, Atriallach",
            data: "Sonraí Tástála",
            dataDesc: "Bailí, Neamhbhailí, Foircneach, Nialas",
            levels: "Leibhéil Tástála",
            levelsDesc: "Aonad, Comhtháthú, Córas",
            showOptions: "Taispeáin Roghanna",
            keyConcepts: "Príomhchoincheapa",
            conceptsTitle: "Príomhchoincheapa don Cheist seo",
            conceptsT: {
                methods: "Bosca Dubh (Feidhmiúil, ionchur/aschur amháin), Bosca Bán (Struchtúrtha, loighic cóid), Rith Tirim (Seiceáil láimhe)",
                data: "Bailí (Gnáth), Neamhbhailí (Earráid ag teastáil), Foircneach (Teorainneacha), Nialas (Folamh)",
                levels: "Aonad (Modúil aonair), Comhtháthú (Modúil comhcheangailte), Córas (Córas iomlán vs riachtanais)"
            }
        }
    };

    const questions: Question[] = [
        {
            id: 1,
            question: {
                en: "What is 'Black Box Testing'?",
                ga: "Cad atá i gceist le 'Tástáil Bosca Dubh'?"
            },
            options: {
                en: ["Testing where the tester knows the internal code structure", "Testing where the tester is unaware of the internal structure", "Testing only the hardware", "Testing only at night"],
                ga: ["Tástáil ina bhfuil eolas ag an tástálaí ar struchtúr inmheánach an chóid", "Tástáil nach bhfuil an tástálaí ar an eolas faoin struchtúr inmheánach", "Gan ach na crua-earraí a thástáil", "Tástáil ach san oíche"]
            },
            correct: 1,
            category: "methods"
        },
        {
            id: 2,
            question: {
                en: "What is 'White Box Testing'?",
                ga: "Cad atá i gceist le 'Tástáil Bosca Bán'?"
            },
            options: {
                en: ["Testing inputs and outputs only", "Testing which examines the underlying structure/logic of the code", "Testing the user interface color", "Testing without a plan"],
                ga: ["Ionchuir agus aschuir a thástáil amháin", "Tástáil a scrúdaíonn struchtúr/loighic bhunúsach an chóid", "Dath an chomhéadain úsáideora a thástáil", "Tástáil gan phlean"]
            },
            correct: 1,
            category: "methods"
        },
        {
            id: 3,
            question: {
                en: "What is 'Unit Testing'?",
                ga: "Cad atá i gceist le 'Tástáil Aonaid'?"
            },
            options: {
                en: ["Testing the whole system", "Testing one module or unit of code to ensure it works", "Testing the network connection", "Testing user login"],
                ga: ["An córas iomlán a thástáil", "Modúl nó aonad cód amháin a thástáil lena chinntiú go n-oibríonn sé", "An nasc líonra a thástáil", "Logáil isteach úsáideora a thástáil"]
            },
            correct: 1,
            category: "levels"
        },
        {
            id: 4,
            question: {
                en: "What is 'Integration Testing'?",
                ga: "Cad atá i gceist le 'Tástáil Comhtháthaithe'?"
            },
            options: {
                en: ["Testing individual units alone", "Testing when combined units work together correctly", "Testing the final product with the user", "Testing the power supply"],
                ga: ["Aonaid aonair a thástáil ina n-aonar", "Tástáil nuair a oibríonn aonaid chomhcheangailte le chéile i gceart", "An táirge deiridh a thástáil leis an úsáideoir", "An soláthar cumhachta a thástáil"]
            },
            correct: 1,
            category: "levels"
        },
        {
            id: 5,
            question: {
                en: "What is 'System Testing'?",
                ga: "Cad atá i gceist le 'Tástáil Córais'?"
            },
            options: {
                en: ["Testing code syntax", "Carried out on a complete integrated system to ensure compliance with requirements", "Testing one function", "Testing the screen brightness"],
                ga: ["Comhréir chóid a thástáil", "Arna dhéanamh ar chóras iomlán comhtháite chun comhlíonadh na riachtanas a chinntiú", "Feidhm amháin a thástáil", "Gile an scáileáin a thástáil"]
            },
            correct: 1,
            category: "levels"
        },
        {
            id: 6,
            question: {
                en: "What is 'Valid Data' (Normal Data)?",
                ga: "Cad is 'Sonraí Bailí' (Gnáthshonraí) ann?"
            },
            options: {
                en: ["Data that should fail", "Data that is expected and should work", "Data that is blank", "Data that is too large"],
                ga: ["Sonraí nár cheart go n-oibreodh siad", "Sonraí a bhfuiltear ag súil leo agus nár cheart go n-oibreodh siad", "Sonraí atá folamh", "Sonraí atá ró-mhór"]
            },
            correct: 1,
            category: "data"
        },
        {
            id: 7,
            question: {
                en: "What is 'Extreme Data' (Boundary Data)?",
                ga: "Cad is 'Sonraí Foircneacha' (Sonraí Teorann) ann?"
            },
            options: {
                en: ["Data right at the limits of validity (e.g. 0 or 100 for a percentage)", "Data that is completely wrong", "Data that is text", "Data that is a virus"],
                ga: ["Sonraí díreach ag teorainneacha na bailíochta (m.sh. 0 nó 100 do chéatadán)", "Sonraí atá go hiomlán mícheart", "Sonraí ar téacs iad", "Sonraí ar víreas iad"]
            },
            correct: 0,
            category: "data"
        },
        {
            id: 8,
            question: {
                en: "What is 'Invalid Data' (Erroneous Data)?",
                ga: "Cad is 'Sonraí Neamhbhailí' (Sonraí Earráideacha) ann?"
            },
            options: {
                en: ["Data that works perfectly", "Data that should be rejected by the system", "Data that is within range", "Data that prints quickly"],
                ga: ["Sonraí a oibríonn go foirfe", "Sonraí ar cheart don chóras diúltú dóibh", "Sonraí atá laistigh den raon", "Sonraí a phriontálann go tapa"]
            },
            correct: 1,
            category: "data"
        },
        {
            id: 9,
            question: {
                en: "What is 'Null Data'?",
                ga: "Cad is 'Sonraí Nialas' ann?"
            },
            options: {
                en: ["Entering zero", "Entering no data at all (blank)", "Entering a space", "Entering a negative number"],
                ga: ["Nialas a chur isteach", "Gan aon sonraí a chur isteach ar chor ar bith (folamh)", "Spás a chur isteach", "Uimhir dhiúltach a chur isteach"]
            },
            correct: 1,
            category: "data"
        },
        {
            id: 10,
            question: {
                en: "What is a 'Test Case'?",
                ga: "Cad is 'Cás Tástála' ann?"
            },
            options: {
                en: ["A container for computer parts", "A document containing a set of tests, expected results, and actual outcomes", "A type of virus check", "A folder for code"],
                ga: ["Coimeádán do chodanna ríomhaire", "Doiciméad ina bhfuil sraith tástálacha, torthaí a bhfuiltear ag súil leo, agus torthaí iarbhír", "Cineál seiceála víreas", "Fillteán le haghaidh cód"]
            },
            correct: 1,
            category: "methods"
        },
        {
            id: 11,
            question: {
                en: "If checking age input (0-120), what type of data is '150'?",
                ga: "Má sheiceáiltear ionchur aoise (0-120), cén cineál sonraí atá i '150'?"
            },
            options: {
                en: ["Valid", "Extreme", "Invalid", "Null"],
                ga: ["Bailí", "Foircneach", "Neamhbhailí", "Nialas"]
            },
            correct: 2,
            category: "data"
        },
        {
            id: 12,
            question: {
                en: "If checking age input (0-120), what type of data is '120'?",
                ga: "Má sheiceáiltear ionchur aoise (0-120), cén cineál sonraí atá i '120'?"
            },
            options: {
                en: ["Invalid", "Extreme/Boundary", "Null", "Erroneous"],
                ga: ["Neamhbhailí", "Foircneach/Teorainn", "Nialas", "Earráideach"]
            },
            correct: 1,
            category: "data"
        },
        {
            id: 13,
            question: {
                en: "What checks if the system is stable and reliable under load?",
                ga: "Cad a sheiceálann an bhfuil an córas cobhsaí agus iontaofa faoi ualach?"
            },
            options: {
                en: ["Robustness Testing / Stress Testing", "Unit Testing", "Spelling Check", "Design Review"],
                ga: ["Tástáil Stóinseachta / Tástáil Strus", "Tástáil Aonaid", "Seiceáil Litrithe", "Athbhreithniú Dearaidh"]
            },
            correct: 0,
            category: "methods"
        },
        {
            id: 14,
            question: {
                en: "Testing that ensures the new code hasn't broken existing features is called:",
                ga: "Tugtar an méid seo a leanas ar thástáil a chinntíonn nár bhris an cód nua gnéithe reatha:"
            },
            options: {
                en: ["Regression Testing / Integration", "Destruction Testing", "Alpha Testing", "Formatting"],
                ga: ["Tástáil Aischéimniúcháin / Comhtháthú", "Tástáil Scrios", "Tástáil Alfa", "Formáidiú"]
            },
            correct: 0,
            category: "levels"
        },
        {
            id: 15,
            question: {
                en: "Who typically performs Beta Testing?",
                ga: "Cé a déanann Tástáil Béite de ghnáth?"
            },
            options: {
                en: ["The developers", "End users in a real-world environment", "The project manager", "Robots"],
                ga: ["Na forbróirí", "Úsáideoirí deiridh i dtimpeallacht fíor-domhain", "Bainisteoir an tionscadail", "Robots"]
            },
            correct: 1,
            category: "methods"
        },
        {
            id: 16,
            question: {
                en: "What describes 'Robustness'?",
                ga: "Cad a dhéanann cur síos ar 'Stóinseacht'?"
            },
            options: {
                en: ["How fast the program runs", "The ability of a system to cope with errors/invalid data without crashing", "How expensive the software is", "How nice the UI looks"],
                ga: ["Cé chomh tapa agus a ritheann an clár", "Cumas córais déileáil le hearráidí/sonraí neamhbhailí gan tuairteáil", "Cé chomh costasach is atá na bogearraí", "Cé chomh deas is a bhreathnaíonn an Chomhéadain"]
            },
            correct: 1,
            category: "methods"
        },
        {
            id: 17,
            question: {
                en: "Which test strategy tests the 'happy path' (everything going right)?",
                ga: "Cén straitéis tástála a thástálann an 'cosán sona' (gach rud ag dul i gceart)?"
            },
            options: {
                en: ["Destructive testing", "Valid Data Testing", "Invalid Data Testing", "Security Testing"],
                ga: ["Tástáil millteach", "Tástáil Sonraí Bailí", "Tástáil Sonraí Neamhbhailí", "Tástáil Slándála"]
            },
            correct: 1,
            category: "data"
        },
        {
            id: 18,
            question: {
                en: "Alpha testing is usually done by:",
                ga: "De ghnáth déanann an méid seo a leanas tástáil Alfa:"
            },
            options: {
                en: ["The public", "Internal employees/developers", "Competitors", "Nobody"],
                ga: ["An pobal", "Fostaithe inmheánacha/forbróirí", "Iomaitheoirí", "Níl aon duine"]
            },
            correct: 1,
            category: "methods"
        },
        {
            id: 19,
            question: {
                en: "If a calculator program adds 2 + 2 and gets 5, which test phase should catch this?",
                ga: "Má chuireann clár áireamháin 2 + 2 leis agus má fhaigheann sé 5, cén chéim tástála nár cheart a ghabháil leis seo?"
            },
            options: {
                en: ["Unit Testing (Logic check)", "Stress Testing", "Usability Testing", "Installation Testing"],
                ga: ["Tástáil Aonaid (Seiceáil loighic)", "Tástáil Strus", "Tástáil Inúsáidteachta", "Tástáil Suiteála"]
            },
            correct: 0,
            category: "levels"
        },
        {
            id: 20,
            question: {
                en: "Does Black Box testing care about variable names inside the code?",
                ga: "An bhfuil cúram ar thástáil Bosca Dubh faoi ainmneacha athróg laistigh den chód?"
            },
            options: {
                en: ["Yes, checking variable names is key", "No, it focuses only on inputs and expected outputs", "Only if variables are boolean", "It depends on the language"],
                ga: ["Sea, tá seiceáil ainmneacha athróg ríthábhachtach", "Ní hea, díríonn sé ach ar ionchuir agus aschuir a bhfuiltear ag súil leo", "Ach amháin má tá athróga boole", "Braitheann sé ar an teanga"]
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
            methods: 'bg-blue-100 text-blue-800',
            data: 'bg-green-100 text-green-800',
            levels: 'bg-purple-100 text-purple-800'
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

export default Unit4TestingQuiz;
