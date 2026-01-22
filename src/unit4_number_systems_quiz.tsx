import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp, Calculator } from 'lucide-react';

type Language = 'en' | 'ga';
type Complexity = 'Simple' | 'Medium' | 'Complex';

interface Question {
    id: number;
    question: Record<Language, string>;
    options: string[]; // Options kept simple strings, but can contain math symbols
    correct: number;
    complexity: Complexity;
    explanation: Record<Language, string>; // New field for "showing working out"
}

type Translation = {
    title: string;
    subtitle: string;
    yourScore: string;
    resetQuiz: string;
    submitAnswers: string;
    showOptions: string;
    keyConcepts: string;
    conceptsTitle: string;
    explanationTitle: string;
    conceptsT: {
        hex: string;
        binary: string;
        overflow: string;
    };
};

const Unit4NumberSystemsQuiz = () => {
    const [language, setLanguage] = useState<Language>('en');
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [showConcepts, setShowConcepts] = useState(true);
    const [revealed, setRevealed] = useState<Set<number>>(new Set());

    const translations: Record<Language, Translation> = {
        en: {
            title: "Unit 4: Number Systems",
            subtitle: "Hexadecimal, Binary conversions, Addition, and Overflow",
            yourScore: "Your Score",
            resetQuiz: "Reset Quiz",
            submitAnswers: "Submit Answers",
            showOptions: "Show Options",
            keyConcepts: "Conversion Rules",
            conceptsTitle: "Key Concepts & Methods",
            explanationTitle: "Working Out / Explanation",
            conceptsT: {
                hex: "Hexadecimal (Base 16): 0-9, then A=10, B=11, C=12, D=13, E=14, F=15. Each Hex digit = 4 Binary bits.",
                binary: "Binary Addition: 0+0=0, 0+1=1, 1+1=10 (0 carry 1), 1+1+1=11 (1 carry 1).",
                overflow: "Overflow: When the result of a calculation is too large to fit in the assigned memory bits (e.g., > 255 for 8-bit)."
            }
        },
        ga: {
            title: "Aonad 4: Córais Uimhreacha",
            subtitle: "Tiontaithe Heicsidheachúla, Dénártha, Suimiú, agus Tharshreabhadh",
            yourScore: "Do Scór",
            resetQuiz: "Athshocraigh an Tráth",
            submitAnswers: "Cuir Freagraí Isteach",
            showOptions: "Taispeáin Roghanna",
            keyConcepts: "Rialacha Tiontaithe",
            conceptsTitle: "Príomhchoincheapa & Modhanna",
            explanationTitle: "Míniú / Oibriú Amach",
            conceptsT: {
                hex: "Heicsidheachúil (Bonn 16): 0-9, ansin A=10, B=11, C=12, D=13, E=14, F=15. Gach digit Heics = 4 ghiotán Dénártha.",
                binary: "Suimiú Dénártha: 0+0=0, 0+1=1, 1+1=10 (0 iompar 1), 1+1+1=11 (1 iompar 1).",
                overflow: "Tharshreabhadh: Nuair a bhíonn toradh ríomhaireachta ró-mhór le luí sna giotáin chuimhne sannta (m.sh., > 255 do 8-giotán)."
            }
        }
    };

    const questions: Question[] = [
        // 1. Hex to Binary (1F)
        {
            id: 1,
            complexity: 'Simple',
            question: {
                en: "What is the Hexadecimal value '1F' as an 8-bit Binary pattern?",
                ga: "Cad é an luach Heicsidheachúil '1F' mar phatrún Dénártha 8-ngiotán?"
            },
            options: [
                "1111 0001",
                "0001 1010",
                "0001 1111", // Correct
                "1000 1111"
            ],
            correct: 2,
            explanation: {
                en: "1 = 0001, F (15) = 1111. Combined: 0001 1111.",
                ga: "1 = 0001, F (15) = 1111. Le chéile: 0001 1111."
            }
        },
        // 2. Hex to Decimal Working Out
        {
            id: 2,
            complexity: 'Medium',
            question: {
                en: "Which calculation correctly converts Hex '1F' to Denary?",
                ga: "Cén ríomh a thiontaíonn Heics '1F' go Deachúil i gceart?"
            },
            options: [
                "(1 × 10) + (5 × 1)",
                "(1 × 16) + (15 × 1)", // Correct
                "(1 × 16) + (16 × 1)",
                "(1 × 1) + (15 × 16)"
            ],
            correct: 1,
            explanation: {
                en: "Because Hex is Base 16: Column values are 16 and 1. '1' is in the 16s column, 'F' (15) is in the 1s column.",
                ga: "Toisc gur Bonn 16 é Heics: Is iad luachanna na gcolún ná 16 agus 1. Tá '1' sa cholún 16, tá 'F' (15) sa cholún 1."
            }
        },
        // 3. Hex 1F result
        {
            id: 3,
            complexity: 'Simple',
            question: {
                en: "What is the final Denary value of Hex '1F'?",
                ga: "Cad é luach Deachúil deiridh Heics '1F'?"
            },
            options: [
                "32",
                "16",
                "255",
                "31" // Correct
            ],
            correct: 3,
            explanation: {
                en: "16 + 15 = 31.",
                ga: "16 + 15 = 31."
            }
        },
        // 4. Binary Addition 1+1
        {
            id: 4,
            complexity: 'Simple',
            question: {
                en: "In Binary Addition, what is 1 + 1?",
                ga: "I Suimiú Dénártha, cad é 1 + 1?"
            },
            options: [
                "2",
                "0 carry 1 (10)", // Correct
                "1 carry 0 (01)",
                "11"
            ],
            correct: 1,
            explanation: {
                en: "1 + 1 = 2 (Decimal), which is 10 in Binary (0 carry 1).",
                ga: "1 + 1 = 2 (Deachúil), arb é 10 i nDénártha (0 iompar 1)."
            }
        },
        // 5. Binary Addition 1+1+1
        {
            id: 5,
            complexity: 'Medium',
            question: {
                en: "In Binary Addition, what is 1 + 1 + 1?",
                ga: "I Suimiú Dénártha, cad é 1 + 1 + 1?"
            },
            options: [
                "0 carry 1 (10)",
                "1 carry 0 (01)",
                "1 carry 1 (11)", // Correct
                "3"
            ],
            correct: 2,
            explanation: {
                en: "1 + 1 + 1 = 3 (Decimal), which is 11 in Binary (1 carry 1).",
                ga: "1 + 1 + 1 = 3 (Deachúil), arb é 11 i nDénártha (1 iompar 1)."
            }
        },
        // 6. Overflow Definition
        {
            id: 6,
            complexity: 'Simple',
            question: {
                en: "What is 'Overflow' in the context of binary addition?",
                ga: "Cad is 'Tharshreabhadh' i gcomhthéacs suimiú dénártha?"
            },
            options: [
                "When the result requires more bits than are available", // Correct
                "When the number is negative",
                "When you divide by zero",
                "When the binary number has too many zeros"
            ],
            correct: 0,
            explanation: {
                en: "e.g., adding 1 to 11111111 (8-bit) results in 100000000 (9-bit), causing overflow in an 8-bit system.",
                ga: "m.sh., agus 1 á chur le 11111111 (8-giotán) is é an toradh ná 100000000 (9-giotán), rud a fhágann go bhfuil tharshreabhadh i gcóras 8-giotán."
            }
        },
        // 7. Max 8-bit value
        {
            id: 7,
            complexity: 'Medium',
            question: {
                en: "What is the maximum denary value an 8-bit binary number can hold?",
                ga: "Cad é an luach deachúil uasta is féidir le huimhir dhénártha 8-giotán a shealbhú?"
            },
            options: [
                "100",
                "128",
                "255", // Correct
                "256"
            ],
            correct: 2,
            explanation: {
                en: "11111111 = 128+64+32+16+8+4+2+1 = 255. (2^8 - 1).",
                ga: "11111111 = 128+64+32+16+8+4+2+1 = 255. (2^8 - 1)."
            }
        },
        // 8. Addition Example
        {
            id: 8,
            complexity: 'Medium',
            question: {
                en: "Calculate 0101 + 0011 in Binary:",
                ga: "Ríomh 0101 + 0011 i Dénártha:"
            },
            options: [
                "0111",
                "1000", // Correct
                "1001",
                "1110"
            ],
            correct: 1,
            explanation: {
                en: "  0101 (5)\n+ 0011 (3)\n= 1000 (8)",
                ga: "  0101 (5)\n+ 0011 (3)\n= 1000 (8)"
            }
        },
        // 9. Hex 2C to Binary
        {
            id: 9,
            complexity: 'Medium',
            question: {
                en: "Convert Hex '2C' to Binary:",
                ga: "Tiontaigh Heics '2C' go Dénártha:"
            },
            options: [
                "0011 1100",
                "0010 1010",
                "1100 0010",
                "0010 1100" // Correct
            ],
            correct: 3,
            explanation: {
                en: "2 = 0010, C (12) = 1100. Combined: 0010 1100.",
                ga: "2 = 0010, C (12) = 1100. Le chéile: 0010 1100."
            }
        },
        // 10. Decimal 10 to Hex
        {
            id: 10,
            complexity: 'Simple',
            question: {
                en: "What is the Decimal number 10 in Hexadecimal?",
                ga: "Cad é an uimhir Dheachúil 10 i Heicsidheachúil?"
            },
            options: [
                "C",
                "A", // Correct
                "B",
                "10"
            ],
            correct: 1,
            explanation: {
                en: "0-9 match decimal. 10=A, 11=B, etc.",
                ga: "Meaitseálann 0-9 deachúil. 10=A, 11=B, etc."
            }
        },
        // 11. Overflow scenario
        {
            id: 11,
            complexity: 'Complex',
            question: {
                en: "If you add 11110000 and 00100000 in an 8-bit system, what happens?",
                ga: "Má shuimíonn tú 11110000 agus 00100000 i gcóras 8-giotán, cad a tharlaíonn?"
            },
            options: [
                "Overflow occurs (Result > 255)", // Correct
                "Result is 1111xxxx",
                "Result is 0",
                "Nothing precise"
            ],
            correct: 0,
            explanation: {
                en: "240 + 32 = 272. This is larger than 255, so it causes an overflow error.",
                ga: "240 + 32 = 272. Tá sé seo níos mó ná 255, mar sin cruthaíonn sé earráid tharshreabhadh."
            }
        },
        // 12. Binary 1100 to Hex
        {
            id: 12,
            complexity: 'Simple',
            question: {
                en: "Convert Binary 1100 to Hexadecimal:",
                ga: "Tiontaigh Dénártha 1100 go Heicsidheachúil:"
            },
            options: [
                "E",
                "D",
                "C", // Correct
                "B"
            ],
            correct: 2,
            explanation: {
                en: "8 + 4 = 12. In Hex, 12 is 'C'.",
                ga: "8 + 4 = 12. I Heics, is é 12 'C'."
            }
        }
    ];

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

    const getComplexityColor = (comp: Complexity) => {
        switch (comp) {
            case 'Simple': return 'bg-green-100 text-green-800';
            case 'Medium': return 'bg-yellow-100 text-yellow-800';
            case 'Complex': return 'bg-red-100 text-red-800';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
                    <div className="mb-4">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2">{t.title}</h1>
                            <p className="text-gray-600 mb-6">{t.subtitle}</p>
                        </div>

                        <div className="bg-orange-50 border border-orange-100 rounded-lg p-6 mb-6">
                            <button
                                onClick={() => setShowConcepts(!showConcepts)}
                                className="flex items-center justify-between w-full text-left"
                            >
                                <h2 className="text-xl font-bold text-orange-900 flex items-center gap-2">
                                    <span className="text-2xl">🔢</span>
                                    {t.conceptsTitle}
                                </h2>
                                {showConcepts ? <ChevronUp className="text-orange-600" /> : <ChevronDown className="text-orange-600" />}
                            </button>

                            {showConcepts && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 animate-fadeIn">
                                    <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-indigo-400">
                                        <div className="font-bold text-gray-700">Hex</div>
                                        <div className="text-sm text-gray-600">{t.conceptsT.hex}</div>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-green-400">
                                        <div className="font-bold text-gray-700">Binary +</div>
                                        <div className="text-sm text-gray-600">{t.conceptsT.binary}</div>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-red-400">
                                        <div className="font-bold text-gray-700">Overflow</div>
                                        <div className="text-sm text-gray-600">{t.conceptsT.overflow}</div>
                                    </div>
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
                            <div key={q.id} className={`rounded-lg p-6 mb-8 border-2 ${submitted && isIncorrect ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-100'}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${getComplexityColor(q.complexity)}`}>
                                            {q.complexity.toUpperCase()}
                                        </div>
                                        {submitted && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                                        {submitted && isIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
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
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 animate-fadeIn">
                                            {q.options.map((option, optionIndex) => (
                                                <label key={optionIndex} className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${!submitted
                                                    ? 'bg-white hover:border-indigo-300 cursor-pointer'
                                                    : (answers[q.id] === optionIndex
                                                        ? (optionIndex === q.correct ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500')
                                                        : (optionIndex === q.correct ? 'bg-green-50 border-green-300' : 'bg-gray-100 border-gray-200 opacity-60'))
                                                    }`}>
                                                    <input
                                                        type="radio"
                                                        name={`question-${q.id}`}
                                                        checked={answers[q.id] === optionIndex}
                                                        onChange={() => !submitted && handleAnswer(q.id, optionIndex)}
                                                        disabled={submitted}
                                                        className="w-5 h-5 text-indigo-600"
                                                    />
                                                    <span className={`font-mono text-gray-800 ${submitted && optionIndex === q.correct ? 'font-bold' : ''}`}>{option}</span>
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Explanation Block - Only shown after submission */}
                                {submitted && (
                                    <div className="mt-4 p-4 bg-indigo-900 text-white rounded-lg opacity-95">
                                        <h4 className="font-bold text-sm text-indigo-200 mb-1">{t.explanationTitle}:</h4>
                                        <p>{q.explanation[language]}</p>
                                    </div>
                                )}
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

export default Unit4NumberSystemsQuiz;
