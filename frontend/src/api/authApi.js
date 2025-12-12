import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

export const registerUser = (data) => axios.post(`${API_URL}/register`, data);
export const loginUser = (data) => axios.post(`${API_URL}/login`, data);

export const getallusers = () => axios.get(`${API_URL}/getallusers`);
export const updateUser = async (id, values) =>
  axios.put(`${API_URL}/${id}`, values);
export const deleteUser = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};
