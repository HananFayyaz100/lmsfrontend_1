import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Button, Container } from 'react-bootstrap';
import axios from 'axios';

const EditCourse = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: '', description: '', category: '', price: '' });

    useEffect(() => {
        // Purana data fetch karein
        const fetchCourse = async () => {
            const res = await axios.get(`/api/courses/${id}`);
            setFormData(res.data);
        };
        fetchCourse();
    }, [id]);

    const onSubmit = async (e) => {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem('user'));
        await axios.put(`/api/courses/${id}`, formData, {
            headers: { Authorization: `Bearer ${user.token}` }
        });
        navigate('/manage-courses');
    };

    return (
        <Container className="mt-4">
            <h3>Edit Course</h3>
            <Form onSubmit={onSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                </Form.Group>
                {/* Baaki fields bhi isi tarah add karein (Description, Category, Price) */}
                <Button variant="primary" type="submit">Update Course</Button>
            </Form>
        </Container>
    );
};

export default EditCourse;