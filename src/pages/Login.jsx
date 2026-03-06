import React, { useState } from 'react';
import { Form, Button, Container, Card, Alert } from 'react-bootstrap';
import authService from '../services/authServices';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { email, password } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await authService.login(formData);
            
            // Role ke mutabiq dashboard par redirect karna [cite: 56]
            if (data.user.role === 'Admin') {
                navigate('/admin-dashboard');
            } else if (data.user.role === 'Instructor') {
                navigate('/instructor-dashboard');
            } else {
                navigate('/student-dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid Credentials');
        }
    };

    return (
        <Container className="mt-5">
            <Card style={{ maxWidth: '450px', margin: 'auto', padding: '25px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                <h2 className="text-center mb-4">Login to LMS</h2>
                {error && <Alert variant="danger">{error}</Alert>}
                <Form onSubmit={onSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control 
                            type="email" 
                            name="email" 
                            value={email} 
                            onChange={onChange} 
                            required 
                            placeholder="Enter email" 
                        />
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label>Password</Form.Label>
                        <Form.Control 
                            type="password" 
                            name="password" 
                            value={password} 
                            onChange={onChange} 
                            required 
                            placeholder="Enter password" 
                        />
                    </Form.Group>

                    <Button variant="success" type="submit" className="w-100 mb-3">
                        Login
                    </Button>
                    <p className="text-center">
                        Don't have an account? <a href="/register">Register</a>
                    </p>
                </Form>
            </Card>
        </Container>
    );
};

export default Login;