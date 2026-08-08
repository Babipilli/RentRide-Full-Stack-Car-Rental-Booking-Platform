import api from './api';

export const processPaymentApi = (paymentData) => api.post('/api/customer/payments/pay', paymentData);
export const getPaymentByBookingIdApi = (bookingId) => api.get(`/api/customer/payments/booking/${bookingId}`);
export const getPaymentByTransactionIdApi = (txnId) => api.get(`/api/admin/payments/txn/${txnId}`);
