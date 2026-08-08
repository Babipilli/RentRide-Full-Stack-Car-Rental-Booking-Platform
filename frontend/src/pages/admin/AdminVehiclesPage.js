import React, { useEffect, useState } from 'react';
import { getAllVehiclesApi, createVehicleApi, deleteVehicleApi } from '../../services/vehicleService';
import { getAllVariantsApi } from '../../services/variantService';
import LoadingSpinner from '../../components/LoadingSpinner';
import Swal from 'sweetalert2';

const AdminVehiclesPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ variantId: '', registrationNumber: '', availabilityStatus: 'AVAILABLE' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchVehicles();
    fetchVariants();
  }, []);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const res = await getAllVehiclesApi();
      if (res.success) setVehicles(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const fetchVariants = async () => {
    try {
      const res = await getAllVariantsApi();
      if (res.success) setVariants(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await createVehicleApi({ ...formData, variantId: Number(formData.variantId) });
      if (res.success) {
        Swal.fire('Success', 'Vehicle registered!', 'success');
        setFormData({ variantId: '', registrationNumber: '', availabilityStatus: 'AVAILABLE' });
        fetchVehicles();
      }
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({ title: 'Remove Vehicle?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#ef4444', cancelButtonColor: '#334155', confirmButtonText: 'Remove' });
    if (result.isConfirmed) {
      try {
        await deleteVehicleApi(id);
        Swal.fire('Removed', 'Vehicle deleted.', 'success');
        fetchVehicles();
      } catch (err) { Swal.fire('Error', err.message, 'error'); }
    }
  };

  const statusColor = (s) => s === 'AVAILABLE' ? 'success' : s === 'BOOKED' ? 'warning' : 'secondary';

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-light mb-4"><i className="bi bi-truck me-2 text-primary"></i>Physical Vehicle Inventory</h2>

      {/* Add Vehicle Form */}
      <div className="custom-card p-4 mb-5">
        <h5 className="fw-bold text-light mb-3">Register New Physical Vehicle</h5>
        <form onSubmit={handleSubmit}>
          <div className="row g-3 align-items-end">
            <div className="col-12 col-md-4">
              <label className="form-label-custom">Car Variant *</label>
              <select className="form-select form-control-custom" value={formData.variantId} onChange={(e) => setFormData({ ...formData, variantId: e.target.value })} required>
                <option value="">Select Variant</option>
                {variants.map(v => <option key={v.id} value={v.id}>{v.companyName} – {v.variantName}</option>)}
              </select>
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label-custom">Registration Number *</label>
              <input type="text" className="form-control form-control-custom" placeholder="e.g. MH12AB1234" value={formData.registrationNumber} onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value.toUpperCase() })} required />
            </div>
            <div className="col-12 col-md-2">
              <label className="form-label-custom">Status</label>
              <select className="form-select form-control-custom" value={formData.availabilityStatus} onChange={(e) => setFormData({ ...formData, availabilityStatus: e.target.value })}>
                <option value="AVAILABLE">Available</option>
                <option value="MAINTENANCE">Maintenance</option>
              </select>
            </div>
            <div className="col-12 col-md-2">
              <button type="submit" className="btn btn-primary-custom w-100" disabled={submitting}>
                {submitting ? '...' : 'Register'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Vehicle Table */}
      {loading ? <LoadingSpinner /> : (
        <div className="custom-card overflow-hidden">
          <table className="table table-custom mb-0">
            <thead>
              <tr>
                <th>#</th><th>Registration No.</th><th>Variant</th><th>Company</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v, i) => (
                <tr key={v.id}>
                  <td className="text-muted">{i + 1}</td>
                  <td className="fw-bold text-light font-monospace">{v.registrationNumber}</td>
                  <td className="text-light">{v.variantName}</td>
                  <td className="text-muted">{v.companyName}</td>
                  <td>
                    <span className={`badge bg-${statusColor(v.availabilityStatus)}-subtle text-${statusColor(v.availabilityStatus)} border border-${statusColor(v.availabilityStatus)}-subtle rounded-pill px-3`}>
                      {v.availabilityStatus}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline-danger rounded-2" onClick={() => handleDelete(v.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {vehicles.length === 0 && (
                <tr><td colSpan={6} className="text-center text-muted py-4">No vehicles registered yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminVehiclesPage;
