import React, { useState } from 'react';
import { Form, Button, Container, Card, Alert } from 'react-bootstrap';
import courseService from '../services/courseService';
import { useNavigate } from 'react-router-dom';

const CreateCourse = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        price: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const { title, description, category, price } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            await courseService.createCourse(formData, user.token);
            setMessage('Course created successfully!');
            setTimeout(() => navigate('/instructor-dashboard'), 2000);
        } catch (err) {
            setMessage('Failed to create course.');
        }
    };

    return (
        <Container className="mt-5">
            <Card className="p-4 shadow-sm">
                <h3>Create New Course</h3>
                {message && <Alert variant={message.includes('success') ? 'success' : 'danger'}>{message}</Alert>}
                <Form onSubmit={onSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Course Title</Form.Label>
                        <Form.Control type="text" name="title" value={title} onChange={onChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control as="textarea" rows={3} name="description" value={description} onChange={onChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Category</Form.Label>
                        <Form.Control type="text" name="category" value={category} onChange={onChange} required />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Price ($)</Form.Label>
                        <Form.Control type="number" name="price" value={price} onChange={onChange} required />
                    </Form.Group>
                    <Button variant="primary" type="submit">Publish Course</Button>
                </Form>
            </Card>
        </Container>
    );
};

export default CreateCourse;