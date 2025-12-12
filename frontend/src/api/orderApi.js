// frontend/src/api/orderApi.js
import axios from 'axios';
import { getToken } from '../utils/auth';

const API_URL = 'http://localhost:5000/api/orders';

//  Admin: Get all orders
export const getAllOrders = async () => {
  const token = getToken();
  return await axios.get(`${API_URL}/admin/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

//  User: Get my orders
export const getUserOrders = async () => {
  const token = getToken();
  return await axios.get(`${API_URL}/myorders`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

//  User: Cancel an order
export const cancelOrder = async (id) => {
  const token = getToken();
  return await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
