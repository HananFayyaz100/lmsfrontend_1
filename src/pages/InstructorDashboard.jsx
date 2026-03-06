import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const InstructorDashboard = () => {
    return (
        <Container className="mt-4">
            <h2>Instructor Dashboard</h2>
            <hr />
            <Row>
                <Col md={4}>
                    <Card className="text-center p-3 shadow-sm">
                        <Card.Body>
                            <Card.Title>Create New Course</Card.Title>
                            <Card.Text>Add a new course to the platform.</Card.Text>
                            <Button as={Link} to="/create-course" variant="primary">Add Course</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="text-center p-3 shadow-sm">
                        <Card.Body>
                            <Card.Title>My Courses</Card.Title>
                            <Card.Text>View and edit your existing courses.</Card.Text>
                            <Button as={Link} to="/manage-courses" variant="secondary">Manage Courses</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default InstructorDashboard;