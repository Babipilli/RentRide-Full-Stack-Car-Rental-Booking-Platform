import React, { useEffect, useState } from 'react';
import { getAllCompaniesApi, createCompanyApi, updateCompanyApi, deleteCompanyApi } from '../../services/companyService';
import LoadingSpinner from '../../components/LoadingSpinner';
import Swal from 'sweetalert2';

const AdminCompaniesPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ companyName: '', description: '' });
  const [editId, setEditId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchCompanies(); }, []);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const res = await getAllCompaniesApi();
      if (res.success) setCompanies(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let res;
      if (editId) {
        res = await updateCompanyApi(editId, formData);
      } else {
        res = await createCompanyApi(formData);
      }
      if (res.success) {
        Swal.fire('Success', editId ? 'Company updated!' : 'Company added!', 'success');
        setFormData({ companyName: '', description: '' });
        setEditId(null);
        fetchCompanies();
      }
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    } finally { setSubmitting(false); }
  };

  const handleEdit = (company) => {
    setEditId(company.id);
    setFormData({ companyName: company.companyName, description: company.description || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Company?',
      text: 'This will remove the company. Variants under it may also be affected.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#334155',
      confirmButtonText: 'Delete',
    });
    if (result.isConfirmed) {
      try {
        await deleteCompanyApi(id);
        Swal.fire('Deleted!', 'Company has been removed.', 'success');
        fetchCompanies();
      } catch (err) { Swal.fire('Error', err.message, 'error'); }
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-light mb-4"><i className="bi bi-building me-2 text-primary"></i>Manage Companies</h2>

      {/* Form */}
      <div className="custom-card p-4 mb-5">
        <h5 className="fw-bold text-light mb-3">{editId ? 'Edit Company' : 'Add New Company'}</h5>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12 col-md-4">
              <label className="form-label-custom">Company Name *</label>
              <input type="text" className="form-control form-control-custom" value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} required />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label-custom">Description</label>
              <input type="text" className="form-control form-control-custom" value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </div>
            <div className="col-12 col-md-2 d-flex align-items-end gap-2">
              <button type="submit" className="btn btn-primary-custom w-100" disabled={submitting}>
                {submitting ? '...' : editId ? 'Update' : 'Add'}
              </button>
              {editId && (
                <button type="button" className="btn btn-outline-secondary w-100"
                  onClick={() => { setEditId(null); setFormData({ companyName: '', description: '' }); }}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* Table */}
      {loading ? <LoadingSpinner /> : (
        <div className="custom-card overflow-hidden">
          <table className="table table-custom mb-0">
            <thead>
              <tr>
                <th>#</th><th>Company Name</th><th>Description</th><th>Created At</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((c, i) => (
                <tr key={c.id}>
                  <td className="text-muted">{i + 1}</td>
                  <td className="fw-semibold text-light">{c.companyName}</td>
                  <td className="text-muted">{c.description || '—'}</td>
                  <td className="text-muted small">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary rounded-2 me-2" onClick={() => handleEdit(c)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger rounded-2" onClick={() => handleDelete(c.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {companies.length === 0 && (
                <tr><td colSpan={5} className="text-center text-muted py-4">No companies found. Add the first one above.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminCompaniesPage;
