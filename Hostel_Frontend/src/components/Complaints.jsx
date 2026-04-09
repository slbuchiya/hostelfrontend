import React, { useState } from 'react';

const Complaints = ({ complaints, onAdd, onResolve, user }) => {
    const [showModal, setShowModal] = useState(false);
    const [issue, setIssue] = useState('');
    const isAdmin = user.role === 'admin';

    const handleAdd = () => {
        if (issue) {
            onAdd(issue);
            setShowModal(false); setIssue('');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3>Complaints Box</h3>
                {!isAdmin && <button className="btn btn-primary" onClick={() => setShowModal(true)}>Lodge Complaint</button>}
            </div>
            <div className="table-container">
                <table>
                    <thead><tr><th>Date</th><th>Student</th><th>Issue</th><th>Status</th>{isAdmin && <th>Action</th>}</tr></thead>
                    <tbody>
                        {complaints.map(c => (
                            <tr key={c.id}>
                                <td>{c.date}</td><td>{c.student}</td><td>{c.issue}</td>
                                <td style={{ color: c.status === 'Pending' ? 'orange' : 'green', fontWeight: 'bold' }}>{c.status}</td>
                                {isAdmin && <td>{c.status === 'Pending' && <button className="btn btn-success" onClick={() => onResolve(c.id)}>Resolve</button>}</td>}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Lodge Complaint</h3><br />
                        <textarea className="form-input" rows="4" value={issue} onChange={e => setIssue(e.target.value)} placeholder="Describe your issue..."></textarea>
                        <div className="flex justify-between">
                            <button className="btn btn-danger" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn btn-primary" onClick={handleAdd}>Submit</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Complaints;
