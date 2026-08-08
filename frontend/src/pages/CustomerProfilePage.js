import React, { useEffect, useState } from 'react';
import { getProfileApi, updateProfileApi, uploadLicenseApi } from '../services/customerService';
import LoadingSpinner from '../components/LoadingSpinner';
import Swal from 'sweetalert2';

const CustomerProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [uploadingLicense, setUploadingLicense] = useState(false);

  // Profile Edit State
  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: '',
    contactNumber: '',
    address: '',
    city: '',
    pincode: '',
  });

  // Driving License State
  const [licenseNumber, setLicenseNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [licenseImage, setLicenseImage] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfileApi();
      if (res.success && res.data) {
        setProfile(res.data);
        setEditForm({
          firstName: res.data.firstName,
          lastName: res.data.lastName,
          contactNumber: res.data.contactNumber,
          address: res.data.address,
          city: res.data.city,
          pincode: res.data.pincode,
        });

        if (res.data.drivingLicense) {
          setLicenseNumber(res.data.drivingLicense.licenseNumber);
          setExpiryDate(res.data.drivingLicense.expiryDate);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setUpdatingProfile(true);
    try {
      const res = await updateProfileApi(editForm);
      if (res.success) {
        setProfile(res.data);
        Swal.fire('Success', 'Profile updated successfully!', 'success');
      }
    } catch (err) {
      Swal.fire('Update Failed', err.message, 'error');
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handleLicenseSubmit = async (e) => {
    e.preventDefault();
    if (!licenseNumber || !expiryDate) {
      Swal.fire('Required', 'Please enter License Number and Expiry Date', 'warning');
      return;
    }

    setUploadingLicense(true);
    try {
      const formData = new FormData();
      formData.append('licenseNumber', licenseNumber);
      formData.append('expiryDate', expiryDate);
      if (licenseImage) {
        formData.append('licenseImage', licenseImage);
      }

      const res = await uploadLicenseApi(formData);
      if (res.success) {
        Swal.fire('Success', 'Driving License uploaded successfully!', 'success');
        fetchProfile();
      }
    } catch (err) {
      Swal.fire('Upload Failed', err.message, 'error');
    } finally {
      setUploadingLicense(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading customer profile..." />;

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-light mb-4">Customer Account & Driving License</h2>

      <div className="row g-4">
        {/* Left Column: Personal Profile */}
        <div className="col-12 col-lg-6">
          <div className="custom-card p-4">
            <h4 className="fw-bold text-light mb-4"><i className="bi bi-person-gear text-primary me-2"></i> Profile Details</h4>

            <form onSubmit={handleProfileSubmit}>
              <div className="row g-3 mb-3">
                <div className="col-6">
                  <label className="form-label-custom">First Name</label>
                  <input
                    type="text"
                    className="form-control form-control-custom"
                    value={editForm.firstName}
                    onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label-custom">Last Name</label>
                  <input
                    type="text"
                    className="form-control form-control-custom"
                    value={editForm.lastName}
                    onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Email (Read Only)</label>
                <input type="email" className="form-control form-control-custom opacity-75" value={profile.email} disabled />
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Contact Number</label>
                <input
                  type="text"
                  className="form-control form-control-custom"
                  value={editForm.contactNumber}
                  onChange={(e) => setEditForm({ ...editForm, contactNumber: e.target.value })}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Street Address</label>
                <input
                  type="text"
                  className="form-control form-control-custom"
                  value={editForm.address}
                  onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                  required
                />
              </div>

              <div className="row g-3 mb-4">
                <div className="col-6">
                  <label className="form-label-custom">City</label>
                  <input
                    type="text"
                    className="form-control form-control-custom"
                    value={editForm.city}
                    onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label-custom">Pincode</label>
                  <input
                    type="text"
                    className="form-control form-control-custom"
                    value={editForm.pincode}
                    onChange={(e) => setEditForm({ ...editForm, pincode: e.target.value })}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary-custom w-100 py-2" disabled={updatingProfile}>
                {updatingProfile ? 'Saving...' : 'Update Profile'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Driving License */}
        <div className="col-12 col-lg-6">
          <div className="custom-card p-4">
            <h4 className="fw-bold text-light mb-4"><i className="bi bi-card-heading text-primary me-2"></i> Driving License Verification</h4>

            {profile.drivingLicense ? (
              <div className="p-3 bg-dark rounded-3 border border-success-subtle mb-4">
                <div className="d-flex align-items-center gap-2 text-success fw-bold mb-2">
                  <i className="bi bi-patch-check-fill fs-5"></i> Driving License Uploaded
                </div>
                <div className="text-light">
                  <strong>License Number:</strong> {profile.drivingLicense.licenseNumber}
                </div>
                <div className="text-light">
                  <strong>Expiry Date:</strong> {profile.drivingLicense.expiryDate}
                </div>
                {profile.drivingLicense.licenseImage && (
                  <div className="mt-3">
                    <div className="text-muted small mb-1">Uploaded Image Document:</div>
                    <img
                      src={`http://localhost:8080${profile.drivingLicense.licenseImage}`}
                      alt="Driving License"
                      className="img-fluid rounded-3 border border-secondary"
                      style={{ maxHeight: '180px' }}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="alert alert-warning rounded-3 mb-4">
                <i className="bi bi-exclamation-triangle-fill me-2"></i> You must upload your Driving License details before creating any car booking.
              </div>
            )}

            <form onSubmit={handleLicenseSubmit}>
              <div className="mb-3">
                <label className="form-label-custom">License Number</label>
                <input
                  type="text"
                  className="form-control form-control-custom"
                  placeholder="e.g. MH1220200012345"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Expiry Date</label>
                <input
                  type="date"
                  className="form-control form-control-custom"
                  value={expiryDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label-custom">License Image Document (Optional / Update)</label>
                <input
                  type="file"
                  className="form-control form-control-custom"
                  accept="image/*"
                  onChange={(e) => setLicenseImage(e.target.files[0])}
                />
              </div>

              <button type="submit" className="btn btn-success-custom w-100 py-2" disabled={uploadingLicense}>
                {uploadingLicense ? 'Uploading...' : 'Save / Update Driving License'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfilePage;
