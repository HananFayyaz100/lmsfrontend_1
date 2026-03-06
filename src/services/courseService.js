import axios from 'axios';

const API_URL = '/api/courses/';

const createCourse = async (courseData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`, // JWT Token bhejna zaroori hai [cite: 104]
        },
    };
    const response = await axios.post(API_URL, courseData, config);
    return response.data;
};

export default { createCourse };