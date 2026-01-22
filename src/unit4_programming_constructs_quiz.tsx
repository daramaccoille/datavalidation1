import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'imperative' | 'oop' | 'terms';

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
    imperative: string;
    imperativeDesc: string;
    oop: string;
    oopDesc: string;
    terms: string;
    termsDesc: string;
    showOptions: string;
    keyConcepts: string;
    conceptsTitle: string;
    conceptsT: {
        imperative: string;
        oop: string;
        terms: string;
    };
};

const Unit4ProgrammingConstructsQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Programming Constructs",
            subtitle: "Test your knowledge of programming concepts and OOP",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            answerMore: "Answer",
            moreQuestions: "more question",
            moreQuestionsPlural: "more questions",
            imperative: "Basic Constructs",
            imperativeDesc: "Sequence, Selection, Iteration",
            oop: "OOP",
            oopDesc: "Classes, Objects, Inheritance",
            terms: "Terminology",
            termsDesc: "Compiler, Source Code, Variables",
            showOptions: "Show Options",
            keyConcepts: "Key Concepts",
            conceptsTitle: "Key Concepts for this Question",
            conceptsT: {
                imperative: "Sequence (Order), Selection (If/Else), Iteration (Loops), Array (Data Set)",
                oop: "Class (Blueprint), Object (Institute), Inheritance (Copy properties), Encapsulation (Hiding data)",
                terms: "Variable (Changes), Constant (Fixed), Source Code (Original), Compiler (Translator)"
            }
        },
        ga: {
            title: "Aonad 4: Struchtúir Ríomhchlárúcháin",
            subtitle: "Tástáil do chuid eolais ar choincheapa ríomhchlárúcháin agus OOP",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            answerMore: "Freagair",
            moreQuestions: "ceist eile",
            moreQuestionsPlural: "ceist eile",
            imperative: "Struchtúir Bhunúsacha",
            imperativeDesc: "Seicheamh, Roghnú, Atriall",
            oop: "OOP",
            oopDesc: "Aicmí, Rudaí, Oidhreacht",
            terms: "Téarmaíocht",
            termsDesc: "Tiomsaitheoir, Cód Foinse, Athróga",
            showOptions: "Taispeáin Roghanna",
            keyConcepts: "Príomhchoincheapa",
            conceptsTitle: "Príomhchoincheapa don Cheist seo",
            conceptsT: {
                imperative: "Seicheamh (Ord), Roghnú (Má/Eile), Atriall (Lúba), Eagar (Tacar Sonraí)",
                oop: "Aicme (Gormchló), Réad (Sampla), Oidhreacht (Cóipeáil airíonna), Cuimsiú (Sonraí a cheilt)",
                terms: "Athróg (Athruithe), Tairiseach (Seasta), Cód Foinse (Bunaidh), Tiomsaitheoir (Aistritheoir)"
            }
        }
    };

    const questions: Question[] = [
        {
            id: 1,
            question: {
                en: "What is a 'Variable'?",
                ga: "Cad is 'Athróg' ann?"
            },
            options: {
                en: ["A value that never changes", "A data value stored in memory that can change during execution", "A type of physical cable", "A method of testing"],
                ga: ["Luach nach n-athraíonn riamh", "Luach sonraí stóráilte sa chuimhne ar féidir leis athrú le linn forghníomhaithe", "Cineál cábla fisiciúil", "Modh tástála"]
            },
            correct: 1,
            category: "terms"
        },
        {
            id: 2,
            question: {
                en: "What is an 'Array'?",
                ga: "Cad is 'Eagar' ann?"
            },
            options: {
                en: ["A linear search algorithm", "A single variable holding one number", "A data structure holding a set of data items of the same type", "A type of loop"],
                ga: ["Algartam cuardaigh líneach", "Athróg shingil a choinníonn uimhir amháin", "Struchtúr sonraí a choinníonn sraith míreanna sonraí den chineál céanna", "Cineál lúba"]
            },
            correct: 2,
            category: "imperative"
        },
        {
            id: 3,
            question: {
                en: "What does 'Iteration' refer to?",
                ga: "Cad dó a dtagraíonn 'Atriall'?"
            },
            options: {
                en: ["Making a decision", "Storing data", "The use of loops to repeat sections of code", "Connecting to a network"],
                ga: ["Cinneadh a dhéanamh", "Sonraí a stóráil", "Úsáid lúba chun ailt de chód a athrá", "Nascadh le líonra"]
            },
            correct: 2,
            category: "imperative"
        },
        {
            id: 4,
            question: {
                en: "What is a 'Class' in OOP?",
                ga: "Cad is 'Aicme' ann in OOP?"
            },
            options: {
                en: ["A template or blueprint for an object", "An actual object in memory", "A type of variable", "A syntax error"],
                ga: ["Teimpléad nó gormchló do réad", "Réad iarbhír sa chuimhne", "Cineál athróige", "Earráid chomhréire"]
            },
            correct: 0,
            category: "oop"
        },
        {
            id: 5,
            question: {
                en: "What is 'Inheritance'?",
                ga: "Cad atá i gceist le 'Oidhreacht'?"
            },
            options: {
                en: ["Hiding data within an object", "Enabling properties of one class to be copied to another", "Running a program repeatedly", "Translating code to machine code"],
                ga: ["Sonraí a cheilt laistigh de réad", "Cumasú airíonna aicme amháin a chóipeáil go ceann eile", "Clár a rith arís agus arís eile", "Cód a aistriú go meaisínchód"]
            },
            correct: 1,
            category: "oop"
        },
        {
            id: 6,
            question: {
                en: "What is 'Source code'?",
                ga: "Cad is 'Cód foinse' ann?"
            },
            options: {
                en: ["The compiled binary file", "The original program code written by the programmer", "The output of the program", "The comments in the code"],
                ga: ["An comhad dénártha tiomsaithe", "An bunleagan den chód cláir a scríobh an ríomhchláraitheoir", "Aschur an chláir", "Na tuairimí sa chód"]
            },
            correct: 1,
            category: "terms"
        },
        {
            id: 7,
            question: {
                en: "What defines a 'Constant'?",
                ga: "Cad a shainíonn 'Tairiseach'?"
            },
            options: {
                en: ["Data that changes constantly", "A named location in memory holding data that remains the same", "A loop that never ends", "A complex data structure"],
                ga: ["Sonraí a athraíonn i gcónaí", "Suíomh ainmnithe sa chuimhne a choinníonn sonraí a fhanann mar an gcéanna", "Lúb nach gcríochnaíonn go deo", "Struchtúr sonraí casta"]
            },
            correct: 1,
            category: "terms"
        },
        {
            id: 8,
            question: {
                en: "What is 'Encapsulation'?",
                ga: "Cad atá i gceist le 'Cuimsiú'?"
            },
            options: {
                en: ["Copying classes", "Hiding an object's data so it is only accessed by internal methods", "Creating a new variable", "Using a compiler"],
                ga: ["Aicmí a chóipeáil", "Sonraí réada a cheilt ionas nach mbeidh rochtain orthu ach trí mhodhanna inmheánacha", "Athróg nua a chruthú", "Tiomsaitheoir a úsáid"]
            },
            correct: 1,
            category: "oop"
        },
        {
            id: 9,
            question: {
                en: "What is a 'Compiler'?",
                ga: "Cad is 'Tiomsaitheoir' ann?"
            },
            options: {
                en: ["A program that runs code line by line", "A program that translates source code into object code", "A person who writes code", "A type of hardware"],
                ga: ["Clár a ritheann cód líne ar líne", "Clár a aistríonn cód foinse go cód oibiachta", "Duine a scríobhann cód", "Cineál crua-earraí"]
            },
            correct: 1,
            category: "terms"
        },
        {
            id: 10,
            question: {
                en: "What is 'Selection' in programming?",
                ga: "Cad is 'Roghnú' ann sa ríomhchlárú?"
            },
            options: {
                en: ["Selecting text on screen", "Where code runs only if a certain condition is met (IF statement)", "Choosing a variable name", "Running code in sequence"],
                ga: ["Téacs a roghnú ar an scáileán", "Áit a ritheann cód ach amháin má chomhlíontar coinníoll áirithe (ráiteas IF)", "Ainm athróige a roghnú", "Cód a rith go seicheamhach"]
            },
            correct: 1,
            category: "imperative"
        },
        {
            id: 11,
            question: {
                en: "What is an 'Assignment Statement'?",
                ga: "Cad is 'Ráiteas Sannacháin' ann?"
            },
            options: {
                en: ["A statement that checks equality (==)", "A statement that assigns a value to a variable (=)", "A statement that loops code", "A comment"],
                ga: ["Ráiteas a sheiceálann comhionannas (==)", "Ráiteas a shannann luach d'athróg (=)", "Ráiteas a lúbann cód", "Trácht"]
            },
            correct: 1,
            category: "imperative"
        },
        {
            id: 12,
            question: {
                en: "What is 'Machine Code'?",
                ga: "Cad is 'Meaisínchód' ann?"
            },
            options: {
                en: ["Source code written in Java", "Instructions in binary format executed directly by the computer", "Code written in English", "Pseudo-code"],
                ga: ["Cód foinse scríofa i Java", "Treoracha i bhformáid dhénártha arna bhforghníomhú go díreach ag an ríomhaire", "Cód scríofa i mBéarla", "Bréagchód"]
            },
            correct: 1,
            category: "terms"
        },
        {
            id: 13,
            question: {
                en: "In OOP, what are 'Methods'?",
                ga: "In OOP, cad iad 'Modhanna'?"
            },
            options: {
                en: ["The data stored in an object", "The behaviors/functions an object can perform", "The name of the class", "The file size"],
                ga: ["Na sonraí a stóráiltear i réad", "Na hiompraíochtaí/feidhmeanna is féidir le réad a dhéanamh", "Ainm na haicme", "Méid an chomhaid"]
            },
            correct: 1,
            category: "oop"
        },
        {
            id: 14,
            question: {
                en: "In OOP, what are 'Properties'?",
                ga: "In OOP, cad iad 'Airíonna'?"
            },
            options: {
                en: ["The functions of an object", "Data that facilitates reading/writing to data within an object", "External variables", "Global constants"],
                ga: ["Feidhmeanna réada", "Sonraí a éascaíonn léamh/scríobh chuig sonraí laistigh de réad", "Athróga seachtracha", "Tairisigh dhomhanda"]
            },
            correct: 1,
            category: "oop"
        },
        {
            id: 15,
            question: {
                en: "What is the 'Object-Oriented Paradigm'?",
                ga: "Cad é an 'Paraidím Dírithe ar Réada'?"
            },
            options: {
                en: ["Approach focusing on processes", "Approach focusing on data and methods contained in objects", "Approach using only binary", "Approach using no variables"],
                ga: ["Cur chuige ag díriú ar phróisis", "Cur chuige ag díriú ar shonraí agus modhanna atá i réada", "Cur chuige ag úsáid dénártha amháin", "Cur chuige nach n-úsáideann aon athróga"]
            },
            correct: 1,
            category: "oop"
        },
        {
            id: 16,
            question: {
                en: "What is the 'Procedural Paradigm'?",
                ga: "Cad é an 'Paraidím Nós Imeachta'?"
            },
            options: {
                en: ["Approach organized in self-contained blocks called procedures (functions)", "Approach based on objects", "Approach with no structure", "Visual programming"],
                ga: ["Cur chuige eagraithe i mbloic neamhspleácha ar a dtugtar nósanna imeachta (feidhmeanna)", "Cur chuige bunaithe ar réada", "Cur chuige gan aon struchtúr", "Ríomhchlárú amhairc"]
            },
            correct: 0,
            category: "imperative"
        },
        {
            id: 17,
            question: {
                en: "What is 'Sequence'?",
                ga: "Cad is 'Seicheamh' ann?"
            },
            options: {
                en: ["Running instructions in a random order", "Running instructions one after another in order", "Running instructions in parallel", "Skipping instructions"],
                ga: ["Treoracha a rith in ord randamach", "Treoracha a rith ceann i ndiaidh a chéile in ord", "Treoracha a rith go comhthreomhar", "Treoracha a scipeáil"]
            },
            correct: 1,
            category: "imperative"
        },
        {
            id: 18,
            question: {
                en: "What is an 'Input Statement'?",
                ga: "Cad is 'Ráiteas Ionchuir' ann?"
            },
            options: {
                en: ["Statement to capture data for the program", "Statement to display data", "Statement to end the program", "Statement to calculate math"],
                ga: ["Ráiteas chun sonraí a ghabháil don chlár", "Ráiteas chun sonraí a thaispeáint", "Ráiteas chun deireadh a chur leis an gclár", "Ráiteas chun matamaitic a ríomh"]
            },
            correct: 0,
            category: "imperative"
        },
        {
            id: 19,
            question: {
                en: "Which construct handles repeating code?",
                ga: "Cén struchtúr a láimhseálann cód a athrá?"
            },
            options: {
                en: ["Selection", "Sequence", "Iteration", "assignment"],
                ga: ["Roghnú", "Seicheamh", "Atriall", "Sannachán"]
            },
            correct: 2,
            category: "imperative"
        },
        {
            id: 20,
            question: {
                en: "Which defines 'Polymorphism' (associated with OOP)?",
                ga: "Cé acu a shainíonn 'Ilmhoirfeacht' (bainteach le OOP)?"
            },
            options: {
                en: ["Using one name for many forms/behaviors", "Writing code in multiple languages", "Using many variables", "Creating multiple files"],
                ga: ["Úsáid ainm amháin do go leor foirmeacha/iompraíochtaí", "Cód a scríobh i dteangacha iolracha", "Úsáid go leor athróga", "Ilchomhaid a chruthú"]
            },
            correct: 0,
            category: "oop"
        },
        {
            id: 21,
            question: {
                en: "What does `x = x + 1` typically represent?",
                ga: "Cad a léiríonn `x = x + 1` go hiondúil?"
            },
            options: {
                en: ["A syntax error", "Incrementing a variable", "Declaring a constant", "Defining a class"],
                ga: ["Earráid chomhréire", "Athróg a incrimint", "Tairiseach a dhearbhú", "Aicme a shainmhíniú"]
            },
            correct: 1,
            category: "imperative"
        },
        {
            id: 22,
            question: {
                en: "Which is a valid boolean value?",
                ga: "Cé acu is luach boole bailí?"
            },
            options: {
                en: ["10", "True", "String", "Array"],
                ga: ["10", "Fíor", "Teaghrán", "Eagar"]
            },
            correct: 1,
            category: "imperative"
        },
        {
            id: 23,
            question: {
                en: "What is an 'Integer'?",
                ga: "Cad is 'Slánuimhir' ann?"
            },
            options: {
                en: ["A whole number", "A decimal number", "A text string", "A boolean"],
                ga: ["Slánuimhir", "Uimhir dheachúlach", "Teaghrán téacs", "Boole"]
            },
            correct: 0,
            category: "terms"
        },
        {
            id: 24,
            question: {
                en: "A 'Float' or 'Real' variable stores:",
                ga: "Stórálann athróg 'Float' nó 'Real':"
            },
            options: {
                en: ["Text", "Whole numbers only", "Numbers with decimal points", "True/False"],
                ga: ["Téacs", "Slánuimhreacha amháin", "Uimhreacha le pointí deachúlacha", "Fíor/Bréagach"]
            },
            correct: 2,
            category: "terms"
        },
        {
            id: 25,
            question: {
                en: "What allows properties to be passed from a parent class to a child class?",
                ga: "Cad a ligeann d’airíonna a bheith curtha ar aghaidh ó aicme tuismitheora go haicme linbh?"
            },
            options: {
                en: ["Encapsulation", "Polymorphism", "Inheritance", "Abstraction"],
                ga: ["Cuimsiú", "Ilmhoirfeacht", "Oidhreacht", "Astarraingt"]
            },
            correct: 2,
            category: "oop"
        },
        {
            id: 26,
            question: {
                en: "What is the difference between a variable and a constant?",
                ga: "Cad é an difríocht idir athróg agus tairiseach?"
            },
            options: {
                en: ["No difference", "Variable can change, constant cannot", "Constant can change, variable cannot", "Variable is text, constant is number"],
                ga: ["Níl aon difríocht", "Is féidir le hathróg athrú, ní féidir le tairiseach", "Is féidir le tairiseach athrú, ní féidir le hathróg", "Is téacs é athróg, is uimhir é tairiseach"]
            },
            correct: 1,
            category: "terms"
        },
        {
            id: 27,
            question: {
                en: "Which code structure runs 'While' a condition is true?",
                ga: "Cén struchtúr cód a ritheann 'Fad is' atá coinníoll fíor?"
            },
            options: {
                en: ["Sequence", "Selection", "Iteration (Loop)", "Declaration"],
                ga: ["Seicheamh", "Roghnú", "Atriall (Lúb)", "Dearbhú"]
            },
            correct: 2,
            category: "imperative"
        },
        {
            id: 28,
            question: {
                en: "If `age = 15` and `IF age > 18` is checked, what happens?",
                ga: "Má tá `aois = 15` agus má sheiceáiltear `MÁ aois > 18`, cad a tharlaíonn?"
            },
            options: {
                en: ["Code inside IF runs", "Code inside IF is skipped", "Error occurs", "Program crashes"],
                ga: ["Ritheann cód laistigh de MÁ", "Déantar scipeáil ar chód laistigh de MÁ", "Tarlaíonn earráid", "Tuairteanna clár"]
            },
            correct: 1,
            category: "imperative"
        },
        {
            id: 29,
            question: {
                en: "What is an index in an array?",
                ga: "Cad é innéacs in eagar?"
            },
            options: {
                en: ["The value inside", "The position number of an item", "The size of the array", "The name of the array"],
                ga: ["An luach taobh istigh", "Uimhir suímh míre", "Méid an eagair", "Ainm an eagair"]
            },
            correct: 1,
            category: "imperative"
        },
        {
            id: 30,
            question: {
                en: "Source code is translated into what before execution?",
                ga: "Aistrítear cód foinseach go cad roimh fhorghníomhú?"
            },
            options: {
                en: ["High-level language", "Machine Code / Object Code", "Pseudo-code", "Flowchart"],
                ga: ["Teanga ardleibhéil", "Meaisínchód / Cód Oibiachta", "Bréagchód", "Sreabhchairt"]
            },
            correct: 1,
            category: "terms"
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
            imperative: 'bg-blue-100 text-blue-800',
            oop: 'bg-green-100 text-green-800',
            terms: 'bg-purple-100 text-purple-800'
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

export default Unit4ProgrammingConstructsQuiz;
