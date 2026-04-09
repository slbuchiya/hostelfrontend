import React, { useState } from 'react';
import { FaSearch, FaTrash, FaBed, FaUserGraduate } from 'react-icons/fa';

const Dashboard = ({ students, complaints }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Delete Function
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student record?")) {
      try {
        await fetch(`http://localhost:5000/api/students/${id}`, { method: 'DELETE' });
        window.location.reload();
      } catch (err) {
        alert("Error deleting student");
      }
    }
  };

  // Updated Search Logic (Name, City, or Course)
  const filteredStudents = students.filter((student) => {
    const term = searchTerm.toLowerCase();
    return (
      student.name.toLowerCase().includes(term) ||
      (student.city && student.city.toLowerCase().includes(term)) ||
      (student.course && student.course.toLowerCase().includes(term))
    );
  });

  // --- STYLES ---
  const cardStyle = {
    background: 'white', padding: '20px', borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)', flex: 1, margin: '10px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
  };

  return (
    <div>
      <h1 style={{ color: '#2c3e50', marginBottom: '20px' }}>Admin Dashboard</h1>

      {/* --- STATS CARDS --- */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <div style={cardStyle}>
          <div>
            <h3 style={{ color: '#7f8c8d', fontSize: '14px' }}>TOTAL STUDENTS</h3>
            <h2 style={{ color: '#2c3e50', fontSize: '28px', margin: '5px 0' }}>{students.length}</h2>
          </div>
          <FaUserGraduate size={30} color="#3498db" opacity={0.5} />
        </div>

        <div style={cardStyle}>
          <div>
            <h3 style={{ color: '#7f8c8d', fontSize: '14px' }}>AVAILABLE BEDS</h3>
            <h2 style={{ color: '#27ae60', fontSize: '28px', margin: '5px 0' }}>{100 - students.length}</h2>
          </div>
          <FaBed size={30} color="#2ecc71" opacity={0.5} />
        </div>

        <div style={cardStyle}>
          <div>
            <h3 style={{ color: '#7f8c8d', fontSize: '14px' }}>PENDING COMPLAINTS</h3>
            <h2 style={{ color: '#e67e22', fontSize: '28px', margin: '5px 0' }}>
              {complaints.filter(c => c.status === 'Pending').length}
            </h2>
          </div>
          <i className="fas fa-exclamation-circle" style={{ fontSize: '30px', color: '#f39c12', opacity: 0.5 }}></i>
        </div>
      </div>

      {/* --- SEARCH BAR --- */}
      <div style={{ background: 'white', padding: '15px', borderRadius: '10px', marginTop: '25px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '5px', padding: '0 15px' }}>
          <FaSearch style={{ color: '#95a5a6' }} />
          <input
            type="text"
            placeholder="Search by Name, City or Course..."
            style={{ border: 'none', padding: '12px', width: '100%', outline: 'none', fontSize: '14px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* --- STUDENT TABLE (UPDATED COLUMNS) --- */}
      <div style={{ background: 'white', padding: '20px', marginTop: '25px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflowX: 'auto' }}>
        <h3 style={{ color: '#2c3e50', marginBottom: '15px', borderBottom: '2px solid #f1f2f6', paddingBottom: '10px' }}>
          Recently Admitted Students
        </h3>

        {filteredStudents.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '30px', color: '#95a5a6' }}>No students found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
            <thead>
              <tr style={{ background: '#f8f9fa', textAlign: 'left', color: '#555' }}>
                <th style={{ padding: '15px' }}>Name</th>
                <th>Course</th>
                <th>Percent</th>
                <th>City</th>
                <th>Mobile (Student)</th>
                <th>Room</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id || student._id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold', color: '#2c3e50' }}>{student.name}</td>
                  <td style={{ color: '#555' }}>{student.course || '-'}</td>
                  <td>
                    <span style={{ background: '#e1f5fe', color: '#0288d1', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                      {student.percentage ? `${student.percentage}%` : '-'}
                    </span>
                  </td>
                  <td style={{ color: '#555' }}>{student.city}</td>
                  <td style={{ color: '#555' }}>{student.studentMobile || '-'}</td>
                  <td>
                    <span style={{ background: '#fff3cd', color: '#856404', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                      {student.roomNo || student.room}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(student.id || student._id)}
                      style={{
                        background: '#ffebee', color: '#c62828', border: 'none',
                        padding: '6px 10px', borderRadius: '4px', cursor: 'pointer',
                        transition: '0.2s'
                      }}
                      title="Delete Student"
                    >
                      <FaTrash size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;