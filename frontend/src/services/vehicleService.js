import api from './api';

export const getAllVehiclesApi = () => api.get('/api/admin/vehicles');
export const getVehicleByIdApi = (id) => api.get(`/api/admin/vehicles/${id}`);
export const getVehiclesByVariantApi = (variantId) => api.get(`/api/admin/vehicles/variant/${variantId}`);
export const getAvailableVehiclesByVariantApi = (variantId) => api.get(`/api/admin/vehicles/variant/${variantId}/available`);
export const createVehicleApi = (data) => api.post('/api/admin/vehicles', data);
export const updateVehicleApi = (id, data) => api.put(`/api/admin/vehicles/${id}`, data);
export const deleteVehicleApi = (id) => api.delete(`/api/admin/vehicles/${id}`);
