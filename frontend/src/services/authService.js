import api from './api';

export const loginApi = (credentials) => api.post('/api/auth/login', credentials);
export const registerCustomerApi = (customerData) => api.post('/api/auth/register/customer', customerData);
export const createAdminApi = (adminData) => api.post('/api/auth/admin/create', adminData);
