import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import axios from 'axios';

const CourseList = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            const res = await axios.get('/api/courses');
            setCourses(res.data);
        };
        fetchCourses();
    }, []);

    const handleEnroll = async (courseId) => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) return alert("Please login first");

        try {
            await axios.post('/api/enroll', { courseId }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            alert("Enrolled Successfully!");
        } catch (err) {
            alert(err.response.data.message);
        }
    };

    return (
        <Container className="mt-4">
            <h2 className="mb-4 text-center">Available Courses</h2>
            <Row>
                {courses.map(course => (
                    <Col md={4} key={course._id} className="mb-4">
                        <Card className="shadow-sm h-100">
                            <Card.Body>
                                <Card.Title>{course.title}</Card.Title>
                                <Card.Subtitle className="mb-2 text-muted">{course.category}</Card.Subtitle>
                                <Card.Text>{course.description.substring(0, 100)}...</Card.Text>
                                <Card.Text className="fw-bold">Price: ${course.price}</Card.Text>
                                <Button variant="primary" onClick={() => handleEnroll(course._id)}>Enroll Now</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default CourseList;