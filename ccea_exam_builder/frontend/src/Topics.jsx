
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.DEV ? 'http://localhost:8000' : '';

function Topics({ onSelectTopic }) {
    const [topics, setTopics] = useState([]);
    const [lang, setLang] = useState('en'); // 'en' or 'ga'

    useEffect(() => {
        axios.get(`${API_BASE}/topics`)
            .then(res => setTopics(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div style={{ width: '100%', maxWidth: '1000px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>{lang === 'en' ? 'Select a Topic' : 'Roghnaigh Ábhar'}</h1>
                <button
                    onClick={() => setLang(l => l === 'en' ? 'ga' : 'en')}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        border: '1px solid #3b82f6',
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: '#3b82f6',
                        cursor: 'pointer'
                    }}
                >
                    {lang === 'en' ? 'Gaeilge' : 'English'}
                </button>
            </div>

            <div className="topics-grid">
                {topics.map((topic, index) => (
                    <div
                        key={topic.id || index}
                        className="topic-card"
                        onClick={() => onSelectTopic(topic.id)}
                    >
                        {lang === 'en' ? topic.en : topic.ga}
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <button
                    onClick={() => onSelectTopic(null)}
                    style={{
                        background: 'transparent',
                        border: '1px solid rgba(255,255,255,0.2)',
                        color: '#94a3b8',
                        padding: '1rem 2rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '1.1rem'
                    }}
                >
                    {lang === 'en' ? 'View All Past Papers' : 'Féach ar Gach Páipéar'}
                </button>
            </div>
        </div>
    );
}

export default Topics;
