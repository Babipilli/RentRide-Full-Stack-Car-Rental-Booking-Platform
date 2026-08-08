import api from './api';

// Customer APIs
export const createBookingApi = (data) => api.post('/api/customer/bookings', data);
export const cancelBookingApi = (bookingId) => api.put(`/api/customer/bookings/${bookingId}/cancel`);
export const getCustomerBookingsApi = () => api.get('/api/customer/bookings');
export const getCustomerBookingByIdApi = (id) => api.get(`/api/customer/bookings/${id}`);

// Admin APIs
export const getAllBookingsApi = () => api.get('/api/admin/bookings');
export const getBookingByIdAdminApi = (id) => api.get(`/api/admin/bookings/${id}`);
export const approveBookingApi = (bookingId, vehicleId) => api.put(`/api/admin/bookings/${bookingId}/approve`, { vehicleId });
export const rejectBookingApi = (bookingId) => api.put(`/api/admin/bookings/${bookingId}/reject`);
