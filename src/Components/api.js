import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Mango Products ───────────────────────────────────────────────
export const getAllMangoes = () => api.get('/mangoes');
export const getMangoById = (id) => api.get(`/mangoes/${id}`);
export const createMango = (formData) =>
  api.post('/mangoes', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateMango = (id, formData) =>
  api.put(`/mangoes/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteMango = (id) => api.delete(`/mangoes/${id}`);

// ─── Orders ───────────────────────────────────────────────────────
export const createOrder = (orderData) => api.post('/orders', orderData);
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const getAllOrders = () => api.get('/orders');
export const updateOrderStatus = (id, status) =>
  api.put(`/orders/${id}/status`, { status });

// ─── QR Payment ───────────────────────────────────────────────────
export const generateQR = (orderId) => api.get(`/orders/${orderId}/qr`);

export default api;