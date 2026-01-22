import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'representation' | 'validation' | 'logic';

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
    representation: string;
    representationDesc: string;
    validation: string;
    validationDesc: string;
    logic: string;
    logicDesc: string;
    showOptions: string;
    keyConcepts: string;
    conceptsTitle: string;
    conceptsT: {
        representation: string;
        validation: string;
        logic: string;
    };
};

const Unit4DataRepresentationQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Data Representation",
            subtitle: "Test your knowledge of data codes, validation, and logic",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            answerMore: "Answer",
            moreQuestions: "more question",
            moreQuestionsPlural: "more questions",
            representation: "Codes & Formats",
            representationDesc: "ASCII, Unicode, Hex",
            validation: "Validation",
            validationDesc: "Check types & Data integrity",
            logic: "Logic",
            logicDesc: "Truth tables & Boolean",
            showOptions: "Show Options",
            keyConcepts: "Key Concepts",
            conceptsTitle: "Key Concepts for this Question",
            conceptsT: {
                representation: "ASCII (English chars), Unicode (Global chars, 16-bit+), Hexadecimal (Base 16)",
                validation: "Checks: Presence (Not empty), Range (Within limits), Format (Pattern), Length (Size), Type (Data type)",
                logic: "AND (Both true), OR (One true), NOT (Inverse). Truth tables show all outcomes."
            }
        },
        ga: {
            title: "Aonad 4: Léiriú Sonraí",
            subtitle: "Tástáil do chuid eolais ar chóid sonraí, bailíochtú, agus loighic",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            answerMore: "Freagair",
            moreQuestions: "ceist eile",
            moreQuestionsPlural: "ceist eile",
            representation: "Cóid & Formáidí",
            representationDesc: "ASCII, Unicode, Heicsidheachúil",
            validation: "Bailíochtú",
            validationDesc: "Cineálacha seiceála & Sláine sonraí",
            logic: "Loighic",
            logicDesc: "Táblaí fírinne & Boole",
            showOptions: "Taispeáin Roghanna",
            keyConcepts: "Príomhchoincheapa",
            conceptsTitle: "Príomhchoincheapa don Cheist seo",
            conceptsT: {
                representation: "ASCII (Carachtair an Bhéarla), Unicode (Carachtair dhomhanda, 16-giotán+), Heicsidheachúil (Bonn 16)",
                validation: "Seiceálacha: Láithreacht (Ní folamh), Raon (Laistigh de theorainneacha), Formáid (Patrún), Fad (Méid), Cineál (Cineál sonraí)",
                logic: "AND (An dá cheann fíor), OR (Ceann amháin fíor), NOT (Inbhéartach). Taispeánann táblaí fírinne gach toradh."
            }
        }
    };

    const questions: Question[] = [
        {
            id: 1,
            question: {
                en: "What does ASCII stand for?",
                ga: "Cad is brí le ASCII?"
            },
            options: {
                en: ["American Standard Code for Information Interchange", "American System Code for Internet Interchange", "Automated Standard Computer Interface Information", "Analog Signal Code for Interactive Information"],
                ga: ["Cód Caighdeánach Mheiriceá um Idirmhalartú Faisnéise", "Cód Córais Mheiriceá um Idirmhalartú Idirlín", "Faisnéis Chomhéadain Ríomhaireachta Uathoibrithe", "Cód Comhartha Analógach le haghaidh Faisnéise Idirghníomhaí"]
            },
            correct: 0,
            category: "representation"
        },
        {
            id: 2,
            question: {
                en: "What is the main advantage of Unicode over ASCII?",
                ga: "Cad é an príomhbhuntáiste a bhaineann le Unicode thar ASCII?"
            },
            options: {
                en: ["It takes up less space", "It can represent characters from all languages (65,000+)", "It is faster to process", "It is used only for numbers"],
                ga: ["Tógann sé níos lú spáis", "Is féidir leis carachtair ó gach teanga a léiriú (65,000+)", "Tá sé níos tapúla le próiseáil", "Ní úsáidtear é ach le haghaidh uimhreacha"]
            },
            correct: 1,
            category: "representation"
        },
        {
            id: 3,
            question: {
                en: "Which number system uses Base 16?",
                ga: "Cén córas uimhreacha a úsáideann Bonn 16?"
            },
            options: {
                en: ["Binary", "Decimal", "Hexadecimal", "Octal"],
                ga: ["Dénártha", "Deachúlach", "Heicsidheachúil", "Ochtúil"]
            },
            correct: 2,
            category: "representation"
        },
        {
            id: 4,
            question: {
                en: "What is the purpose of Data Validation?",
                ga: "Cad é cuspóir Bailíochtú Sonraí?"
            },
            options: {
                en: ["To ensure data is correct and true", "To ensure data is reasonable, sensible, and within limits", "To encrypt the data", "To compress the data"],
                ga: ["Chun a chinntiú go bhfuil sonraí ceart agus fíor", "Chun a chinntiú go bhfuil sonraí réasúnta, ciallmhar, agus laistigh de theorainneacha", "Chun sonraí a chriptiú", "Chun sonraí a chomhbhrú"]
            },
            correct: 1,
            category: "validation"
        },
        {
            id: 5,
            question: {
                en: "Which check ensures a field is not left blank?",
                ga: "Cén seiceáil a chinntíonn nach bhfágtar réimse folamh?"
            },
            options: {
                en: ["Range check", "Presence check", "Format check", "Type check"],
                ga: ["Seiceáil raoin", "Seiceáil láithreachta", "Seiceáil formáide", "Seiceáil cineáil"]
            },
            correct: 1,
            category: "validation"
        },
        {
            id: 6,
            question: {
                en: "A 'Format Check' would be best used for:",
                ga: "Bheadh 'Seiceáil Formáide' is fearr a úsáid le haghaidh:"
            },
            options: {
                en: ["Checking if a person is over 18", "Checking a postcode or email pattern", "Checking if a name is entered", "Checking if a number is positive"],
                ga: ["Seiceáil an bhfuil duine os cionn 18", "Cód poist nó patrún ríomhphoist a sheiceáil", "Seiceáil an bhfuil ainm curtha isteach", "Seiceáil an bhfuil uimhir dearfach"]
            },
            correct: 1,
            category: "validation"
        },
        {
            id: 7,
            question: {
                en: "In a truth table, if Input A is 1 (True) and Input B is 0 (False), what is 'A AND B'?",
                ga: "I dtábla fírinne, má tá Ionchur A ina 1 (Fíor) agus Ionchur B ina 0 (Bréagach), cad é 'A AND B'?"
            },
            options: {
                en: ["1 (True)", "0 (False)", "Uncertain", "Error"],
                ga: ["1 (Fíor)", "0 (Bréagach)", "Éiginnte", "Earráid"]
            },
            correct: 1,
            category: "logic"
        },
        {
            id: 8,
            question: {
                en: "What is a 'Range Check'?",
                ga: "Cad is 'Seiceáil Raoin' ann?"
            },
            options: {
                en: ["Ensuring data is the correct data type", "Ensuring data falls between two values (e.g. 1-100)", "Ensuring data is not empty", "Ensuring data looks like a date"],
                ga: ["A chinntiú gur é an cineál sonraí ceart atá sna sonraí", "A chinntiú go dtiteann sonraí idir dhá luach (m.sh. 1-100)", "A chinntiú nach bhfuil sonraí folamh", "A chinntiú go bhféachann sonraí cosúil le dáta"]
            },
            correct: 1,
            category: "validation"
        },
        {
            id: 9,
            question: {
                en: "What does a 'Type Check' validate?",
                ga: "Cad a bhailíochtaíonn 'Seiceáil Cineáil'?"
            },
            options: {
                en: ["The length of the string", "That the data entered matches the expected data type (e.g. numeric)", "That the data is not null", "That the data is within range"],
                ga: ["Fad an teaghráin", "Go gcomhoibríonn na sonraí a cuireadh isteach leis an gcineál sonraí a bhfuiltear ag súil leis (m.sh. uimhriúil)", "Nach bhfuil na sonraí nialas", "Go bhfuil na sonraí laistigh den raon"]
            },
            correct: 1,
            category: "validation"
        },
        {
            id: 10,
            question: {
                en: "ASCII uses how many bits to store a standard character?",
                ga: "Cé mhéad giotán a úsáideann ASCII chun carachtar caighdeánach a stóráil?"
            },
            options: {
                en: ["16 bits", "7 or 8 bits", "32 bits", "64 bits"],
                ga: ["16 giotán", "7 nó 8 giotán", "32 giotán", "64 giotán"]
            },
            correct: 1,
            category: "representation"
        },
        {
            id: 11,
            question: {
                en: "If A = 0 and B = 0, what is A OR B?",
                ga: "Má tá A = 0 agus B = 0, cad é A OR B?"
            },
            options: {
                en: ["1", "0", "True", "Requires more inputs"],
                ga: ["1", "0", "Fíor", "Teastaíonn níos mó ionchur"]
            },
            correct: 1,
            category: "logic"
        },
        {
            id: 12,
            question: {
                en: "What is a 'Length Check'?",
                ga: "Cad atá i gceist le 'Seiceáil Faid'?"
            },
            options: {
                en: ["Ensuring the data has the correct number of characters", "Measuring the time it takes to input data", "Checking the size of the file on disk", "Ensuring data is in uppercase"],
                ga: ["A chinntiú go bhfuil an líon ceart carachtar ag na sonraí", "Tomhas an t-am a thógann sé sonraí a chur isteach", "Méid an chomhaid ar an diosca a sheiceáil", "A chinntiú go bhfuil sonraí i gcás uachtair"]
            },
            correct: 0,
            category: "validation"
        },
        {
            id: 13,
            question: {
                en: "Which allows conditions to be combined (AND, OR, NOT)?",
                ga: "Cé acu a ligeann do choinníollacha a bheith comhcheangailte (AND, OR, NOT)?"
            },
            options: {
                en: ["Arithmetic Operators", "Boolean Operators", "Assignment Operators", "String Operators"],
                ga: ["Oibreoirí Aritiméadacha", "Oibreoirí Boole", "Oibreoirí Sannacháin", "Oibreoirí Teaghrán"]
            },
            correct: 1,
            category: "logic"
        },
        {
            id: 14,
            question: {
                en: "Hexadecimal numbers relate to binary because:",
                ga: "Baineann uimhreacha heicsidheachúla le dénártha mar:"
            },
            options: {
                en: ["One hex digit represents 2 bits", "One hex digit represents 4 bits", "They are the same thing", "Hexadecimal is slower"],
                ga: ["Léiríonn digit heics amháin 2 ghiotán", "Léiríonn digit heics amháin 4 ghiotán", "Is é an rud céanna iad", "Tá heicsidheachúil níos moille"]
            },
            correct: 1,
            category: "representation"
        },
        {
            id: 15,
            question: {
                en: "True or False: Data Validation guarantees the data entered is actually correct (e.g. spelling of a name).",
                ga: "Fíor nó Bréagach: Ráthaíonn Bailíochtú Sonraí go bhfuil na sonraí a cuireadh isteach i ndáiríre ceart (m.sh. litriú ainm)."
            },
            options: {
                en: ["True, validation fixes errors", "False, it only checks if data is reasonable/match criteria", "True, computers know all names", "False, but verification does"],
                ga: ["Fíor, socraíonn bailíochtú earráidí", "Bréagach, ní sheiceálann sé ach má tá sonraí réasúnta/comhoiriúnach le critéir", "Fíor, tá eolas ag ríomhairí ar gach ainm", "Bréagach, ach déanann fíorú"]
            },
            correct: 1,
            category: "validation"
        },
        {
            id: 16,
            question: {
                en: "In a 'NOT' gate/operation, if input is 1, output is:",
                ga: "I bhfeidhmiú/geata 'NOT', má tá an t-ionchur 1, is é an t-aschur:"
            },
            options: {
                en: ["1", "0", "Null", "Error"],
                ga: ["1", "0", "Nialas", "Earráid"]
            },
            correct: 1,
            category: "logic"
        },
        {
            id: 17,
            question: {
                en: "Codes for representing characters as numbers from 0 to 127 defines:",
                ga: "Sainmhíníonn cóid chun carachtair a léiriú mar uimhreacha ó 0 go 127:"
            },
            options: {
                en: ["Unicode", "ASCII", "Binary", "Hex"],
                ga: ["Unicode", "ASCII", "Dénártha", "Heics"]
            },
            correct: 1,
            category: "representation"
        },
        {
            id: 18,
            question: {
                en: "Which check tells you if a user entered 150 for age when limit is 120?",
                ga: "Cén seiceáil a insíonn duit má chuir úsáideoir 150 isteach le haghaidh aoise nuair is é 120 an teorainn?"
            },
            options: {
                en: ["Type Check", "Presence Check", "Range Check", "Format Check"],
                ga: ["Seiceáil Cineáil", "Seiceáil Láithreachta", "Seiceáil Raoin", "Seiceáil Formáide"]
            },
            correct: 2,
            category: "validation"
        },
        {
            id: 19,
            question: {
                en: "How many characters can Unicode represent compared to ASCII?",
                ga: "Cé mhéad carachtar is féidir le Unicode a léiriú i gcomparáid le ASCII?"
            },
            options: {
                en: ["Fewer", "Same amount", "Significantly more (65,000+)", "Only numbers"],
                ga: ["Níos lú", "An méid céanna", "Go suntasach níos mó (65,000+)", "Uimhreacha amháin"]
            },
            correct: 2,
            category: "representation"
        },
        {
            id: 20,
            question: {
                en: "If A=1 and B=1, what is A AND B?",
                ga: "Má tá A=1 agus B=1, cad é A AND B?"
            },
            options: {
                en: ["0", "1", "False", "Invalid"],
                ga: ["0", "1", "Bréagach", "Neamhbhailí"]
            },
            correct: 1,
            category: "logic"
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
            representation: 'bg-blue-100 text-blue-800',
            validation: 'bg-green-100 text-green-800',
            logic: 'bg-purple-100 text-purple-800'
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

export default Unit4DataRepresentationQuiz;
