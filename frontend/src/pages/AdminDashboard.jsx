import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/users', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                });
                const data = await res.json();
                if (data.success) {
                    setUsers(data.users);
                }
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };

        if (user && user.role === 'admin') {
            fetchUsers();
        }
    }, [user]);

    const deleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                const res = await fetch(`http://localhost:5000/api/users/${id}`, {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                });
                const data = await res.json();
                if (data.success) {
                    setUsers(users.filter(u => u._id !== id));
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error(error);
                alert('Error deleting user');
            }
        }
    };

    const resetPassword = async (id) => {
        const newPassword = prompt('Enter new password for this user:');
        if (newPassword) {
            try {
                const res = await fetch(`http://localhost:5000/api/users/${id}/password`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    },
                    body: JSON.stringify({ password: newPassword })
                });
                const data = await res.json();
                if (data.success) {
                    alert('Password updated successfully');
                    // Refresh users to get new hash if needed, though hash changes
                    // window.location.reload(); 
                } else {
                    alert(data.message);
                }
            } catch (error) {
                console.error(error);
                alert('Error resetting password');
            }
        }
    };

    if (!user || user.role !== 'admin') {
        return <div className="container"><h2>Access Denied</h2><p>You must be an admin to view this page.</p></div>;
    }

    return (
        <div className="admin-dashboard container">
            <h1>Admin Dashboard</h1>
            <div className="stats-cards">
                <div className="card">
                    <h3>Total Users</h3>
                    <p>{users.length}</p>
                </div>
            </div>

            <h2>User Management</h2>
            <div className="table-responsive">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Password</th>
                            <th>Role</th>
                            <th>Phone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u._id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td title={u.password}>{u.password ? u.password.substring(0, 10) + '...' : 'N/A'}</td>
                                <td><span className={`badge badge-${u.role}`}>{u.role}</span></td>
                                <td>{u.phone}</td>
                                <td>
                                    {u.role !== 'admin' && (
                                        <>
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => resetPassword(u._id)}
                                                style={{ marginRight: '5px' }}
                                            >
                                                Reset
                                            </button>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => deleteUser(u._id)}
                                            >
                                                Delete
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
