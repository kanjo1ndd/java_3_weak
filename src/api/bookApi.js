import api from './axios';

export const createBook = (payload) => api.post('/api/book', payload);
export const getBook = (id) => api.get(`/api/book/${id}`);
export const updateBook = (id, payload) => api.put(`/api/book/${id}`, payload);
export const deleteBook = (id) => api.delete(`/api/book/${id}`);
export const listBooks = (body) => api.post('/api/book/_list', body);
export const reportBooks = (body, responseType = 'blob') => api.post('/api/book/_report', body, { responseType });
export const uploadBooks = (formData) => api.post('/api/book/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });