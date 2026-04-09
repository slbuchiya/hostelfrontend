import React, { useState } from 'react';

const StudentList = ({ students, onAdd, onUpdate, onDelete, isAdmin }) => {
    // --- Available Rooms List ---
    const totalRooms = [
        ...Array.from({ length: 14 }, (_, i) => `A-${i + 1}`),
        ...Array.from({ length: 14 }, (_, i) => `B-${i + 15}`),
        ...Array.from({ length: 3 }, (_, i) => `B-${i + 29}`),
        ...Array.from({ length: 15 }, (_, i) => `A-${i + 32}`)
    ];

    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // --- Edit Mode States ---
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);

    // Form State
    const [newStudent, setNewStudent] = useState({
        name: '',
        course: '',
        percentage: '',
        city: '',
        roomNo: '',
        studentMobile: '',
        parentMobile: ''
    });

    // --- Room Availability Logic (Max 3 Students) ---
    const roomCounts = {};
    students.forEach(s => {
        const r = s.roomNo || s.room;
        if (r) roomCounts[r] = (roomCounts[r] || 0) + 1;
    });

    const availableRooms = totalRooms.filter(room => {
        // Edit કરતી વખતે પોતાનો રૂમ Full હોય તો પણ દેખાવો જોઈએ
        if (isEditing && room === newStudent.roomNo) return true;

        const count = roomCounts[room] || 0;
        return count < 3;
    });

    if (!isAdmin) return <div className="card">Access Denied</div>;

    // --- HANDLERS ---

    // 1. Open Modal for Add
    const handleAddNew = () => {
        setNewStudent({ name: '', course: '', percentage: '', city: '', roomNo: '', studentMobile: '', parentMobile: '' });
        setIsEditing(false);
        setCurrentId(null);
        setShowModal(true);
    };

    // 2. Open Modal for Edit (Populate Data)
    const handleEdit = (student) => {
        setNewStudent({
            name: student.name,
            course: student.course || '',
            percentage: student.percentage || '',
            city: student.city,
            roomNo: student.roomNo || student.room,
            studentMobile: student.studentMobile || '',
            parentMobile: student.parentMobile || ''
        });
        setCurrentId(student.id || student._id);
        setIsEditing(true);
        setShowModal(true);
    };

    // 3. Save or Update Data
    const handleSubmit = () => {
        // Validation
        if (!newStudent.name || !newStudent.roomNo || !newStudent.course || !newStudent.studentMobile) {
            return alert("Please fill all required fields!");
        }
        if (newStudent.studentMobile.length !== 10) {
            return alert("Mobile Number must be 10 digits");
        }

        if (isEditing) {
            onUpdate(currentId, newStudent); // Update Call
        } else {
            onAdd(newStudent); // Add Call
        }
        setShowModal(false);
    };

    // 4. Delete Student
    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) onDelete(id);
    };

    // Search Filter
    const filteredStudents = students.filter(student => {
        return student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (student.city && student.city.toLowerCase().includes(searchTerm.toLowerCase()));
    });

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3>Student Admissions</h3>
                <button onClick={handleAddNew} className="btn btn-success">
                    + New Admission
                </button>
            </div>

            {/* SEARCH BAR */}
            <div className="card" style={{ padding: '15px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '5px', padding: '0 10px' }}>
                    <i className="fas fa-search" style={{ color: '#888' }}></i>
                    <input
                        type="text"
                        placeholder="Search Name or City..."
                        style={{ border: 'none', padding: '10px', width: '100%', outline: 'none' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* STUDENT TABLE */}
            <div className="card" style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
                            <th style={{ padding: 10 }}>Name</th>
                            <th style={{ padding: 10 }}>Course</th>
                            <th style={{ padding: 10 }}>Mobile (S)</th>
                            <th style={{ padding: 10 }}>Mobile (P)</th>
                            <th style={{ padding: 10 }}>City</th>
                            <th style={{ padding: 10 }}>Room</th>
                            <th style={{ padding: 10 }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <tr key={student.id || student._id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                    <td style={{ padding: 10, fontWeight: 'bold' }}>{student.name}</td>
                                    <td style={{ padding: 10 }}>{student.course}</td>
                                    <td style={{ padding: 10, color: '#2980b9' }}>{student.studentMobile}</td>
                                    <td style={{ padding: 10, color: '#27ae60' }}>{student.parentMobile}</td>
                                    <td style={{ padding: 10 }}>{student.city}</td>
                                    <td style={{ padding: 10 }}>
                                        <span style={{ background: '#e67e22', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '12px' }}>
                                            {student.roomNo || student.room}
                                        </span>
                                    </td>
                                    <td style={{ padding: 10, display: 'flex', gap: '8px' }}>
                                        {/* EDIT BUTTON */}
                                        <button onClick={() => handleEdit(student)} className="btn" style={{ background: '#3498db', color: 'white', padding: '5px 10px', fontSize: '12px' }}>
                                            Edit
                                        </button>
                                        {/* DELETE BUTTON */}
                                        <button onClick={() => handleDelete(student.id || student._id)} className="btn btn-danger" style={{ padding: '5px 10px', fontSize: '12px' }}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="7" style={{ padding: 20, textAlign: 'center', color: '#888' }}>No students found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* MODAL (ADD / EDIT) */}
            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div style={{ background: 'white', padding: 30, borderRadius: 10, width: 550, boxShadow: '0 5px 15px rgba(0,0,0,0.3)', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h3 style={{ marginBottom: 20, color: '#2c3e50' }}>{isEditing ? 'Edit Student Details' : 'New Admission'}</h3>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                            {/* Left Column */}
                            <div>
                                <div style={{ marginBottom: 15 }}>
                                    <label style={{ display: 'block', marginBottom: 5, fontSize: '13px', fontWeight: 'bold' }}>Full Name</label>
                                    <input className="form-input" value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} placeholder="Name" />
                                </div>
                                <div style={{ marginBottom: 15 }}>
                                    <label style={{ display: 'block', marginBottom: 5, fontSize: '13px', fontWeight: 'bold' }}>Percentage (%)</label>
                                    <input type="number" className="form-input" value={newStudent.percentage} onChange={(e) => setNewStudent({ ...newStudent, percentage: e.target.value })} placeholder="%" />
                                </div>
                                <div style={{ marginBottom: 15 }}>
                                    <label style={{ display: 'block', marginBottom: 5, fontSize: '13px', fontWeight: 'bold' }}>Student Mo. No</label>
                                    <input type="number" className="form-input" value={newStudent.studentMobile} onChange={(e) => setNewStudent({ ...newStudent, studentMobile: e.target.value })} placeholder="9998887776" />
                                </div>
                            </div>

                            {/* Right Column */}
                            <div>
                                <div style={{ marginBottom: 15 }}>
                                    <label style={{ display: 'block', marginBottom: 5, fontSize: '13px', fontWeight: 'bold' }}>Course</label>
                                    <input className="form-input" value={newStudent.course} onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })} placeholder="BCA / B.Com" />
                                </div>
                                <div style={{ marginBottom: 15 }}>
                                    <label style={{ display: 'block', marginBottom: 5, fontSize: '13px', fontWeight: 'bold' }}>City</label>
                                    <input className="form-input" value={newStudent.city} onChange={(e) => setNewStudent({ ...newStudent, city: e.target.value })} placeholder="City" />
                                </div>
                                <div style={{ marginBottom: 15 }}>
                                    <label style={{ display: 'block', marginBottom: 5, fontSize: '13px', fontWeight: 'bold' }}>Parent Mo. No</label>
                                    <input type="number" className="form-input" value={newStudent.parentMobile} onChange={(e) => setNewStudent({ ...newStudent, parentMobile: e.target.value })} placeholder="9876543210" />
                                </div>
                            </div>
                        </div>

                        {/* Room Selection */}
                        <div style={{ marginBottom: 20 }}>
                            <label style={{ display: 'block', marginBottom: 5, fontSize: '13px', fontWeight: 'bold' }}>Assign Room</label>
                            <select
                                className="form-input"
                                value={newStudent.roomNo}
                                onChange={(e) => setNewStudent({ ...newStudent, roomNo: e.target.value })}
                                style={{ width: '100%', background: 'white' }}
                            >
                                <option value="">-- Select Room --</option>
                                {availableRooms.map(room => {
                                    const count = roomCounts[room] || 0;
                                    return <option key={room} value={room}>{room} (Vacant: {3 - count})</option>;
                                })}
                                {/* જો કોઈ રૂમ ખાલી ન હોય */}
                                {availableRooms.length === 0 && <option disabled>No rooms available</option>}
                            </select>
                        </div>

                        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                            <button onClick={() => setShowModal(false)} className="btn btn-danger">Cancel</button>
                            <button onClick={handleSubmit} className="btn btn-success">{isEditing ? 'Update' : 'Save'}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentList;