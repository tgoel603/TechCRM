import api from './api';

export const getClients = () => api.get('/user/clients').then((res) => res.data.clients);

export const createClient = (payload) =>
  api.post('/user/clients', payload).then((res) => res.data.client);

export const updateClient = (id, payload) =>
  api.put(`/user/clients/${id}`, payload).then((res) => res.data.client);

export const deleteClient = (id) => api.delete(`/user/clients/${id}`).then((res) => res.data);