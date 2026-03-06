import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const AppNavbar = () => {
    const navigate = useNavigate();
    
    // LocalStorage se user ka data nikalna
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('user'); // Token khatam
        navigate('/login'); // Login page par wapis
    };

    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow">
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
                    🚀 <span className="text-primary">E-</span>Learning
                </Navbar.Brand>
                
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/browse-courses">All Courses</Nav.Link>

                        {/* --- Role Based Links --- */}
                        
                        {/* 1. Agar Admin login hai */}
                        {user && user.user.role === 'Admin' && (
                            <Nav.Link as={Link} to="/admin-dashboard" className="text-warning fw-bold">
                                Admin Panel
                            </Nav.Link>
                        )}

                        {/* 2. Agar Instructor login hai */}
                        {user && user.user.role === 'Instructor' && (
                            <>
                                <Nav.Link as={Link} to="/instructor-dashboard">Dashboard</Nav.Link>
                                <Nav.Link as={Link} to="/manage-courses">My Courses</Nav.Link>
                            </>
                        )}

                        {/* 3. Agar Student login hai */}
                        {user && user.user.role === 'Student' && (
                            <Nav.Link as={Link} to="/student-dashboard">My Learning</Nav.Link>
                        )}
                    </Nav>

                    <Nav className="ms-auto">
                        {user ? (
                            <>
                                <span className="navbar-text me-3 text-light italic">
                                    Welcome, <b>{user.user.name}</b> ({user.user.role})
                                </span>
                                <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                <Button as={Link} to="/register" variant="primary" size="sm" className="ms-2">
                                    Join for Free
                                </Button>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default AppNavbar;