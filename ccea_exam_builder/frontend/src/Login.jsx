
import { useState } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.DEV ? 'http://localhost:8000' : '';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validate 4 digits
        if (!/^\d{4}$/.test(pin)) {
            setError("PIN must be 4 digits");
            return;
        }

        try {
            const res = await axios.post(`${API_BASE}/login`, { email, pin });
            onLogin(res.data);
        } catch (err) {
            setError(err.response?.data?.detail || "Login failed");
        }
    };

    return (
        <div className="login-container" style={{
            maxWidth: '400px',
            width: '100%',
            margin: '0 auto',
            padding: '2rem',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.1)'
        }}>
            <h2 style={{ marginTop: 0 }}>Student Login</h2>
            <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Enter your email and 4-digit PIN</p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                    <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem', color: '#cbd5e1' }}>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.2)',
                            background: 'rgba(0,0,0,0.2)',
                            color: 'white',
                            fontSize: '1rem'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem', color: '#cbd5e1' }}>4-Digit PIN</label>
                    <input
                        type="password"
                        maxLength={4}
                        value={pin}
                        onChange={e => setPin(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.2)',
                            background: 'rgba(0,0,0,0.2)',
                            color: 'white',
                            fontSize: '1rem',
                            letterSpacing: '0.5em',
                            textAlign: 'center'
                        }}
                    />
                </div>

                {error && <div style={{ color: '#f87171', fontSize: '0.9rem' }}>{error}</div>}

                <button
                    type="submit"
                    style={{
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        marginTop: '1rem'
                    }}
                >
                    Start Learning
                </button>
            </form>
        </div>
    );
}

export default Login;
