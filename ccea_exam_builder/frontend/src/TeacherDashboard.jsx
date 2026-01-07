
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:8000';

function TeacherDashboard({ user, onLogout }) {
    const [tab, setTab] = useState('students'); // 'students' or 'tagging'
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [studentHistory, setStudentHistory] = useState([]);

    // Tagging State
    const [quizzes, setQuizzes] = useState([]);
    const [selectedQuizId, setSelectedQuizId] = useState(null);
    const [quizDetails, setQuizDetails] = useState(null);
    const [existingTags, setExistingTags] = useState([]); // [{page_id, topic}]
    const [pageIndex, setPageIndex] = useState(0);
    const [topics, setTopics] = useState([]);
    const [tagLoading, setTagLoading] = useState(false);

    useEffect(() => {
        if (tab === 'students') fetchStudents();
        if (tab === 'tagging') fetchQuizzesAndTopics();
    }, [tab]);

    const fetchStudents = async () => {
        try {
            const res = await axios.get(`${API_BASE}/students`);
            setStudents(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchHistory = async (studentId) => {
        try {
            const res = await axios.get(`${API_BASE}/history/${studentId}`);
            setStudentHistory(res.data);
            setSelectedStudent(studentId);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchQuizzesAndTopics = async () => {
        try {
            const [qRes, tRes] = await Promise.all([
                axios.get(`${API_BASE}/quizzes`),
                axios.get(`${API_BASE}/topics`)
            ]);
            setQuizzes(qRes.data);
            setTopics(tRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const loadTaggingQuiz = async (quizId) => {
        setTagLoading(true);
        try {
            const [detailsRes, tagsRes] = await Promise.all([
                axios.get(`${API_BASE}/quizzes/${quizId}`),
                axios.get(`${API_BASE}/tags/${quizId}`)
            ]);
            setQuizDetails(detailsRes.data);
            setExistingTags(tagsRes.data);
            setSelectedQuizId(quizId);
            setPageIndex(0);
        } catch (err) {
            console.error(err);
        } finally {
            setTagLoading(false);
        }
    };

    const handleAddTag = async (topic) => {
        if (!quizDetails) return;
        const pageId = `${quizDetails.info.id}_page_${pageIndex + 1}`;
        try {
            await axios.post(`${API_BASE}/tags`, { page_id: pageId, topic });
            setExistingTags(prev => [...prev, { page_id: pageId, topic }]);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRemoveTag = async (topic) => {
        if (!quizDetails) return;
        const pageId = `${quizDetails.info.id}_page_${pageIndex + 1}`;
        try {
            // Using delete method requires data in config or URL params, axios.delete(url, { data: ... })
            await axios.delete(`${API_BASE}/tags`, { data: { page_id: pageId, topic } });
            setExistingTags(prev => prev.filter(t => !(t.page_id === pageId && t.topic === topic)));
        } catch (err) {
            console.error(err);
        }
    };

    const getTagsForPage = (idx) => {
        if (!quizDetails) return [];
        const pageId = `${quizDetails.info.id}_page_${idx + 1}`;
        return existingTags.filter(t => t.page_id === pageId);
    };

    return (
        <div style={{ width: '100%', padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Teacher Dashboard</h1>
                <button onClick={onLogout} className="back-btn">Logout</button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    onClick={() => setTab('students')}
                    style={{
                        padding: '0.5rem 1rem',
                        background: tab === 'students' ? '#3b82f6' : 'transparent',
                        border: '1px solid #3b82f6',
                        borderRadius: '6px',
                        color: 'white',
                        cursor: 'pointer'
                    }}
                >
                    Students
                </button>
                <button
                    onClick={() => setTab('tagging')}
                    style={{
                        padding: '0.5rem 1rem',
                        background: tab === 'tagging' ? '#3b82f6' : 'transparent',
                        border: '1px solid #3b82f6',
                        borderRadius: '6px',
                        color: 'white',
                        cursor: 'pointer'
                    }}
                >
                    Tagging Tool
                </button>
            </div>

            {tab === 'students' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
                        <h3>All Students</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {students.map(s => (
                                <li
                                    key={s.id}
                                    onClick={() => fetchHistory(s.id)}
                                    style={{
                                        padding: '0.5rem',
                                        cursor: 'pointer',
                                        background: selectedStudent === s.id ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                                        borderRadius: '4px',
                                        marginBottom: '0.5rem'
                                    }}
                                >
                                    {s.email} <span style={{ fontSize: '0.8em', color: '#94a3b8' }}>({new Date(s.created_at).toLocaleDateString()})</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
                        <h3>Details</h3>
                        {!selectedStudent && <p>Select a student to view history.</p>}
                        {selectedStudent && (
                            <div>
                                {studentHistory.length === 0 ? <p>No attempts found.</p> : (
                                    <ul style={{ listStyle: 'none', padding: 0 }}>
                                        {studentHistory.map(h => (
                                            <li key={h.id} style={{ borderBottom: '1px solid #333', padding: '0.5rem 0' }}>
                                                <strong>{h.quiz_id}</strong> - {h.answers_count} answers
                                                <br />
                                                <small>{new Date(h.timestamp).toLocaleString()}</small>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {tab === 'tagging' && (
                <div>
                    {!selectedQuizId ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                            {quizzes.map(q => (
                                <div key={q.id} className="quiz-card" onClick={() => loadTaggingQuiz(q.id)}>
                                    <div>{q.info.year} {q.info.topic}</div>
                                    <small>{q.info.language}</small>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="quiz-viewer">
                            <button className="back-btn" onClick={() => setSelectedQuizId(null)}>← Select different paper</button>
                            {quizDetails && (
                                <>
                                    <div className="image-container">
                                        <img
                                            src={`${API_BASE}/${quizDetails.pages[pageIndex].image_path}`}
                                            className="question-image"
                                            alt="Page"
                                        />
                                    </div>

                                    <div className="controls">
                                        <button className="nav-btn" disabled={pageIndex === 0} onClick={() => setPageIndex(p => p - 1)}>Prev</button>
                                        <span>Page {pageIndex + 1}</span>
                                        <button className="nav-btn" disabled={pageIndex === quizDetails.pages.length - 1} onClick={() => setPageIndex(p => p + 1)}>Next</button>
                                    </div>

                                    <div style={{ background: '#1e293b', padding: '1rem', borderRadius: '8px', marginTop: '1rem' }}>
                                        <h4>Tags for this Page:</h4>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                                            {getTagsForPage(pageIndex).map(t => (
                                                <span key={t.topic} style={{ background: '#3b82f6', padding: '0.25rem 0.5rem', borderRadius: '12px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    {t.topic}
                                                    <button onClick={() => handleRemoveTag(t.topic)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>×</button>
                                                </span>
                                            ))}
                                            {getTagsForPage(pageIndex).length === 0 && <span style={{ color: '#64748b' }}>No tags yet.</span>}
                                        </div>

                                        <h4>Add Tag:</h4>
                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            {topics.map(topic => (
                                                <button
                                                    key={topic}
                                                    onClick={() => handleAddTag(topic)}
                                                    style={{
                                                        background: 'rgba(255,255,255,0.1)',
                                                        border: '1px solid #475569',
                                                        color: '#e2e8f0',
                                                        padding: '0.25rem 0.5rem',
                                                        borderRadius: '4px',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    + {topic}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default TeacherDashboard;
