import React from 'react';

const MessMenu = ({ menu, onUpdate, isAdmin }) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
        <div className="card">
            <div className="flex justify-between mb-4">
                <h3>Weekly Mess Menu</h3>
                {isAdmin && <span style={{ fontSize: 12, color: '#888' }}>* Click items to edit</span>}
            </div>
            <table>
                <thead><tr><th>Day</th><th>Breakfast</th><th>Lunch</th><th>Dinner</th></tr></thead>
                <tbody>
                    {days.map(day => (
                        <tr key={day}>
                            <td><strong>{day}</strong></td>
                            {['bf', 'lunch', 'dinner'].map(type => (
                                <td key={type}
                                    contentEditable={isAdmin}
                                    suppressContentEditableWarning
                                    onBlur={e => onUpdate(day, type, e.target.innerText)}
                                    style={{ cursor: isAdmin ? 'text' : 'default' }}>
                                    {menu[day] ? menu[day][type] : 'Loading...'}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MessMenu;
