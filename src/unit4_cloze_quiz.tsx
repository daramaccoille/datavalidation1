import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, FileCode, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';

interface Blank {
    index: number;
    options: string[];
    correct: string;
}

interface ClozeQuestion {
    id: number;
    title: Record<Language, string>;
    scenario: Record<Language, string>;
    // The code template with placeholders like {{0}}, {{1}}
    codeLines: string[];
    blanks: Blank[];
}

type Translation = {
    title: string;
    subtitle: string;
    yourScore: string;
    resetQuiz: string;
    submitAnswers: string;
    instructions: string;
};

const Unit4ClozeQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');
    // answers[questionId][blankIndex] = selectedValue
    const [answers, setAnswers] = useState<Record<number, Record<number, string>>>({});
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [collapsed, setCollapsed] = useState<Set<number>>(new Set());

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Algorithm Correction",
            subtitle: "Fill in the missing logic to make the algorithms work",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            instructions: "Read the scenario and select the correct code segment from the dropdown menus to complete the algorithm."
        },
        ga: {
            title: "Aonad 4: Ceartú Algartam",
            subtitle: "Líon na bearnaí chun go n-oibreoidh na halgartaim",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            instructions: "Léigh an cás agus roghnaigh an mhír chóid cheart ó na roghchláir anuas chun an t-algartam a chomhlánú."
        }
    };

    const questions: ClozeQuestion[] = [
        // 1. RentTents (User provided)
        {
            id: 1,
            title: { en: "RentTents Booking System", ga: "Córas Áirithinte RentTents" },
            scenario: {
                en: `RentTents rents camping equipment. 
- Tents cost £30.00/night without cooking equipment.
- Tents cost £40.00/night with cooking equipment.
- Max rental is 7 nights.
- Cleaning fee is £7.00.
Complete the algorithm to calculate TotalCost or output error if nights > 7.`,
                ga: `Cuireann RentTents trealamh campála ar cíos.
- Cosnaíonn pubaill £30.00/oíche gan trealamh cócaireachta.
- Cosnaíonn pubaill £40.00/oíche le trealamh cócaireachta.
- Uasmhéid cíosa ná 7 n-oíche.
- Is é £7.00 an táille ghlantacháin.
Comhlánaigh an t-algartam chun TotalCost a ríomh nó earráid a aschur má tá oícheanta > 7.`
            },
            codeLines: [
                "OUTPUT \"How many nights hire are required?\"",
                "INPUT NumberOfNights",
                "OUTPUT \"Is cooking equipment required? (Y/N)\"",
                "INPUT EquipmentRequired",
                "IF NumberOfNights <= {{0}} THEN",
                "  IF EquipmentRequired = {{1}} THEN",
                "    HireCost = {{2}}",
                "  ELSE",
                "    HireCost = {{3}}",
                "  ENDIF",
                "  TotalCost = ({{4}} * {{5}}) + {{6}}",
                "  OUTPUT {{7}}",
                "ELSE",
                "  OUTPUT {{8}}",
                "ENDIF"
            ],
            blanks: [
                { index: 0, options: ["7", "14", "30", "0"], correct: "7" },
                { index: 1, options: ["'Y'", "'N'", "TRUE", "30"], correct: "'Y'" },
                { index: 2, options: ["30.00", "40.00", "7.00", "10.00"], correct: "40.00" },
                { index: 3, options: ["30.00", "40.00", "0.00", "7.00"], correct: "30.00" },
                { index: 4, options: ["NumberOfNights", "HireCost", "7", "40"], correct: "NumberOfNights" },
                { index: 5, options: ["HireCost", "EquipmentRequired", "7", "30"], correct: "HireCost" },
                { index: 6, options: ["7.00", "30.00", "40.00", "0.00"], correct: "7.00" },
                { index: 7, options: ["TotalCost", "HireCost", "NumberOfNights", "Error"], correct: "TotalCost" },
                { index: 8, options: ["\"Error: Max 7 nights\"", "\"Total: £0\"", "\"Invalid Equipment\"", "TotalCost"], correct: "\"Error: Max 7 nights\"" }
            ]
        },
        // 2. Theme Park Ticket System
        {
            id: 2,
            title: { en: "Theme Park Tickets", ga: "Ticéid Páirce Téama" },
            scenario: {
                en: `A theme park charges entry based on height.
- Persons under 1.2m cost £15.00.
- Persons 1.2m or over cost £25.00.
- A family discount of £5.00 is applied if buying 4 or more tickets.
Complete the logic snippet.`,
                ga: `Gearrann páirc téama táille iontrála bunaithe ar airde.
- Cosnaíonn daoine faoi 1.2m £15.00.
- Cosnaíonn daoine 1.2m nó níos mó £25.00.
- Cuirtear lascaine teaghlaigh £5.00 i bhfeidhm má cheannaítear 4 thicéad nó níos mó.
Comhlánaigh an mhír loighce.`
            },
            codeLines: [
                "INPUT Height",
                "INPUT NumTickets",
                "IF Height < {{0}} THEN",
                "  TicketPrice = {{1}}",
                "ELSE",
                "  TicketPrice = {{2}}",
                "ENDIF",
                "BaseTotal = NumTickets * TicketPrice",
                "IF NumTickets >= {{3}} THEN",
                "  FinalTotal = BaseTotal - {{4}}",
                "ELSE",
                "  FinalTotal = {{5}}",
                "ENDIF",
                "OUTPUT FinalTotal"
            ],
            blanks: [
                { index: 0, options: ["1.2", "1.5", "2.0", "1.0"], correct: "1.2" },
                { index: 1, options: ["15.00", "25.00", "5.00", "10.00"], correct: "15.00" },
                { index: 2, options: ["25.00", "15.00", "50.00", "5.00"], correct: "25.00" },
                { index: 3, options: ["3", "4", "5", "6"], correct: "4" },
                { index: 4, options: ["5.00", "15.00", "10.00", "25.00"], correct: "5.00" },
                { index: 5, options: ["BaseTotal", "0", "TicketPrice", "FinalTotal"], correct: "BaseTotal" }
            ]
        },
        // 3. Airline Baggage Check
        {
            id: 3,
            title: { en: "Airline Baggage Check", ga: "Seiceáil Bagáiste Aerlíne" },
            scenario: {
                en: `An airline allows 20kg of luggage per passenger.
- If weight is 20kg or less, cost is £0.
- If weight is over 20kg, charge £10 for every extra kg.
Example: 22kg = 2kg excess * 10 = £20.`,
                ga: `Ceadaíonn aerlíne 20kg bagáiste in aghaidh an phaisinéara.
- Má tá an meáchan 20kg nó níos lú, is é £0 an costas.
- Má tá an meáchan os cionn 20kg, gearr £10 in aghaidh gach kg breise.
Sampla: 22kg = 2kg breise * 10 = £20.`
            },
            codeLines: [
                "INPUT BagWeight",
                "IF BagWeight > {{0}} THEN",
                "  ExcessWeight = BagWeight - {{1}}",
                "  Charge = ExcessWeight * {{2}}",
                "ELSE",
                "  Charge = {{3}}",
                "ENDIF",
                "OUTPUT Charge"
            ],
            blanks: [
                { index: 0, options: ["20", "10", "15", "25"], correct: "20" },
                { index: 1, options: ["20", "0", "BagWeight", "10"], correct: "20" },
                { index: 2, options: ["10", "20", "1", "5"], correct: "10" },
                { index: 3, options: ["0", "10", "20", "ExcessWeight"], correct: "0" }
            ]
        },
        // 4. Online Grading System
        {
            id: 4,
            title: { en: "Exam Grading", ga: "Grádú Scrúduithe" },
            scenario: {
                en: `A student passes if Score is 40 or more.
However, scores cannot be negative or over 100.
Output "Pass", "Fail", or "Invalid Score".`,
                ga: `Éiríonn le mac léinn má tá an Scór 40 nó níos mó.
Mar sin féin, ní féidir le scóir a bheith diúltach nó os cionn 100.
Aschur "Pass", "Fail", nó "Invalid Score".`
            },
            codeLines: [
                "INPUT Score",
                "IF Score < 0 OR Score > {{0}} THEN",
                "  OUTPUT \"Invalid Score\"",
                "ELSE",
                "  IF Score >= {{1}} THEN",
                "    OUTPUT \"Pass\"",
                "  ELSE",
                "    OUTPUT \"Fail\"",
                "  ENDIF",
                "ENDIF"
            ],
            blanks: [
                { index: 0, options: ["100", "40", "50", "99"], correct: "100" },
                { index: 1, options: ["40", "50", "30", "100"], correct: "40" }
            ]
        },
        // 5. Coffee Shop Loyalty
        {
            id: 5,
            title: { en: "Coffee Shop Loyalty", ga: "Dílseacht Siopa Caife" },
            scenario: {
                en: `Buy 9 coffees, get the 10th free.
Cost is £3.00 per coffee.
Input is number of coffees ordered. Note: This simple algo calculates price for a bulk order.`,
                ga: `Ceannaigh 9 gcaife, faigh an 10ú ceann saor in aisce.
Is é £3.00 an costas in aghaidh an chaife.
Is é an t-ionchur ná líon na gcaife a ordaíodh.`
            },
            codeLines: [
                "INPUT CoffeesOrdered",
                "FreeCoffees = CoffeesOrdered DIV {{0}}",
                "PaidCoffees = CoffeesOrdered - {{1}}",
                "TotalCost = PaidCoffees * {{2}}",
                "OUTPUT TotalCost"
            ],
            blanks: [
                { index: 0, options: ["10", "9", "3", "5"], correct: "10" },
                { index: 1, options: ["FreeCoffees", "10", "1", "0"], correct: "FreeCoffees" },
                { index: 2, options: ["3.00", "9.00", "0.00", "10.00"], correct: "3.00" }
            ]
        },
        // 6. Speeding Camera
        {
            id: 6,
            title: { en: "Speeding Camera", ga: "Ceamara Luais" },
            scenario: {
                en: `Speed limit is 60.
If Speed > 60, Fine is £50 plus £5 for every mph over the limit.
Max fine is capped at £200.`,
                ga: `Is é 60 an teorainn luais.
Má tá Luas > 60, is é £50 an fíneáil móide £5 do gach mph os cionn na teorann.
Tá an t-uasmhéid fíneála teoranta ag £200.`
            },
            codeLines: [
                "INPUT Speed",
                "IF Speed > {{0}} THEN",
                "  Excess = Speed - 60",
                "  Fine = 50 + (Excess * {{1}})",
                "  IF Fine > 200 THEN",
                "    Fine = {{2}}",
                "  ENDIF",
                "  OUTPUT Fine",
                "ELSE",
                "  OUTPUT \"No Fine\"",
                "ENDIF"
            ],
            blanks: [
                { index: 0, options: ["60", "50", "70", "0"], correct: "60" },
                { index: 1, options: ["5", "10", "50", "60"], correct: "5" },
                { index: 2, options: ["200", "50", "0", "100"], correct: "200" }
            ]
        },
        // 7. Temperature Alarm
        {
            id: 7,
            title: { en: "Temperature Alarm", ga: "Aláram Teochta" },
            scenario: {
                en: `Monitor checks 3 readings. If ANY reading is > 40, alarm sounds.
Count how many high readings there are.`,
                ga: `Seiceálann an monatóir 3 léamh. Má tá AON léamh > 40, fuaimeann an t-aláram.
Comhair cé mhéad léamh ard atá ann.`
            },
            codeLines: [
                "HighCount = 0",
                "FOR K = 1 TO {{0}}",
                "  INPUT Temp",
                "  IF Temp > {{1}} THEN",
                "    HighCount = HighCount + 1",
                "  ENDIF",
                "ENDFOR",
                "IF HighCount > 0 THEN",
                "  OUTPUT \"Alarm!\"",
                "ELSE",
                "  OUTPUT \"Safe\"",
                "ENDIF"
            ],
            blanks: [
                { index: 0, options: ["3", "1", "40", "10"], correct: "3" },
                { index: 1, options: ["40", "3", "0", "100"], correct: "40" }
            ]
        }
    ];

    const t = translations[language];

    const handleSelect = (questionId: number, blankIndex: number, value: string) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: {
                ...(prev[questionId] || {}),
                [blankIndex]: value
            }
        }));
    };

    const toggleCollapse = (id: number) => {
        const newCollapsed = new Set(collapsed);
        if (newCollapsed.has(id)) {
            newCollapsed.delete(id);
        } else {
            newCollapsed.add(id);
        }
        setCollapsed(newCollapsed);
    }

    const calculateResults = () => {
        let totalBlanks = 0;
        let correctBlanks = 0;

        questions.forEach(q => {
            q.blanks.forEach(b => {
                totalBlanks++;
                const userVal = answers[q.id]?.[b.index];
                if (userVal === b.correct) {
                    correctBlanks++;
                }
            });
        });

        return { correctBlanks, totalBlanks };
    };

    const handleSubmit = () => {
        const { correctBlanks, totalBlanks } = calculateResults();
        setScore(Math.round((correctBlanks / totalBlanks) * 100));
        setSubmitted(true);
        // Expand all on submit to show errors
        setCollapsed(new Set());
    };

    const handleReset = () => {
        setAnswers({});
        setSubmitted(false);
        setScore(0);
        setCollapsed(new Set());
    };

    // Helper to extract segments and render dropdowns
    const renderCodeLine = (q: ClozeQuestion, line: string, lineIdx: number) => {
        const parts = line.split(/(\{\{\d+\}\})/g);

        return (
            <div key={lineIdx} className="font-mono text-gray-300 whitespace-pre-wrap leading-loose">
                {parts.map((part, idx) => {
                    if (part.match(/^\{\{\d+\}\}$/)) {
                        const blankIndex = parseInt(part.replace(/[{}]/g, ''));
                        const blank = q.blanks.find(b => b.index === blankIndex);
                        if (!blank) return null;

                        const userValue = answers[q.id]?.[blankIndex] || "";
                        const isCorrect = userValue === blank.correct;
                        const borderColor = submitted
                            ? (isCorrect ? "border-green-500 bg-green-900/30 text-green-200" : "border-red-500 bg-red-900/30 text-red-200")
                            : "border-indigo-500 bg-gray-800 text-white focus:border-indigo-400";

                        return (
                            <select
                                key={idx}
                                value={userValue}
                                onChange={(e) => !submitted && handleSelect(q.id, blankIndex, e.target.value)}
                                disabled={submitted}
                                className={`
                                    mx-1 px-3 py-1 rounded border-2 outline-none appearance-none cursor-pointer
                                    font-bold transition-all
                                    ${borderColor}
                                `}
                            >
                                <option value="" disabled className="text-gray-500">?</option>
                                {blank.options.map(opt => (
                                    <option key={opt} value={opt} className="text-black">{opt}</option>
                                ))}
                            </select>
                        );
                    }
                    return <span key={idx}>{part}</span>;
                })}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                    <div className="mb-6 border-b pb-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-800 mb-2">{t.title}</h1>
                                <p className="text-gray-600 font-medium">{t.subtitle}</p>
                            </div>

                            {!submitted && (
                                <button
                                    onClick={() => setLanguage(language === 'en' ? 'ga' : 'en')}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition w-40 font-bold shadow-md"
                                >
                                    {language === 'en' ? 'Gaeilge' : 'English'}
                                </button>
                            )}
                        </div>
                        <div className="mt-4 p-4 bg-blue-50 text-blue-800 rounded-lg flex items-start gap-3">
                            <CheckCircle className="shrink-0 mt-1" size={20} />
                            <p>{t.instructions}</p>
                        </div>
                    </div>

                    {submitted && (
                        <div className={`p-6 rounded-xl mb-8 flex items-center justify-between shadow-sm animate-fadeIn ${score >= 70 ? 'bg-green-100 border-2 border-green-300' : 'bg-yellow-100 border-2 border-yellow-300'}`}>
                            <div>
                                <h2 className="text-2xl font-bold mb-1">{t.yourScore}: {score}%</h2>
                                <p className="text-gray-700">
                                    {calculateResults().correctBlanks} / {calculateResults().totalBlanks} blanks correct
                                </p>
                            </div>
                            <button
                                onClick={handleReset}
                                className="flex items-center gap-2 px-6 py-3 bg-white rounded-lg hover:bg-gray-50 transition-colors shadow-sm font-semibold text-gray-700"
                            >
                                <RotateCcw size={20} />
                                {t.resetQuiz}
                            </button>
                        </div>
                    )}

                    <div className="space-y-8">
                        {questions.map((q, idx) => {
                            const isCollapsed = collapsed.has(q.id);

                            return (
                                <div key={q.id} className="border-2 border-gray-100 rounded-xl overflow-hidden shadow-sm bg-white">
                                    <div
                                        className="bg-gray-50 p-4 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition"
                                        onClick={() => toggleCollapse(q.id)}
                                    >
                                        <h3 className="font-bold text-xl text-gray-800">
                                            {idx + 1}. {q.title[language]}
                                        </h3>
                                        {isCollapsed ? <ChevronDown /> : <ChevronUp />}
                                    </div>

                                    {!isCollapsed && (
                                        <div className="p-6">
                                            <div className="mb-6 p-4 bg-yellow-50 text-yellow-900 rounded-lg border-l-4 border-yellow-400">
                                                <p className="whitespace-pre-wrap font-sans leading-relaxed">
                                                    {q.scenario[language]}
                                                </p>
                                            </div>

                                            <div className="bg-gray-900 p-6 rounded-xl shadow-inner relative overflow-x-auto">
                                                <div className="absolute top-2 right-4 text-gray-500 font-mono text-xs select-none">
                                                    PSEUDOCODE
                                                </div>
                                                <div className="space-y-1">
                                                    {q.codeLines.map((line, i) => renderCodeLine(q, line, i))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-center mt-12 pb-8">
                        <button
                            onClick={handleSubmit}
                            disabled={submitted}
                            className="px-12 py-4 bg-indigo-600 text-white rounded-xl shadow-xl hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition transform hover:scale-105 font-bold text-lg"
                        >
                            {t.submitAnswers}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Unit4ClozeQuiz;
