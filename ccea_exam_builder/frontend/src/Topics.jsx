
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:8000';

function Topics({ onSelectTopic }) {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Determine topics. For now we use the static list but fetch from backend.
        axios.get(`${API_BASE}/topics`)
            .then(res => setTopics(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div style={{ width: '100%', maxWidth: '1000px' }}>
            <h2>Select a Topic</h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '1rem',
                marginTop: '1.5rem'
            }}>
                {topics.map(topic => (
                    <button
                        key={topic}
                        onClick={() => onSelectTopic(topic)}
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            padding: '1.5rem',
                            borderRadius: '12px',
                            color: 'white',
                            fontSize: '1.1rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            textAlign: 'center'
                        }}
                        onMouseOver={e => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                            e.currentTarget.style.borderColor = '#60a5fa';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseOut={e => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        {topic}
                    </button>
                ))}
            </div>

            <div style={{ marginTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                <h3>Or Practice by Year</h3>
                <button
                    onClick={() => onSelectTopic(null)} // Null means "All / By Year"
                    style={{
                        background: 'transparent',
                        border: '1px solid #3b82f6',
                        color: '#60a5fa',
                        padding: '0.75rem 2rem',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        cursor: 'pointer'
                    }}
                >
                    View Full Past Papers
                </button>
            </div>
        </div>
    );
}

export default Topics;
