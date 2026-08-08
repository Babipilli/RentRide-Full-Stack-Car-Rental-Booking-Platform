import api from './api';

export const getProfileApi = () => api.get('/api/customer/profile');
export const updateProfileApi = (data) => api.put('/api/customer/profile', data);
export const getLicenseApi = () => api.get('/api/customer/license');
export const uploadLicenseApi = (formData) => api.post('/api/customer/license', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});

export const getAllCustomersApi = () => api.get('/api/admin/customers');
export const getCustomerByIdAdminApi = (id) => api.get(`/api/admin/customers/${id}`);
