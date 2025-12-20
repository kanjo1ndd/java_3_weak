import api from './axios';

export const fetchAuthors = () => api.get('/api/author');
export const createAuthor = (payload) => api.post('/api/author', payload);
export const updateAuthor = (id, payload) => api.put(`/api/author/${id}`, payload);
export const deleteAuthor = (id) => api.delete(`/api/author/${id}`);