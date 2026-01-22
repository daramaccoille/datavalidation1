import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp, Table } from 'lucide-react';

type Language = 'en' | 'ga';
type LogicType = 'AND' | 'OR' | 'NOT' | 'COMPLEX';

interface TableRow {
    inputs: number[];
    output: number;
}

interface LogicChallenge {
    id: number;
    type: LogicType;
    title: Record<Language, string>;
    description: Record<Language, string>;
    inputs: string[]; // Label for inputs e.g., ["A", "B", "C"]
    rows: TableRow[];
}

type Translation = {
    title: string;
    subtitle: string;
    yourScore: string;
    resetQuiz: string;
    submitAnswers: string;
    keyConcepts: string;
    output: string;
    correct: string;
    incorrect: string;
    clickToToggle: string;
    conceptsT: {
        not: string;
        and: string;
        or: string;
        complex: string;
    };
};

const Unit4TruthTablesQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');
    // Store answers as: { questionId: { rowIndex: userValue } }
    const [answers, setAnswers] = useState<Record<number, Record<number, number>>>({});
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [showConcepts, setShowConcepts] = useState(true);

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Truth Tables",
            subtitle: "Complete the truth tables for NOT, AND, OR, and combined gates",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            keyConcepts: "Logic Gate Rules",
            output: "Output",
            correct: "Correct",
            incorrect: "Incorrect",
            clickToToggle: "Click value to toggle (0/1)",
            conceptsT: {
                not: "NOT Gate: Inverts the input. If Input is 1, Output is 0.",
                and: "AND Gate: True (1) only if BOTH inputs are True (1).",
                or: "OR Gate: True (1) if AT LEAST ONE input is True (1).",
                complex: "Combinations: Solve parentheses first! e.g., for (A AND B) OR C, solve A AND B, then OR with C."
            }
        },
        ga: {
            title: "Aonad 4: Táblaí Fírinne",
            subtitle: "Líon na táblaí fírinne le haghaidh geataí NOT, AND, OR, agus geataí comhcheangailte",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            keyConcepts: "Rialacha Geata Loighce",
            output: "Aschur",
            correct: "Ceart",
            incorrect: "Mícheart",
            clickToToggle: "Cliceáil chun athrú (0/1)",
            conceptsT: {
                not: "Geata NOT: Inbhéartaíonn an t-ionchur. Má tá an t-iomchur 1, is é an t-aschur 0.",
                and: "Geata AND: Fíor (1) ach amháin má tá an dá ionchur Fíor (1).",
                or: "Geata OR: Fíor (1) má tá ar a laghad ionchur amháin Fíor (1).",
                complex: "Teaglaim: Réitigh lúibíní ar dtús! m.sh., le haghaidh (A AND B) OR C, réitigh A AND B, ansin OR le C."
            }
        }
    };

    const challenges: LogicChallenge[] = [
        // Standard Gates
        {
            id: 1,
            type: 'NOT',
            title: { en: "NOT A", ga: "NOT A" },
            description: { en: "Output is NOT A", ga: "Is é an t-aschur NOT A" },
            inputs: ["A"],
            rows: [
                { inputs: [0], output: 1 },
                { inputs: [1], output: 0 }
            ]
        },
        {
            id: 2,
            type: 'AND',
            title: { en: "A AND B", ga: "A AND B" },
            description: { en: "Output is 1 only if A and B are 1", ga: "Is é 1 an t-aschur ach amháin má tá A agus B 1" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 0 },
                { inputs: [0, 1], output: 0 },
                { inputs: [1, 0], output: 0 },
                { inputs: [1, 1], output: 1 }
            ]
        },
        {
            id: 3,
            type: 'OR',
            title: { en: "A OR B", ga: "A OR B" },
            description: { en: "Output is 1 if A or B is 1", ga: "Is é 1 an t-aschur má tá A nó B 1" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 0 },
                { inputs: [0, 1], output: 1 },
                { inputs: [1, 0], output: 1 },
                { inputs: [1, 1], output: 1 }
            ]
        },

        // Complex Combinations
        {
            id: 4,
            type: 'COMPLEX',
            title: { en: "NOT (A AND B) [NAND]", ga: "NOT (A AND B) [NAND]" },
            description: { en: "Calculates NOT (A AND B)", ga: "Ríomhann sé NOT (A AND B)" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 1 },
                { inputs: [0, 1], output: 1 },
                { inputs: [1, 0], output: 1 },
                { inputs: [1, 1], output: 0 }
            ]
        },
        {
            id: 5,
            type: 'COMPLEX',
            title: { en: "NOT (A OR B) [NOR]", ga: "NOT (A OR B) [NOR]" },
            description: { en: "Calculates NOT (A OR B)", ga: "Ríomhann sé NOT (A OR B)" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 1 },
                { inputs: [0, 1], output: 0 },
                { inputs: [1, 0], output: 0 },
                { inputs: [1, 1], output: 0 }
            ]
        },
        {
            id: 6,
            type: 'COMPLEX',
            title: { en: "A AND (NOT B)", ga: "A AND (NOT B)" },
            description: { en: "Calculates A AND (NOT B)", ga: "Ríomhann sé A AND (NOT B)" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 0 }, // 0 AND 1 = 0
                { inputs: [0, 1], output: 0 }, // 0 AND 0 = 0
                { inputs: [1, 0], output: 1 }, // 1 AND 1 = 1
                { inputs: [1, 1], output: 0 }  // 1 AND 0 = 0
            ]
        },
        {
            id: 7,
            type: 'COMPLEX',
            title: { en: "(NOT A) OR B", ga: "(NOT A) OR B" },
            description: { en: "Calculates (NOT A) OR B", ga: "Ríomhann sé (NOT A) OR B" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 1 }, // 1 OR 0 = 1
                { inputs: [0, 1], output: 1 }, // 1 OR 1 = 1
                { inputs: [1, 0], output: 0 }, // 0 OR 0 = 0
                { inputs: [1, 1], output: 1 }  // 0 OR 1 = 1
            ]
        },
        {
            id: 8,
            type: 'COMPLEX',
            title: { en: "(A AND B) OR C", ga: "(A AND B) OR C" },
            description: { en: "Calculates (A AND B) OR C", ga: "Ríomhann sé (A AND B) OR C" },
            inputs: ["A", "B", "C"],
            rows: [
                { inputs: [0, 0, 0], output: 0 },
                { inputs: [0, 0, 1], output: 1 },
                { inputs: [0, 1, 0], output: 0 },
                { inputs: [0, 1, 1], output: 1 },
                { inputs: [1, 0, 0], output: 0 },
                { inputs: [1, 0, 1], output: 1 },
                { inputs: [1, 1, 0], output: 1 },
                { inputs: [1, 1, 1], output: 1 }
            ]
        },
        {
            id: 9,
            type: 'COMPLEX',
            title: { en: "A OR (B AND C)", ga: "A OR (B AND C)" },
            description: { en: "Calculates A OR (B AND C)", ga: "Ríomhann sé A OR (B AND C)" },
            inputs: ["A", "B", "C"],
            rows: [
                { inputs: [0, 0, 0], output: 0 },
                { inputs: [0, 0, 1], output: 0 },
                { inputs: [0, 1, 0], output: 0 },
                { inputs: [0, 1, 1], output: 1 }, // 0 OR (1 AND 1) = 1
                { inputs: [1, 0, 0], output: 1 },
                { inputs: [1, 0, 1], output: 1 },
                { inputs: [1, 1, 0], output: 1 },
                { inputs: [1, 1, 1], output: 1 }
            ]
        },
        {
            id: 10,
            type: 'COMPLEX',
            title: { en: "(A OR B) AND (NOT C)", ga: "(A OR B) AND (NOT C)" },
            description: { en: "Calculates (A OR B) AND (NOT C)", ga: "Ríomhann sé (A OR B) AND (NOT C)" },
            inputs: ["A", "B", "C"],
            rows: [
                { inputs: [0, 0, 0], output: 0 },
                { inputs: [0, 0, 1], output: 0 },
                { inputs: [0, 1, 0], output: 1 }, // (0 OR 1) AND 1 = 1
                { inputs: [0, 1, 1], output: 0 },
                { inputs: [1, 0, 0], output: 1 }, // (1 OR 0) AND 1 = 1
                { inputs: [1, 0, 1], output: 0 },
                { inputs: [1, 1, 0], output: 1 },
                { inputs: [1, 1, 1], output: 0 }
            ]
        },
        {
            id: 11,
            type: 'COMPLEX',
            title: { en: "(A AND B) OR (NOT A)", ga: "(A AND B) OR (NOT A)" },
            description: { en: "Calculates (A AND B) OR (NOT A)", ga: "Ríomhann sé (A AND B) OR (NOT A)" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 1 },
                { inputs: [0, 1], output: 1 },
                { inputs: [1, 0], output: 0 },
                { inputs: [1, 1], output: 1 } // (1 AND 1) OR 0 = 1
            ]
        },
        {
            id: 12,
            type: 'COMPLEX',
            title: { en: "A XOR B", ga: "A XOR B" },
            description: { en: "Exclusive OR: (A AND NOT B) OR (NOT A AND B)", ga: "OR Eisiach: (A AND NOT B) OR (NOT A AND B)" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 0 },
                { inputs: [0, 1], output: 1 },
                { inputs: [1, 0], output: 1 },
                { inputs: [1, 1], output: 0 }
            ]
        },
        {
            id: 13,
            type: 'COMPLEX',
            title: { en: "NOT (A AND B AND C)", ga: "NOT (A AND B AND C)" },
            description: { en: "NAND Logic on 3 inputs", ga: "Loighic NAND ar 3 ionchur" },
            inputs: ["A", "B", "C"],
            rows: [
                { inputs: [0, 0, 0], output: 1 },
                { inputs: [0, 0, 1], output: 1 },
                { inputs: [0, 1, 0], output: 1 },
                { inputs: [0, 1, 1], output: 1 },
                { inputs: [1, 0, 0], output: 1 },
                { inputs: [1, 0, 1], output: 1 },
                { inputs: [1, 1, 0], output: 1 },
                { inputs: [1, 1, 1], output: 0 } // Only 0 if ALL are 1
            ]
        },
        {
            id: 14,
            type: 'COMPLEX',
            title: { en: "(A XOR B) AND C", ga: "(A XOR B) AND C" },
            description: { en: "Calculates (A XOR B) AND C", ga: "Ríomhann sé (A XOR B) AND C" },
            inputs: ["A", "B", "C"],
            rows: [
                { inputs: [0, 0, 0], output: 0 },
                { inputs: [0, 0, 1], output: 0 },
                { inputs: [0, 1, 0], output: 0 }, // XOR is 1, but C is 0 -> 0
                { inputs: [0, 1, 1], output: 1 }, // XOR is 1, C is 1 -> 1
                { inputs: [1, 0, 0], output: 0 },
                { inputs: [1, 0, 1], output: 1 }, // XOR is 1, C is 1 -> 1
                { inputs: [1, 1, 0], output: 0 },
                { inputs: [1, 1, 1], output: 0 }
            ]
        },
        {
            id: 15,
            type: 'COMPLEX',
            title: { en: "P=A OR B, R=NOT P", ga: "P=A OR B, R=NOT P" },
            description: { en: "Effectively NOT (A OR B) (NOR)", ga: "Éifeachtach NOT (A OR B) (NOR)" },
            inputs: ["A", "B"],
            rows: [
                { inputs: [0, 0], output: 1 },
                { inputs: [0, 1], output: 0 },
                { inputs: [1, 0], output: 0 },
                { inputs: [1, 1], output: 0 }
            ]
        }
    ];

    const t = translations[language];

    const handleCellClick = (challengeId: number, rowIndex: number) => {
        if (submitted) return;

        setAnswers(prev => {
            const challengeAnswers = prev[challengeId] || {};
            const currentValue = challengeAnswers[rowIndex] ?? 0; // Default to 0 if not set
            // Toggle beween 0 and 1, or set to 1 if undefined
            const newValue = currentValue === 0 ? 1 : 0;

            return {
                ...prev,
                [challengeId]: {
                    ...challengeAnswers,
                    [rowIndex]: newValue
                }
            };
        });
    };

    const calculateResults = () => {
        let totalCells = 0;
        let correctCells = 0;

        challenges.forEach(c => {
            c.rows.forEach((row, rIndex) => {
                totalCells++;
                const userVal = answers[c.id]?.[rIndex] ?? 0; // Treat undefined as 0
                if (userVal === row.output) {
                    correctCells++;
                }
            });
        });

        return { correctCells, totalCells };
    };

    const handleSubmit = () => {
        const { correctCells, totalCells } = calculateResults();
        setCorrectCount(correctCells);
        setScore(Math.round((correctCells / totalCells) * 100));
        setSubmitted(true);
    };

    const handleReset = () => {
        setAnswers({});
        setSubmitted(false);
        setScore(0);
        setCorrectCount(0);
    };

    const getCardColor = (type: LogicType) => {
        switch (type) {
            case 'NOT': return 'border-orange-200 bg-orange-50';
            case 'AND': return 'border-blue-200 bg-blue-50';
            case 'OR': return 'border-green-200 bg-green-50';
            case 'COMPLEX': return 'border-purple-200 bg-purple-50';
            default: return 'border-gray-200 bg-white';
        }
    };

    // Helper to check if a specific table is completely fully correct for visual feedback
    const isTableCorrect = (c: LogicChallenge) => {
        return c.rows.every((row, idx) => {
            const userVal = answers[c.id]?.[idx] ?? 0;
            return userVal === row.output;
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <div className="mb-6">
                        <h1 className="text-4xl font-bold text-gray-800 mb-2">{t.title}</h1>
                        <p className="text-gray-600 mb-6">{t.subtitle}</p>

                        {/* Concepts Toggle */}
                        <div className="bg-purple-50 border border-purple-100 rounded-lg p-6 mb-6">
                            <button
                                onClick={() => setShowConcepts(!showConcepts)}
                                className="flex items-center justify-between w-full text-left"
                            >
                                <h2 className="text-xl font-bold text-purple-900 flex items-center gap-2">
                                    <span className="text-2xl">💡</span>
                                    {t.keyConcepts}
                                </h2>
                                {showConcepts ? <ChevronUp className="text-purple-600" /> : <ChevronDown className="text-purple-600" />}
                            </button>

                            {showConcepts && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 animate-fadeIn">
                                    <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-orange-400">
                                        <div className="font-bold text-gray-700">NOT</div>
                                        <div className="text-sm text-gray-600">{t.conceptsT.not}</div>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-blue-400">
                                        <div className="font-bold text-gray-700">AND</div>
                                        <div className="text-sm text-gray-600">{t.conceptsT.and}</div>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-green-400">
                                        <div className="font-bold text-gray-700">OR</div>
                                        <div className="text-sm text-gray-600">{t.conceptsT.or}</div>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-purple-400">
                                        <div className="font-bold text-gray-700">Complex</div>
                                        <div className="text-sm text-gray-600">{t.conceptsT.complex}</div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Language Switch */}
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

                    {/* Score Display */}
                    {submitted && (
                        <div className={`p-4 rounded-lg mb-6 ${score >= 100 ? 'bg-green-100 border-2 border-green-300' : 'bg-yellow-100 border-2 border-yellow-300'}`}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-lg font-bold">
                                        {t.yourScore}: {score}% ({correctCount}/{challenges.reduce((acc, c) => acc + c.rows.length, 0)} cells)
                                    </span>
                                </div>
                                <button
                                    onClick={handleReset}
                                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
                                >
                                    <RotateCcw size={18} />
                                    {t.resetQuiz}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Tables Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {challenges.map((challenge) => {
                            const tableCorrect = submitted && isTableCorrect(challenge);

                            return (
                                <div
                                    key={challenge.id}
                                    className={`rounded-xl border-2 p-6 transition-all ${getCardColor(challenge.type)} ${tableCorrect ? 'ring-2 ring-green-400' : ''}`}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                                {challenge.title[language]}
                                                {submitted && tableCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                                                {submitted && !tableCorrect && <XCircle className="w-5 h-5 text-red-500" />}
                                            </h3>
                                            <p className="text-sm text-gray-600 mt-1">{challenge.description[language]}</p>
                                        </div>
                                    </div>

                                    <div className="overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">
                                        <table className="w-full text-center">
                                            <thead className="bg-gray-100 border-b border-gray-300">
                                                <tr>
                                                    {challenge.inputs.map((inputLabel, i) => (
                                                        <th key={i} className="py-2 px-3 text-gray-700 font-bold border-r border-gray-200 w-16">
                                                            {inputLabel}
                                                        </th>
                                                    ))}
                                                    <th className="py-2 px-3 text-gray-900 font-bold bg-gray-200">
                                                        {t.output}
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {challenge.rows.map((row, rIdx) => {
                                                    const userVal = answers[challenge.id]?.[rIdx] ?? 0;
                                                    const isRowCorrect = userVal === row.output;

                                                    return (
                                                        <tr key={rIdx} className="border-b last:border-0 hover:bg-gray-50">
                                                            {/* Inputs (Read only) */}
                                                            {row.inputs.map((val, i) => (
                                                                <td key={i} className="py-3 px-3 text-gray-600 border-r border-gray-100 font-mono">
                                                                    {val}
                                                                </td>
                                                            ))}

                                                            {/* Interactive Output Cell */}
                                                            <td className="p-1">
                                                                <button
                                                                    onClick={() => handleCellClick(challenge.id, rIdx)}
                                                                    disabled={submitted}
                                                                    className={`
                                    w-full h-10 rounded font-mono font-bold text-lg transition-all
                                    ${submitted
                                                                            ? (isRowCorrect ? 'bg-green-100 text-green-800 border-green-300' : 'bg-red-100 text-red-800 border-red-300')
                                                                            : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200'}
                                    ${submitted ? 'cursor-default' : 'cursor-pointer hover:shadow-md'}
                                  `}
                                                                    title={!submitted ? t.clickToToggle : (isRowCorrect ? t.correct : `${t.incorrect} (Expected: ${row.output})`)}
                                                                >
                                                                    {userVal}
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                    {!submitted && (
                                        <p className="text-xs text-center text-gray-400 mt-3 italic">
                                            {t.clickToToggle}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-center mt-10">
                        <button
                            onClick={handleSubmit}
                            disabled={submitted}
                            className="px-10 py-4 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all transform hover:scale-105 font-bold text-lg"
                        >
                            {t.submitAnswers}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Unit4TruthTablesQuiz;
