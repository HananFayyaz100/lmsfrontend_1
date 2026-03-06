import React, { useEffect, useState } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ManageCourses = () => {
    const [myCourses, setMyCourses] = useState([]);

    useEffect(() => {
        const fetchMyCourses = async () => {
            const user = JSON.parse(localStorage.getItem('user'));
            const res = await axios.get('/api/courses/instructor-my-course', {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setMyCourses(res.data);
        };
        fetchMyCourses();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Delete this course?")) {
            const user = JSON.parse(localStorage.getItem('user'));
            await axios.delete(`/api/courses/${id}`, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setMyCourses(myCourses.filter(c => c._id !== id)); // List refresh
        }
    };
    const handleUpdate = async (id, updatedData) => {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        const res = await axios.put(`/api/courses/${id}`, updatedData, {
            headers: { Authorization: `Bearer ${user.token}` }
        });
        
        // State refresh karein taaki UI update ho jaye
        setMyCourses(myCourses.map(course => (course._id === id ? res.data : course)));
        alert("Course updated successfully!");
    } catch (err) {
        alert("Update failed: " + err.response.data.message);
    }
};

    return (
        <Container className="mt-4">
            <h3>Manage My Courses</h3>
            <Table striped bordered hover className="mt-3 shadow-sm">
                <thead className="table-dark">
                    <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {myCourses.map(course => (
                        <tr key={course._id}>
                            <td>{course.title}</td>
                            <td>{course.category}</td>
                            <td>${course.price}</td>
                            <td>
                                <Button as={Link} to={`/edit-course/${course._id}`} variant="warning" size="sm" className="me-2">Edit</Button>
                                <Button variant="danger" size="sm" onClick={() => handleDelete(course._id)}>Delete</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default ManageCourses;