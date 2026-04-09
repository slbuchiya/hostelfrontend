import React, { useState, useEffect } from 'react';

const NotificationAdmin = () => {
    const [notices, setNotices] = useState([]);
    const [text, setText] = useState('');
    const [link, setLink] = useState('');

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/notifications');
            const data = await res.json();
            setNotices(data);
        } catch (err) { console.error(err); }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!text) return alert("Please enter notification text");

        await fetch('http://localhost:5000/api/notifications', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, link })
        });

        setText('');
        setLink('');
        fetchNotices();
        alert("Notification Added!");
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this notice?")) {
            await fetch(`http://localhost:5000/api/notifications/${id}`, { method: 'DELETE' });
            fetchNotices();
        }
    };

    return (
        <div>
            <h3>Notification Manager</h3>
            
            <div className="card" style={{ padding: '20px', marginBottom: '20px' }}>
                <h4>Add New Update</h4>
                <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input 
                        type="text" 
                        placeholder="Notification Text (e.g. Merit List Round 1 Declared)" 
                        value={text} 
                        onChange={(e) => setText(e.target.value)}
                        className="form-input"
                        required
                    />
                    <input 
                        type="text" 
                        placeholder="Link (Optional - e.g. https://esamajkalyan...)" 
                        value={link} 
                        onChange={(e) => setLink(e.target.value)}
                        className="form-input"
                    />
                    <button type="submit" className="btn btn-success">Publish Notice</button>
                </form>
            </div>

            <div className="card">
                <h4>Active Notifications</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {notices.map(notice => (
                        <li key={notice.id} style={{ borderBottom: '1px solid #eee', padding: '10px', display: 'flex', justifyContent: 'space-between' }}>
                            <div>
                                <span style={{ fontWeight: 'bold', display: 'block' }}>{notice.text}</span>
                                <span style={{ fontSize: '12px', color: '#888' }}>{notice.date}</span>
                                {notice.link && <a href={notice.link} target="_blank" style={{ fontSize: '12px', marginLeft: '10px', color: 'blue' }}>View Link</a>}
                            </div>
                            <button onClick={() => handleDelete(notice.id)} className="btn btn-danger" style={{ padding: '5px 10px', fontSize: '12px' }}>Delete</button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default NotificationAdmin;