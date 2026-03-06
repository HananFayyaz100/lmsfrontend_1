import axios from "axios"
const API_URI = "/api/auth";
const register = async (userData) => {
    const response = await axios.post(`${API_URI}/register`, userData);
    return response.data;
}
const login = async (userData) => {
    const response = await axios.post(`${API_URI}/login`, userData);
    if(response.data.token){
        localStorage.setItem("user", JSON.stringify(response.data));
    }
    return response.data;
}
export default {register, login};