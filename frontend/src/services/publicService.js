import api from './api';

export const getPublicCompaniesApi = () => api.get('/api/public/companies');
export const getPublicVariantsApi = (companyName) => {
  const query = companyName ? `?companyName=${encodeURIComponent(companyName)}` : '';
  return api.get(`/api/public/variants${query}`);
};
export const getPublicVariantByIdApi = (id) => api.get(`/api/public/variants/${id}`);
