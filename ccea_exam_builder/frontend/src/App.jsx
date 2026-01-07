
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import Login from './Login'
import Topics from './Topics'
import TeacherDashboard from './TeacherDashboard'

const API_BASE = 'http://localhost:8000';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('login'); // login, topics, quizzes, quiz, teacher-dashboard
  const [selectedTopic, setSelectedTopic] = useState(null);

  const [quizzes, setQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  // Quiz State
  const [answerText, setAnswerText] = useState('');
  const [answers, setAnswers] = useState({}); // { pageIndex: text }
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const u = JSON.parse(storedUser);
      setUser(u);
      if (u.role === 'teacher') {
        setView('teacher-dashboard');
      } else {
        setView('topics');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    if (userData.role === 'teacher') {
      setView('teacher-dashboard');
    } else {
      setView('topics');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setView('login');
  };

  const handleSelectTopic = (topic) => {
    setSelectedTopic(topic);
    fetchQuizzes(topic);
    setView('quizzes');
  };

  const fetchQuizzes = async (topic) => {
    try {
      // Pass topic param to filter by tags
      const url = topic ? `${API_BASE}/quizzes?topic=${encodeURIComponent(topic)}` : `${API_BASE}/quizzes`;
      const res = await axios.get(url);
      setQuizzes(res.data);
    } catch (err) {
      console.error("Failed to fetch quizzes", err);
    }
  };

  const loadQuiz = async (quizId) => {
    setLoading(true);
    try {
      // Pass the selectedTopic if any, so backend can filter pages
      let url = `${API_BASE}/quizzes/${quizId}`;
      if (selectedTopic) {
        url += `?topic=${encodeURIComponent(selectedTopic)}`;
      }

      const res = await axios.get(url);
      setSelectedQuiz(res.data);
      setCurrentPageIndex(0);
      setAnswers({});
      setAnswerText('');
      setView('quiz');
    } catch (err) {
      console.error("Failed to load quiz", err);
    } finally {
      setLoading(false);
    }
  };

  const saveCurrentAnswer = () => {
    setAnswers(prev => ({
      ...prev,
      [currentPageIndex]: answerText
    }));
  };

  const handleNext = () => {
    saveCurrentAnswer();
    if (selectedQuiz && currentPageIndex < selectedQuiz.pages.length - 1) {
      const nextIndex = currentPageIndex + 1;
      setCurrentPageIndex(nextIndex);
      setAnswerText(answers[nextIndex] || '');
    }
  };

  const handlePrev = () => {
    saveCurrentAnswer();
    if (currentPageIndex > 0) {
      const prevIndex = currentPageIndex - 1;
      setCurrentPageIndex(prevIndex);
      setAnswerText(answers[prevIndex] || '');
    }
  };

  const handleSubmitQuiz = async () => {
    saveCurrentAnswer();
    if (!window.confirm("Are you sure you want to submit your answers?")) return;

    setSubmitting(true);
    try {
      // Collect all answers
      if (!selectedQuiz || selectedQuiz.pages.length === 0) return;

      const answerList = Object.entries(answers).map(([idx, text]) => {
        const pageObj = selectedQuiz.pages[parseInt(idx)];
        return {
          question_id: `${pageObj.pdf_id}_page_${pageObj.page_number}`,
          answer_text: text
        };
      });

      // Add current page if text exists
      if (answerText && !answers[currentPageIndex]) {
        const pageObj = selectedQuiz.pages[currentPageIndex];
        answerList.push({
          question_id: `${pageObj.pdf_id}_page_${pageObj.page_number}`,
          answer_text: answerText
        });
      }

      if (answerList.length === 0) {
        alert("No answers to submit.");
        return;
      }

      await axios.post(`${API_BASE}/submit_attempt`, {
        user_id: user.id,
        quiz_id: selectedQuiz.info.id,
        answers: answerList
      });

      alert("Answers submitted successfully!");
      setView('topics');
    } catch (err) {
      alert("Failed to submit answers");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (view === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  if (view === 'teacher-dashboard') {
    return <TeacherDashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="app-container">
      <header style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        background: 'rgba(0,0,0,0.2)'
      }}>
        <div style={{ fontWeight: 'bold' }}>GCSE Digital Technology</div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span>{user?.email}</span>
          <button
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#94a3b8',
              padding: '0.25rem 0.75rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >Logout</button>
        </div>
      </header>

      {view === 'topics' && (
        <Topics onSelectTopic={handleSelectTopic} />
      )}

      {view === 'quizzes' && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', maxWidth: '1000px' }}>
            <button className="back-btn" onClick={() => setView('topics')}>← Back</button>
            <h1>{selectedTopic ? `Topic: ${selectedTopic}` : 'All Past Papers'}</h1>
          </div>
          <div className="quiz-grid">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="quiz-card" onClick={() => loadQuiz(quiz.id)}>
                <div className="quiz-title">{quiz.info.year} {quiz.info.exam_board}</div>
                <div className="quiz-meta">{quiz.info.language === 'en' ? 'English Medium' : 'Irish Medium'}</div>
                <div className="quiz-meta" style={{ marginTop: '0.5rem' }}>{quiz.info.topic}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {view === 'quiz' && selectedQuiz && (
        <div className="quiz-viewer">
          <div className="viewer-header">
            <button className="back-btn" onClick={() => {
              saveCurrentAnswer();
              setView('quizzes');
            }}>← Back to List</button>
            <h2 style={{ margin: 0 }}>{selectedQuiz.info.year} - {selectedQuiz.info.language === 'en' ? 'English' : 'Irish'}</h2>
          </div>

          {selectedQuiz.pages.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}>No pages found for this topic in this paper.</div>
          ) : (
            <>
              <div className="image-container">
                {loading ? (
                  <div style={{ padding: '4rem' }}>Loading...</div>
                ) : (
                  <img
                    src={`${API_BASE}/${selectedQuiz.pages[currentPageIndex].image_path}`}
                    alt={`Page ${currentPageIndex + 1}`}
                    className="question-image"
                  />
                )}
              </div>

              <div style={{ width: '100%', textAlign: 'left' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1', fontWeight: 'bold' }}>Your Answer</label>
                <textarea
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                  placeholder="Type your answer here..."
                  style={{
                    width: '100%',
                    minHeight: '100px',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.2)',
                    color: 'white',
                    fontFamily: 'inherit',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div className="controls">
                <button className="nav-btn" onClick={handlePrev} disabled={currentPageIndex === 0}>Previous</button>
                <span className="page-indicator">Page {currentPageIndex + 1} of {selectedQuiz.pages.length}</span>
                <button className="nav-btn" onClick={handleNext} disabled={currentPageIndex === selectedQuiz.pages.length - 1}>Next</button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
                <button
                  onClick={handleSubmitQuiz}
                  disabled={submitting}
                  style={{
                    background: '#22c55e',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 3rem',
                    borderRadius: '8px',
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {submitting ? 'Submitting...' : 'Submit All Answers'}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default App
