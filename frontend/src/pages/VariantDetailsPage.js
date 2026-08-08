import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPublicVariantByIdApi } from '../services/publicService';
import { createBookingApi } from '../services/bookingService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Swal from 'sweetalert2';

const VariantDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isCustomer } = useAuth();

  const [variant, setVariant] = useState(null);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [totalDays, setTotalDays] = useState(0);
  const [totalRent, setTotalRent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVariantDetails();
  }, [id]);

  useEffect(() => {
    if (fromDate && toDate && variant) {
      const start = new Date(fromDate);
      const end = new Date(toDate);
      if (end >= start) {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        setTotalDays(diffDays);
        setTotalRent(diffDays * variant.rentPerDay);
      } else {
        setTotalDays(0);
        setTotalRent(0);
      }
    }
  }, [fromDate, toDate, variant]);

  const fetchVariantDetails = async () => {
    try {
      const res = await getPublicVariantByIdApi(id);
      if (res.success) {
        setVariant(res.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!fromDate || !toDate) {
      Swal.fire('Required', 'Please select both From Date and To Date', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const res = await createBookingApi({
        variantId: variant.id,
        fromDate,
        toDate,
      });

      if (res.success) {
        Swal.fire({
          icon: 'success',
          title: 'Booking Request Submitted!',
          text: 'Your rental booking request is now PENDING admin approval.',
          confirmButtonColor: '#3b82f6',
        }).then(() => {
          navigate('/customer/bookings');
        });
      }
    } catch (err) {
      Swal.fire('Booking Failed', err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading variant details..." />;
  if (error) return <div className="container py-5"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container py-5">
      <div className="mb-4">
        <Link to="/" className="text-muted text-decoration-none small">
          <i className="bi bi-arrow-left me-1"></i> Back to Fleet
        </Link>
      </div>

      <div className="row g-4">
        {/* Left Column: Image & Specifications */}
        <div className="col-12 col-lg-7">
          <div className="custom-card p-4">
            <div className="rounded-4 overflow-hidden mb-4" style={{ height: '350px', background: '#0f172a' }}>
              <img
                src={
                  variant.image
                    ? `http://localhost:8080${variant.image}`
                    : 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'
                }
                alt={variant.variantName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-1 text-uppercase fw-bold mb-2">
              {variant.companyName}
            </span>
            <h2 className="fw-bold text-light mb-3">{variant.variantName}</h2>
            <p className="text-muted lead mb-4">{variant.description || 'No description provided.'}</p>

            <h5 className="fw-bold text-light mb-3">Vehicle Specifications</h5>
            <div className="row g-3">
              <div className="col-6 col-sm-4">
                <div className="p-3 rounded-3 bg-dark border border-secondary">
                  <div className="text-muted small">Fuel Type</div>
                  <div className="fw-bold text-light">{variant.fuelType}</div>
                </div>
              </div>
              <div className="col-6 col-sm-4">
                <div className="p-3 rounded-3 bg-dark border border-secondary">
                  <div className="text-muted small">Air Conditioning</div>
                  <div className="fw-bold text-light">{variant.ac === 'YES' ? 'Yes (AC)' : 'No (Non-AC)'}</div>
                </div>
              </div>
              <div className="col-6 col-sm-4">
                <div className="p-3 rounded-3 bg-dark border border-secondary">
                  <div className="text-muted small">Seating Capacity</div>
                  <div className="fw-bold text-light">{variant.seatingCapacity} Passengers</div>
                </div>
              </div>
              <div className="col-6 col-sm-4">
                <div className="p-3 rounded-3 bg-dark border border-secondary">
                  <div className="text-muted small">Model Number</div>
                  <div className="fw-bold text-light">{variant.modelNumber}</div>
                </div>
              </div>
              <div className="col-6 col-sm-4">
                <div className="p-3 rounded-3 bg-dark border border-secondary">
                  <div className="text-muted small">Model Year</div>
                  <div className="fw-bold text-light">{variant.modelYear}</div>
                </div>
              </div>
              <div className="col-6 col-sm-4">
                <div className="p-3 rounded-3 bg-dark border border-secondary">
                  <div className="text-muted small">Daily Rental Price</div>
                  <div className="fw-bold text-primary">₹{variant.rentPerDay} / day</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Rental Booking Card */}
        <div className="col-12 col-lg-5">
          <div className="custom-card p-4 position-sticky" style={{ top: '100px' }}>
            <h4 className="fw-bold text-light mb-4">Reserve Your Rental</h4>

            {!isAuthenticated ? (
              <div className="text-center py-4 p-3 bg-dark rounded-4 border border-secondary mb-3">
                <i className="bi bi-lock-fill display-5 text-warning mb-3 d-block"></i>
                <h5 className="text-light fw-bold">Login Required</h5>
                <p className="text-muted small mb-4">Please login to book this car.</p>
                <Link to="/login" className="btn btn-primary-custom w-100 rounded-pill">
                  Login to Book
                </Link>
              </div>
            ) : !isCustomer() ? (
              <div className="alert alert-info rounded-3">
                <i className="bi bi-info-circle me-2"></i> Admin accounts cannot initiate customer bookings. Log in as Customer to book.
              </div>
            ) : (
              <form onSubmit={handleBooking}>
                <div className="mb-3">
                  <label className="form-label-custom">From Date</label>
                  <input
                    type="date"
                    className="form-control form-control-custom"
                    value={fromDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setFromDate(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label-custom">To Date</label>
                  <input
                    type="date"
                    className="form-control form-control-custom"
                    value={toDate}
                    min={fromDate || new Date().toISOString().split('T')[0]}
                    onChange={(e) => setToDate(e.target.value)}
                    required
                  />
                </div>

                {totalDays > 0 && (
                  <div className="p-3 rounded-3 bg-dark border border-primary-subtle mb-4">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Total Days:</span>
                      <span className="fw-bold text-light">{totalDays} Days</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Rate per Day:</span>
                      <span className="fw-bold text-light">₹{variant.rentPerDay}</span>
                    </div>
                    <hr className="border-secondary" />
                    <div className="d-flex justify-content-between">
                      <span className="fw-bold text-light fs-5">Total Rent:</span>
                      <span className="fw-bold text-primary fs-4">₹{totalRent}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-success-custom w-100 py-3 rounded-3 fs-5 d-flex align-items-center justify-content-center gap-2"
                  disabled={submitting || totalDays <= 0}
                >

                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status"></span> Submitting...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle-fill"></i> Confirm & Submit Booking Request
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VariantDetailsPage;
