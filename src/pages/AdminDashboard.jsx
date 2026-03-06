import React, { useEffect, useState } from 'react';
import { Container, Table, Button, Alert } from 'react-bootstrap';
import adminService from '../services/adminService';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const userData = JSON.parse(localStorage.getItem('user'));
            const data = await adminService.getAllUsers(userData.token);
            setUsers(data);
        } catch (err) {
            setMessage('Failed to load users');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                const userData = JSON.parse(localStorage.getItem('user'));
                await adminService.deleteUser(id, userData.token);
                setMessage('User deleted successfully');
                loadUsers(); // List refresh karein
            } catch (err) {
                setMessage('Error deleting user');
            }
        }
    };
    const [courses, setCourses] = useState([]);

useEffect(() => {
    const fetchAllData = async () => {
        const userData = JSON.parse(localStorage.getItem('user'));
        // Users fetch karne ke saath courses bhi fetch karein
        const resCourses = await axios.get('/api/courses');
        setCourses(resCourses.data);
    };
    fetchAllData();
}, []);

// Delete Course Function
const deleteCourseByAdmin = async (id) => {
    if (window.confirm("Admin: Are you sure to delete this course?")) {
        const userData = JSON.parse(localStorage.getItem('user'));
        await axios.delete(`/api/courses/${id}`, {
            headers: { Authorization: `Bearer ${userData.token}` }
        });
        setCourses(courses.filter(c => c._id !== id));
    }
};

    return (
        <Container className="mt-4">
            <h2 className="mb-4">Admin Dashboard - Manage Users</h2>
            {message && <Alert variant="info">{message}</Alert>}
            <Table striped bordered hover responsive className="shadow-sm">
                <thead className="table-dark">
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td>
                                <Button variant="danger" size="sm" onClick={() => handleDelete(user._id)}>
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
            <h3 className="mt-5">Manage All Courses</h3>
<Table striped bordered hover responsive className="shadow-sm mt-3">
    <thead className="table-dark">
        <tr>
            <th>Title</th>
            <th>Instructor</th>
            <th>Category</th>
            <th>Actions</th>
        </tr>
    </thead>
    <tbody>
        {courses.map(course => (
            <tr key={course._id}>
                <td>{course.title}</td>
                <td>{course.instructor?.name || "N/A"}</td>
                <td>{course.category}</td>
                <td>
                    <Button as={Link} to={`/edit-course/${course._id}`} variant="warning" size="sm" className="me-2">Edit</Button>
                    <Button variant="danger" size="sm" onClick={() => deleteCourseByAdmin(course._id)}>Delete</Button>
                </td>
            </tr>
        ))}
    </tbody>
</Table>
        </Container>
    );
};

export default AdminDashboard;