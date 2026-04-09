import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import RoomAllocation from './components/RoomAllocation';
import MessMenu from './components/MessMenu';
import Complaints from './components/Complaints';
import Home from './components/Home';
import GalleryAdmin from './components/GalleryAdmin';

const API_BASE = 'http://localhost:5000/api';

function App() {
    return (
        <Router>
            <MainApp />
        </Router>
    );
}

function MainApp() {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(sessionStorage.getItem('hostel_user'));
        } catch {
            return null;
        }
    });

    const [students, setStudents] = useState([]);
    const [menu, setMenu] = useState({});
    const [complaints, setComplaints] = useState([]);
    const [currentPage, setCurrentPage] = useState('dashboard');

    useEffect(() => {
        if (user) fetchData();
    }, [user]);

    const fetchData = async () => {
        try {
            const [stdRes, messRes, compRes] = await Promise.all([
                fetch(`${API_BASE}/students`),
                fetch(`${API_BASE}/mess`),
                fetch(`${API_BASE}/complaints`)
            ]);
            setStudents(await stdRes.json());
            setMenu(await messRes.json());
            setComplaints(await compRes.json());
        } catch (err) { console.error("Error fetching data:", err); }
    };

    const handleLogin = (userData) => {
        setUser(userData);
        sessionStorage.setItem('hostel_user', JSON.stringify(userData));
    };

    const handleLogout = () => {
        setUser(null);
        sessionStorage.removeItem('hostel_user');
        window.location.href = "/";
    };

    // --- CRUD OPERATIONS ---

    // 1. Add Student
    const addNewStudent = async (student) => {
        try {
            const res = await fetch(`${API_BASE}/students`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
            if (res.ok) {
                const data = await res.json();
                setStudents([...students, data]);
                alert("Student Admitted Successfully!");
            }
        } catch (err) { console.error(err); }
    };

    // 2. Update Student (NEW)
    const updateStudent = async (id, updatedData) => {
        try {
            const res = await fetch(`${API_BASE}/students/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData)
            });
            if (res.ok) {
                const data = await res.json();
                setStudents(students.map(s => s.id === id ? data : s));
                alert("Student Updated Successfully!");
            }
        } catch (err) { console.error(err); }
    };

    // 3. Delete Student
    const deleteStudent = async (id) => {
        try {
            await fetch(`${API_BASE}/students/${id}`, { method: 'DELETE' });
            setStudents(students.filter(s => s.id !== id));
        } catch (err) { console.error(err); }
    };

    // 4. Update Mess
    const updateMenu = async (day, type, value) => {
        try {
            await fetch(`${API_BASE}/mess`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ day, type, value })
            });
            setMenu({ ...menu, [day]: { ...menu[day], [type]: value } });
        } catch (err) { console.error(err); }
    };

    // 5. Add Complaint
    const addComplaint = async (issue) => {
        try {
            const res = await fetch(`${API_BASE}/complaints`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ student: user.name, issue })
            });
            const data = await res.json();
            setComplaints([...complaints, data]);
        } catch (err) { console.error(err); }
    };

    // 6. Resolve Complaint
    const resolveComplaint = async (id) => {
        try {
            await fetch(`${API_BASE}/complaints/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'Resolved' })
            });
            setComplaints(complaints.map(c => c.id === id ? { ...c, status: 'Resolved' } : c));
        } catch (err) { console.error(err); }
    };

    // --- DASHBOARD RENDERER ---
    const renderDashboard = () => {
        const canViewStudents = user?.role === 'admin';

        const getContent = () => {
            switch (currentPage) {
                case 'students':
                    return <StudentList
                        students={students}
                        onAdd={addNewStudent}
                        onUpdate={updateStudent} // Passed Update Function
                        onDelete={deleteStudent}
                        isAdmin={canViewStudents}
                    />;
                case 'rooms': return <RoomAllocation students={students} />;
                case 'mess': return <MessMenu menu={menu} onUpdate={updateMenu} isAdmin={canViewStudents} />;
                case 'complaints': return <Complaints complaints={complaints} onAdd={addComplaint} onResolve={resolveComplaint} user={user} />;
                case 'gallery': return <GalleryAdmin />;
                default: return <Dashboard students={students} complaints={complaints} />;
            }
        };

        return (
            <div className="flex h-screen">
                {/* Sidebar */}
                <div style={{ width: 250, background: '#2c3e50', color: 'white', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
                    <div style={{ padding: 25, textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <i className="fas fa-university" style={{ fontSize: 40, marginBottom: 10, color: '#1abc9c' }}></i>
                        <h3 style={{ fontSize: '18px', lineHeight: '1.4', margin: 0 }}>Dr. Ambedkar<br />Boys Hostel</h3>
                    </div>
                    <div style={{ paddingTop: 20, overflowY: 'auto' }}>
                        <NavItem label="Dashboard" icon="fa-home" active={currentPage === 'dashboard'} onClick={() => setCurrentPage('dashboard')} />
                        {canViewStudents && <NavItem label="Admissions" icon="fa-users" active={currentPage === 'students'} onClick={() => setCurrentPage('students')} />}
                        {canViewStudents && <NavItem label="Rooms" icon="fa-bed" active={currentPage === 'rooms'} onClick={() => setCurrentPage('rooms')} />}
                        <NavItem label="Mess Menu" icon="fa-utensils" active={currentPage === 'mess'} onClick={() => setCurrentPage('mess')} />
                        <NavItem label="Complaints" icon="fa-exclamation-circle" active={currentPage === 'complaints'} onClick={() => setCurrentPage('complaints')} />
                        {canViewStudents && <NavItem label="Gallery Manager" icon="fa-images" active={currentPage === 'gallery'} onClick={() => setCurrentPage('gallery')} />}
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-col w-full" style={{ overflow: 'hidden' }}>
                    <div className="top-bar flex justify-between items-center" style={{ background: 'white', padding: '15px 30px', borderBottom: '1px solid #eee' }}>
                        <h2 style={{ textTransform: 'capitalize', margin: 0 }}>{currentPage}</h2>
                        <div className="flex items-center">
                            <span style={{ fontWeight: 500, margin: '0 10px' }}>{user.name}</span>
                            <button style={{ color: '#e74c3c', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 'bold' }} onClick={handleLogout}>Logout</button>
                        </div>
                    </div>
                    <div style={{ padding: 30, overflowY: 'auto', flex: 1, backgroundColor: '#f4f7fa' }}>
                        {getContent()}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={user ? renderDashboard() : <Navigate to="/login" />} />
        </Routes>
    );
}

const NavItem = ({ label, icon, active, onClick }) => (
    <div onClick={onClick} style={{
        padding: '15px 25px', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#ecf0f1',
        background: active ? 'rgba(255,255,255,0.1)' : 'transparent', borderLeft: active ? '4px solid #1abc9c' : '4px solid transparent',
        transition: '0.2s'
    }}>
        <i className={`fas ${icon}`} style={{ width: 25, textAlign: 'center', marginRight: 15 }}></i> {label}
    </div>
);

export default App;