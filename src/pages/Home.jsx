import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="homepage">
            {/* --- Hero Section --- */}
            <div className="bg-primary text-white py-5 mb-5 shadow" style={{ borderRadius: '0 0 50px 50px' }}>
                <Container className="py-5 text-center">
                    <Row className="justify-content-center">
                        <Col md={8}>
                            <h1 className="display-3 fw-bold mb-4">Master New Skills with Our LMS</h1>
                            <p className="lead mb-5">
                                Join thousands of students learning from the best instructors worldwide. 
                                Expert-led courses designed to help you reach your goals.
                            </p>
                            <div className="d-grid gap-3 d-sm-flex justify-content-sm-center">
                                <Button as={Link} to="/browse-courses" variant="light" size="lg" className="px-4 fw-bold text-primary">
                                    Explore Courses
                                </Button>
                                <Button as={Link} to="/register" variant="outline-light" size="lg" className="px-4">
                                    Start Teaching
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* --- Features Section --- */}
            <Container className="my-5">
                <h2 className="text-center mb-5 fw-bold">Why Choose Our Platform?</h2>
                <Row className="g-4">
                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm text-center p-3">
                            <Card.Body>
                                <div className="display-5 text-primary mb-3">🎓</div>
                                <Card.Title className="fw-bold">Expert Instructors</Card.Title>
                                <Card.Text>Learn from industry professionals who are passionate about teaching.</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm text-center p-3">
                            <Card.Body>
                                <div className="display-5 text-success mb-3">💻</div>
                                <Card.Title className="fw-bold">Flexible Learning</Card.Title>
                                <Card.Text>Access your courses anytime, anywhere, on any device.</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm text-center p-3">
                            <Card.Body>
                                <div className="display-5 text-warning mb-3">📜</div>
                                <Card.Title className="fw-bold">Certificates</Card.Title>
                                <Card.Text>Earn recognized certificates upon course completion to boost your CV.</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            {/* --- Stats Section --- */}
            <div className="bg-light py-5 mt-5 border-top border-bottom">
                <Container>
                    <Row className="text-center">
                        <Col md={4}>
                            <h2 className="fw-bold text-primary">100+</h2>
                            <p className="text-muted">Online Courses</p>
                        </Col>
                        <Col md={4}>
                            <h2 className="fw-bold text-primary">5000+</h2>
                            <p className="text-muted">Active Students</p>
                        </Col>
                        <Col md={4}>
                            <h2 className="fw-bold text-primary">50+</h2>
                            <p className="text-muted">Expert Tutors</p>
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    );
};

export default Home;