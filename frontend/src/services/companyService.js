import api from './api';

export const getAllCompaniesApi = () => api.get('/api/admin/companies');
export const getCompanyByIdApi = (id) => api.get(`/api/admin/companies/${id}`);
export const createCompanyApi = (data) => api.post('/api/admin/companies', data);
export const updateCompanyApi = (id, data) => api.put(`/api/admin/companies/${id}`, data);
export const deleteCompanyApi = (id) => api.delete(`/api/admin/companies/${id}`);
