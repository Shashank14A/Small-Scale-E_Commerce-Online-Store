import axios from "axios";
import { getToken } from "../utils/auth";

const API_URL = "http://localhost:5000/api/products";

const authHeaders = () => {
  const token = getToken();
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
};

export const getAllProducts = () => axios.get(API_URL);
export const addProduct = (data) => axios.post(API_URL, data, authHeaders());
export const updateProduct = (id, data) =>
  axios.put(`${API_URL}/${id}`, data, authHeaders());
export const deleteProduct = (id) =>
  axios.delete(`${API_URL}/${id}`, authHeaders());
