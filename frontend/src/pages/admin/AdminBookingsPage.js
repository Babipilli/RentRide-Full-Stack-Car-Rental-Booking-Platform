import React, { useEffect, useState } from 'react';
import { getAllBookingsApi, approveBookingApi, rejectBookingApi } from '../../services/bookingService';
import { getAvailableVehiclesByVariantApi } from '../../services/vehicleService';
import LoadingSpinner from '../../components/LoadingSpinner';
import Swal from 'sweetalert2';

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'PENDING': return 'badge-pending';
    case 'APPROVED': return 'badge-approved';
    case 'PAID_AND_CONFIRMED': return 'badge-confirmed';
    case 'REJECTED': case 'DEACTIVATED': return 'badge-rejected';
    default: return 'badge-pending';
  }
};

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [availableVehicles, setAvailableVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await getAllBookingsApi();
      if (res.success) setBookings(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleApproveClick = async (booking) => {
    setSelectedBooking(booking);
    setSelectedVehicleId('');
    try {
      const res = await getAvailableVehiclesByVariantApi(booking.variant.id);
      if (res.success) setAvailableVehicles(res.data);
    } catch (err) {
      Swal.fire('Error', 'Could not fetch available vehicles: ' + err.message, 'error');
    }
  };

  const handleConfirmApproval = async () => {
    if (!selectedVehicleId) {
      Swal.fire('Required', 'Please select a vehicle to assign.', 'warning');
      return;
    }
    setProcessing(true);
    try {
      const res = await approveBookingApi(selectedBooking.id, Number(selectedVehicleId));
      if (res.success) {
        Swal.fire('Approved!', 'Booking approved and vehicle assigned.', 'success');
        setSelectedBooking(null);
        fetchBookings();
      }
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    } finally { setProcessing(false); }
  };

  const handleReject = async (bookingId) => {
    const result = await Swal.fire({ title: 'Reject Booking?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#ef4444', cancelButtonColor: '#334155', confirmButtonText: 'Reject' });
    if (result.isConfirmed) {
      try {
        await rejectBookingApi(bookingId);
        Swal.fire('Rejected', 'Booking has been rejected.', 'success');
        fetchBookings();
      } catch (err) { Swal.fire('Error', err.message, 'error'); }
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-light mb-4"><i className="bi bi-card-checklist me-2 text-primary"></i>All Customer Bookings</h2>

      {/* Approval Modal */}
      {selectedBooking && (
        <div className="custom-card p-4 mb-4 border border-primary-subtle">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h5 className="fw-bold text-light mb-0">Approve Booking #{selectedBooking.id}</h5>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => setSelectedBooking(null)}>
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <div className="text-muted small">Customer</div>
              <div className="fw-bold text-light">{selectedBooking.customer?.firstName} {selectedBooking.customer?.lastName}</div>
              <div className="text-muted small">{selectedBooking.customer?.email}</div>
            </div>
            <div className="col-md-6">
              <div className="text-muted small">Variant & Dates</div>
              <div className="fw-bold text-light">{selectedBooking.variant?.variantName}</div>
              <div className="text-muted small">{selectedBooking.fromDate} → {selectedBooking.toDate} ({selectedBooking.totalDays} Days)</div>
            </div>
            {selectedBooking.customer?.drivingLicense && (
              <div className="col-md-6">
                <div className="text-muted small">Driving License</div>
                <div className="fw-bold text-light">{selectedBooking.customer.drivingLicense.licenseNumber}</div>
                <div className="text-muted small">Expires: {selectedBooking.customer.drivingLicense.expiryDate}</div>
                {selectedBooking.customer.drivingLicense.licenseImage && (
                  <img src={`http://localhost:8080${selectedBooking.customer.drivingLicense.licenseImage}`} alt="License" className="mt-2 rounded-3" style={{ maxHeight: '100px' }} />
                )}
              </div>
            )}
          </div>
          {availableVehicles.length === 0 ? (
            <div className="alert alert-warning rounded-3">No available vehicles for this variant. Add vehicles to inventory first.</div>
          ) : (
            <div className="d-flex gap-3 align-items-center">
              <select className="form-select form-control-custom flex-fill" value={selectedVehicleId} onChange={(e) => setSelectedVehicleId(e.target.value)}>
                <option value="">— Select Available Vehicle —</option>
                {availableVehicles.map(v => (
                  <option key={v.id} value={v.id}>{v.registrationNumber}</option>
                ))}
              </select>
              <button className="btn btn-success-custom px-4" onClick={handleConfirmApproval} disabled={processing}>
                {processing ? 'Approving...' : 'Confirm Approval'}
              </button>
            </div>
          )}
        </div>
      )}

      {loading ? <LoadingSpinner /> : (
        <div className="custom-card overflow-hidden">
          <table className="table table-custom mb-0">
            <thead>
              <tr><th>#</th><th>Customer</th><th>Variant</th><th>Dates</th><th>Rent</th><th>Vehicle</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {bookings.map((b, i) => (
                <tr key={b.id}>
                  <td className="text-muted">#{b.id}</td>
                  <td>
                    <div className="fw-semibold text-light">{b.customer?.firstName} {b.customer?.lastName}</div>
                    <div className="text-muted small">{b.customer?.email}</div>
                  </td>
                  <td>
                    <div className="text-light">{b.variant?.variantName}</div>
                    <div className="text-muted small">{b.variant?.companyName}</div>
                  </td>
                  <td>
                    <div className="text-light small">{b.fromDate}</div>
                    <div className="text-muted small">→ {b.toDate}</div>
                    <div className="text-muted small">{b.totalDays} Days</div>
                  </td>
                  <td className="fw-bold text-primary">₹{b.totalRent}</td>
                  <td className="text-success small font-monospace">{b.vehicle?.registrationNumber || <span className="text-muted">—</span>}</td>
                  <td>
                    <span className={`badge-custom ${getStatusBadgeClass(b.bookingStatus)}`}>{b.bookingStatus}</span>
                  </td>
                  <td>
                    {b.bookingStatus === 'PENDING' && (
                      <div className="d-flex gap-1">
                        <button className="btn btn-sm btn-success rounded-2" onClick={() => handleApproveClick(b)} title="Approve">
                          <i className="bi bi-check-lg"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger rounded-2" onClick={() => handleReject(b.id)} title="Reject">
                          <i className="bi bi-x-lg"></i>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr><td colSpan={8} className="text-center text-muted py-4">No bookings found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBookingsPage;
