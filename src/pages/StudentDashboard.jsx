import React, { useEffect, useState } from 'react';
import { Container, Table, Badge } from 'react-bootstrap';
import axios from 'axios';

const StudentDashboard = () => {
    const [myCourses, setMyCourses] = useState([]);

    useEffect(() => {
        const fetchMyCourses = async () => {
            const userData = JSON.parse(localStorage.getItem('user'));
            try {
                const res = await axios.get('/api/enroll/my-courses', {
                    headers: { Authorization: `Bearer ${userData.token}` }
                });
                setMyCourses(res.data);
            } catch (err) {
                console.error("Error fetching enrolled courses");
            }
        };
        fetchMyCourses();
    }, []);

    return (
        <Container className="mt-4">
            <h2 className="mb-4">My Enrolled Courses</h2>
            {myCourses.length === 0 ? (
                <p>You haven't enrolled in any courses yet.</p>
            ) : (
                <Table striped bordered hover responsive className="shadow-sm">
                    <thead className="table-dark">
                        <tr>
                            <th>Course Title</th>
                            <th>Category</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myCourses.map((item) => (
                            <tr key={item._id}>
                                <td>{item.course?.title || "Course Deleted"}</td>
                                <td>{item.course?.category}</td>
                                <td>
                                    <Badge bg="success">Enrolled</Badge>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Container>
    );
};

export default StudentDashboard;