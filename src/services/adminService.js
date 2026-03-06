import axios from "axios"
const API_URI =  "/api/users/"
const getAllUsers = async(token) => {
    const config = {headers: {Authorization: `Bearer ${token}`}};
    const response = await axios.get(API_URI, config);
    return response.data;
};
const deleteUser = async (id, token) => {
    const config = {headers: {Authorization: `Bearer ${token}`}};
    const response = await axios.delete(`${API_URI}${id}`, config);
    return response.data;
}
export default {getAllUsers, deleteUser};