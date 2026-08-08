import React, { useEffect, useState } from 'react';
import { getAllCustomersApi } from '../../services/customerService';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminCustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await getAllCustomersApi();
        if (res.success) setCustomers(res.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchCustomers();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-light mb-4"><i className="bi bi-people me-2 text-primary"></i>Registered Customers</h2>

      {selectedCustomer && (
        <div className="custom-card p-4 mb-4 border border-primary-subtle">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold text-light mb-0">Customer Details: {selectedCustomer.firstName} {selectedCustomer.lastName}</h5>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => setSelectedCustomer(null)}>
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          <div className="row g-3">
            <div className="col-md-6">
              <table className="table table-custom mb-0">
                <tbody>
                  <tr><td className="text-muted">Email</td><td className="text-light">{selectedCustomer.email}</td></tr>
                  <tr><td className="text-muted">Contact</td><td className="text-light">{selectedCustomer.contactNumber}</td></tr>
                  <tr><td className="text-muted">Address</td><td className="text-light">{selectedCustomer.address}</td></tr>
                  <tr><td className="text-muted">City</td><td className="text-light">{selectedCustomer.city}</td></tr>
                  <tr><td className="text-muted">Pincode</td><td className="text-light">{selectedCustomer.pincode}</td></tr>
                </tbody>
              </table>
            </div>
            <div className="col-md-6">
              {selectedCustomer.drivingLicense ? (
                <>
                  <div className="text-success fw-bold mb-2"><i className="bi bi-patch-check-fill me-2"></i>Driving License On File</div>
                  <table className="table table-custom mb-2">
                    <tbody>
                      <tr><td className="text-muted">License No.</td><td className="text-light fw-bold">{selectedCustomer.drivingLicense.licenseNumber}</td></tr>
                      <tr><td className="text-muted">Expiry Date</td><td className="text-light">{selectedCustomer.drivingLicense.expiryDate}</td></tr>
                    </tbody>
                  </table>
                  {selectedCustomer.drivingLicense.licenseImage && (
                    <img
                      src={`http://localhost:8080${selectedCustomer.drivingLicense.licenseImage}`}
                      alt="License Document"
                      className="img-fluid rounded-3 border border-secondary"
                      style={{ maxHeight: '150px' }}
                    />
                  )}
                </>
              ) : (
                <div className="alert alert-warning rounded-3">
                  <i className="bi bi-exclamation-triangle me-2"></i>No Driving License uploaded by this customer.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {loading ? <LoadingSpinner /> : (
        <div className="custom-card overflow-hidden">
          <table className="table table-custom mb-0">
            <thead>
              <tr><th>#</th><th>Name</th><th>Email</th><th>City</th><th>License</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {customers.map((c, i) => (
                <tr key={c.id}>
                  <td className="text-muted">{i + 1}</td>
                  <td className="fw-semibold text-light">{c.firstName} {c.lastName}</td>
                  <td className="text-muted small">{c.email}</td>
                  <td className="text-light">{c.city}</td>
                  <td>
                    {c.drivingLicense ? (
                      <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-2">Uploaded</span>
                    ) : (
                      <span className="badge bg-warning-subtle text-warning border border-warning-subtle rounded-pill px-2">Missing</span>
                    )}
                  </td>
                  <td className="text-muted small">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary rounded-2" onClick={() => setSelectedCustomer(c)}>
                      <i className="bi bi-eye me-1"></i>View
                    </button>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr><td colSpan={7} className="text-center text-muted py-4">No registered customers yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminCustomersPage;
