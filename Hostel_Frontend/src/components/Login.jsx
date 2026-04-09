import React, { useState } from 'react';

const Login = ({ onLogin }) => {
    const [role, setRole] = useState('admin');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = () => {
        if (!username || !password) {
            setError("Please fill all fields");
            return;
        }
        onLogin({ username, password, role });
    };

    // --- PHOTO SETTINGS ---
    // જો તમારી પાસે ફોટો હોય તો તેને 'public' ફોલ્ડરમાં મૂકો અને તેનું નામ 'hostel.jpg' રાખો.
    // અત્યારે ટેસ્ટિંગ માટે મેં એક ઓનલાઇન લિંક મૂકી છે:
    const backgroundUrl = 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2069&auto=format&fit=crop';
    
    // જો તમારે તમારો ફોટો વાપરવો હોય, તો ઉપરની લાઈન કાઢીને નીચેની લાઈન વાપરો:
    // const backgroundUrl = '/hostel.jpg'; 

    const containerStyle = {
        height: '100vh',
        width: '100%',
        backgroundImage: `url(${backgroundUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative'
    };

    return (
        <div style={containerStyle}>
            {/* કાળો શેડ (Black Overlay) */}
            <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: 1
            }}></div>

            {/* Login Box */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.95)', padding: '40px', borderRadius: '10px',
                width: '400px', textAlign: 'center', zIndex: 2, position: 'relative',
                boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
            }}>
                <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Govt Hostel Login</h2>
                
                <select style={inputStyle} value={role} onChange={e => setRole(e.target.value)}>
                    <option value="admin">Admin (Warden)</option>
                    <option value="student">Student</option>
                </select>

                <input style={inputStyle} placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
                <input style={inputStyle} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />

                <button style={btnStyle} onClick={handleSubmit}>LOGIN</button>

                {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
            </div>
        </div>
    );
};

// Styles
const inputStyle = { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '5px', border: '1px solid #ccc' };
const btnStyle = { width: '100%', padding: '12px', marginTop: '10px', background: '#2c3e50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' };

export default Login;