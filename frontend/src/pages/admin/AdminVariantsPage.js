import React, { useEffect, useState } from 'react';
import { getAllVariantsApi, deleteVariantApi, createVariantApi, updateVariantApi } from '../../services/variantService';
import { getAllCompaniesApi } from '../../services/companyService';
import LoadingSpinner from '../../components/LoadingSpinner';
import Swal from 'sweetalert2';

const API_BASE = 'http://localhost:8080';

const emptyForm = {
  companyId: '', variantName: '', description: '', modelNumber: '',
  modelYear: '', fuelType: 'PETROL', ac: 'YES', seatingCapacity: '', rentPerDay: '', image: ''
};

const AdminVariantsPage = () => {
  const [variants, setVariants] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [editId, setEditId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAll();
    fetchCompanies();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await getAllVariantsApi();
      if (res.success) setVariants(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const fetchCompanies = async () => {
    try {
      const res = await getAllCompaniesApi();
      if (res.success) setCompanies(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formPayload = new FormData();
      const variantBlob = new Blob([JSON.stringify({ ...formData, companyId: Number(formData.companyId), modelYear: Number(formData.modelYear), seatingCapacity: Number(formData.seatingCapacity), rentPerDay: Number(formData.rentPerDay) })], { type: 'application/json' });
      formPayload.append('variant', variantBlob);
      if (imageFile) formPayload.append('image', imageFile);

      let res;
      if (editId) {
        res = await updateVariantApi(editId, formPayload);
      } else {
        res = await createVariantApi(formPayload);
      }

      if (res.success) {
        Swal.fire('Success', editId ? 'Variant updated!' : 'Variant added!', 'success');
        setShowForm(false);
        setFormData(emptyForm);
        setEditId(null);
        setImageFile(null);
        fetchAll();
      }
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    } finally { setSubmitting(false); }
  };

  const handleEdit = (v) => {
    setEditId(v.id);
    setFormData({ companyId: v.companyId, variantName: v.variantName, description: v.description || '', modelNumber: v.modelNumber, modelYear: v.modelYear, fuelType: v.fuelType, ac: v.ac, seatingCapacity: v.seatingCapacity, rentPerDay: v.rentPerDay, image: v.image || '' });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({ title: 'Delete Variant?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#ef4444', cancelButtonColor: '#334155', confirmButtonText: 'Delete' });
    if (result.isConfirmed) {
      try {
        await deleteVariantApi(id);
        Swal.fire('Deleted!', 'Variant removed.', 'success');
        fetchAll();
      } catch (err) { Swal.fire('Error', err.message, 'error'); }
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="fw-bold text-light mb-0"><i className="bi bi-grid-3x3-gap me-2 text-primary"></i>Manage Car Variants</h2>
        <button className="btn btn-primary-custom" onClick={() => { setShowForm(!showForm); setEditId(null); setFormData(emptyForm); }}>
          <i className={`bi ${showForm ? 'bi-x-circle' : 'bi-plus-circle'} me-2`}></i>{showForm ? 'Cancel' : 'Add Variant'}
        </button>
      </div>

      {showForm && (
        <div className="custom-card p-4 mb-5">
          <h5 className="fw-bold text-light mb-3">{editId ? 'Edit Variant' : 'Add New Car Variant'}</h5>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <label className="form-label-custom">Company *</label>
                <select className="form-select form-control-custom" value={formData.companyId} onChange={(e) => setFormData({ ...formData, companyId: e.target.value })} required>
                  <option value="">Select Company</option>
                  {companies.map(c => <option key={c.id} value={c.id}>{c.companyName}</option>)}
                </select>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label-custom">Variant Name *</label>
                <input type="text" className="form-control form-control-custom" value={formData.variantName} onChange={(e) => setFormData({ ...formData, variantName: e.target.value })} required />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label-custom">Model Number *</label>
                <input type="text" className="form-control form-control-custom" value={formData.modelNumber} onChange={(e) => setFormData({ ...formData, modelNumber: e.target.value })} required />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label-custom">Model Year *</label>
                <input type="number" className="form-control form-control-custom" value={formData.modelYear} onChange={(e) => setFormData({ ...formData, modelYear: e.target.value })} required />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label-custom">Fuel Type</label>
                <select className="form-select form-control-custom" value={formData.fuelType} onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}>
                  <option>PETROL</option><option>DIESEL</option><option>ELECTRIC</option><option>CNG</option>
                </select>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label-custom">AC</label>
                <select className="form-select form-control-custom" value={formData.ac} onChange={(e) => setFormData({ ...formData, ac: e.target.value })}>
                  <option value="YES">Yes</option><option value="NO">No</option>
                </select>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label-custom">Seating Capacity *</label>
                <input type="number" className="form-control form-control-custom" value={formData.seatingCapacity} onChange={(e) => setFormData({ ...formData, seatingCapacity: e.target.value })} required />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label-custom">Rent Per Day (₹) *</label>
                <input type="number" className="form-control form-control-custom" value={formData.rentPerDay} onChange={(e) => setFormData({ ...formData, rentPerDay: e.target.value })} required />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label-custom">Variant Image</label>
                <input type="file" accept="image/*" className="form-control form-control-custom" onChange={(e) => setImageFile(e.target.files[0])} />
              </div>
              <div className="col-12">
                <label className="form-label-custom">Description</label>
                <textarea className="form-control form-control-custom" rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}></textarea>
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-primary-custom px-5" disabled={submitting}>
                  {submitting ? 'Saving...' : editId ? 'Update Variant' : 'Add Variant'}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {loading ? <LoadingSpinner /> : (
        <div className="row g-4">
          {variants.map((v) => (
            <div key={v.id} className="col-12 col-md-6 col-lg-4">
              <div className="custom-card h-100">
                <div className="card-img-wrapper" style={{ height: '180px' }}>
                  <img src={v.image ? `${API_BASE}${v.image}` : 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80'} alt={v.variantName} />
                  <div className="price-pill">₹{v.rentPerDay}/day</div>
                </div>
                <div className="p-3">
                  <div className="text-muted small mb-1">{v.companyName}</div>
                  <h6 className="fw-bold text-light">{v.variantName}</h6>
                  <div className="text-muted small mb-2">{v.fuelType} • {v.ac} • {v.seatingCapacity} Seats • {v.modelYear}</div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary rounded-2 flex-fill" onClick={() => handleEdit(v)}><i className="bi bi-pencil me-1"></i>Edit</button>
                    <button className="btn btn-sm btn-outline-danger rounded-2 flex-fill" onClick={() => handleDelete(v.id)}><i className="bi bi-trash me-1"></i>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {variants.length === 0 && (
            <div className="col-12 text-center py-5 text-muted">No variants found. Add the first one!</div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminVariantsPage;
