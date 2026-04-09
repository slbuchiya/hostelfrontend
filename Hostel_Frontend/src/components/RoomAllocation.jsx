import React, { useState } from 'react';

const RoomAllocation = ({ students }) => {
    const [selectedRoom, setSelectedRoom] = useState(null);

    // Floor and Room Structure
    const floors = {
        ground: {
            wingA: Array.from({ length: 14 }, (_, i) => `A-${i + 1}`),
            wingB: Array.from({ length: 14 }, (_, i) => `B-${i + 15}`)
        },
        first: {
            wingB: Array.from({ length: 3 }, (_, i) => `B-${i + 29}`),
            wingA: Array.from({ length: 15 }, (_, i) => `A-${i + 32}`)
        }
    };

    // Function to get room details
    const getRoomDetails = (roomNo) => {
        // Find students in this room (checking both 'roomNo' and 'room' keys for compatibility)
        const occupants = students.filter(s => (s.roomNo || s.room || "").toLowerCase() === roomNo.toLowerCase());
        const capacity = 3;

        let colorClass = 'room-vacant';
        if (occupants.length >= capacity) colorClass = 'room-full';
        else if (occupants.length > 0) colorClass = 'room-partial';

        return { occupants, capacity, colorClass };
    };

    const handleRoomClick = (roomNo) => {
        const details = getRoomDetails(roomNo);
        setSelectedRoom({ roomNo, ...details });
    };

    const RoomCard = ({ roomNo }) => {
        const { occupants, capacity, colorClass } = getRoomDetails(roomNo);
        return (
            <div
                className={`room-box ${colorClass}`}
                onClick={() => handleRoomClick(roomNo)}
            >
                <strong>{roomNo}</strong>
                <div style={{ fontSize: '12px', marginTop: '5px' }}>
                    <i className="fas fa-bed"></i> {occupants.length} / {capacity}
                </div>
            </div>
        );
    };

    return (
        <div>
            <h2 className="mb-4">Hostel Room Allocation</h2>

            <div className="flex justify-between items-center mb-4">
                <div className="flex gap-4">
                    <span className="badge-legend room-vacant">Available (Green)</span>
                    <span className="badge-legend room-partial">Partial (Orange)</span>
                    <span className="badge-legend room-full">Full (Red)</span>
                </div>
            </div>

            {/* --- GROUND FLOOR --- */}
            <div className="floor-container">
                <h3 className="floor-title">Ground Floor</h3>
                <div className="wings-wrapper">
                    <div className="wing-section left-wing">
                        <h4>Wing A (Left)</h4>
                        <div className="rooms-grid">
                            {floors.ground.wingA.map(room => <RoomCard key={room} roomNo={room} />)}
                        </div>
                    </div>
                    <div className="wing-divider"></div>
                    <div className="wing-section right-wing">
                        <h4>Wing B (Right)</h4>
                        <div className="rooms-grid">
                            {floors.ground.wingB.map(room => <RoomCard key={room} roomNo={room} />)}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- FIRST FLOOR --- */}
            <div className="floor-container" style={{ marginTop: '30px' }}>
                <h3 className="floor-title">First Floor</h3>
                <div className="wings-wrapper">
                    <div className="wing-section left-wing">
                        <h4>Wing A (Left)</h4>
                        <div className="rooms-grid">
                            {floors.first.wingA.map(room => <RoomCard key={room} roomNo={room} />)}
                        </div>
                    </div>
                    <div className="wing-divider"></div>
                    <div className="wing-section right-wing">
                        <h4>Wing B (Right)</h4>
                        <div className="rooms-grid">
                            {floors.first.wingB.map(room => <RoomCard key={room} roomNo={room} />)}
                        </div>
                    </div>
                </div>
            </div>

            {/* --- POPUP MODAL (SHOW DETAILS) --- */}
            {selectedRoom && (
                <div className="modal-overlay" onClick={() => setSelectedRoom(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-4">
                            <h3>Room Details: {selectedRoom.roomNo}</h3>
                            <button className="btn btn-danger" onClick={() => setSelectedRoom(null)}>X</button>
                        </div>

                        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                            <h4>Occupants: {selectedRoom.occupants.length} / {selectedRoom.capacity}</h4>
                        </div>

                        {selectedRoom.occupants.length > 0 ? (
                            <table style={{ width: '100%', border: '1px solid #ddd' }}>
                                <thead style={{ background: '#f8f9fa' }}>
                                    <tr>
                                        {/* Roll No Removed, Name, Course, Percent, City Added */}
                                        <th style={{ padding: '8px' }}>Name</th>
                                        <th>Course</th>
                                        <th>Percent</th>
                                        <th>City</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {selectedRoom.occupants.map((student, index) => (
                                        <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                            <td style={{ padding: '8px', fontWeight: 'bold' }}>{student.name}</td>
                                            <td>{student.course || '-'}</td>
                                            <td>{student.percentage ? `${student.percentage}%` : '-'}</td>
                                            <td>{student.city}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p style={{ textAlign: 'center', color: 'green', padding: '20px' }}>
                                This room is currently empty.
                            </p>
                        )}

                        <div style={{ marginTop: '20px', textAlign: 'right' }}>
                            <button className="btn btn-primary" onClick={() => setSelectedRoom(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RoomAllocation;