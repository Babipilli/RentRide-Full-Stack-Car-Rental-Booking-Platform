import api from './api';

export const getAllVariantsApi = () => api.get('/api/admin/variants');
export const getVariantByIdApi = (id) => api.get(`/api/admin/variants/${id}`);
export const createVariantApi = (formData) => api.post('/api/admin/variants', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const updateVariantApi = (id, formData) => api.put(`/api/admin/variants/${id}`, formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const deleteVariantApi = (id) => api.delete(`/api/admin/variants/${id}`);
