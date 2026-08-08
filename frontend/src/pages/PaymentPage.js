import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCustomerBookingByIdApi } from '../services/bookingService';
import { processPaymentApi } from '../services/paymentService';
import LoadingSpinner from '../components/LoadingSpinner';
import Swal from 'sweetalert2';

const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    cardHolderName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const res = await getCustomerBookingByIdApi(bookingId);
      if (res.success) setBooking(res.data);
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    let val = e.target.value;
    if (e.target.name === 'cardNumber') val = val.replace(/\D/g, '').slice(0, 16);
    if (e.target.name === 'cvv') val = val.replace(/\D/g, '').slice(0, 4);
    if (e.target.name === 'expiry') {
      val = val.replace(/\D/g, '').slice(0, 4);
      if (val.length > 2) val = val.slice(0, 2) + '/' + val.slice(2);
    }
    setFormData({ ...formData, [e.target.name]: val });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await Swal.fire({
      title: 'Confirm Payment?',
      html: `<p class="text-secondary">You are about to pay <strong>₹${booking?.totalRent}</strong> for <strong>${booking?.variant?.variantName}</strong></p>`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#334155',
      confirmButtonText: 'Yes, Confirm Payment',
    });

    if (!result.isConfirmed) return;

    setSubmitting(true);
    try {
      const res = await processPaymentApi({ ...formData, bookingId: Number(bookingId) });
      if (res.success) {
        Swal.fire({
          icon: 'success',
          title: '🎉 Payment Successful!',
          html: `<p>Transaction ID: <strong>${res.data.transactionId}</strong></p><p>Your booking is now <strong>CONFIRMED</strong>.</p>`,
          confirmButtonColor: '#3b82f6',
        }).then(() => navigate(`/customer/booking-detail/${bookingId}`));
      }
    } catch (err) {
      Swal.fire('Payment Failed', err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading booking info..." />;
  if (!booking) return <div className="container py-5"><div className="alert alert-danger">Booking not found.</div></div>;

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-light mb-4"><i className="bi bi-credit-card-2-front me-2 text-primary"></i>Complete Payment</h2>

      <div className="row g-4">
        {/* Left: Order Summary */}
        <div className="col-12 col-lg-5">
          <div className="custom-card p-4">
            <h5 className="fw-bold text-light mb-4">Order Summary</h5>
            <div className="d-flex gap-3 mb-3">
              <img
                src={booking.variant?.image ? `http://localhost:8080${booking.variant.image}` : 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=300&q=80'}
                alt={booking.variant?.variantName}
                className="rounded-3"
                style={{ width: '80px', height: '60px', objectFit: 'cover' }}
              />
              <div>
                <div className="text-muted small">{booking.variant?.companyName}</div>
                <div className="fw-bold text-light">{booking.variant?.variantName}</div>
              </div>
            </div>
            <hr className="border-secondary" />
            <div className="mb-2 d-flex justify-content-between text-muted">
              <span>From Date:</span><span className="text-light">{booking.fromDate}</span>
            </div>
            <div className="mb-2 d-flex justify-content-between text-muted">
              <span>To Date:</span><span className="text-light">{booking.toDate}</span>
            </div>
            <div className="mb-2 d-flex justify-content-between text-muted">
              <span>Total Days:</span><span className="text-light">{booking.totalDays} Days</span>
            </div>
            {booking.vehicle && (
              <div className="mb-2 d-flex justify-content-between text-muted">
                <span>Assigned Vehicle:</span><span className="text-success">{booking.vehicle.registrationNumber}</span>
              </div>
            )}
            <hr className="border-secondary" />
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-bold text-light fs-5">Total Due:</span>
              <span className="fw-bold text-primary fs-3">₹{booking.totalRent}</span>
            </div>
          </div>
        </div>

        {/* Right: Payment Form */}
        <div className="col-12 col-lg-7">
          <div className="custom-card p-4">
            <h5 className="fw-bold text-light mb-4"><i className="bi bi-lock-fill text-success me-2"></i>Secure Payment Details</h5>
            <div className="alert alert-info rounded-3 small mb-4">
              <i className="bi bi-info-circle me-2"></i>This is a dummy payment gateway for demonstration. No real transaction will occur.
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label-custom">Card Holder Name</label>
                <input
                  type="text"
                  name="cardHolderName"
                  className="form-control form-control-custom"
                  placeholder="Full Name as on Card"
                  value={formData.cardHolderName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  className="form-control form-control-custom"
                  placeholder="1234 5678 9012 3456"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  maxLength={16}
                  required
                />
              </div>

              <div className="row g-3 mb-4">
                <div className="col-6">
                  <label className="form-label-custom">Expiry (MM/YY)</label>
                  <input
                    type="text"
                    name="expiry"
                    className="form-control form-control-custom"
                    placeholder="MM/YY"
                    value={formData.expiry}
                    onChange={handleChange}
                    maxLength={5}
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label-custom">CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    className="form-control form-control-custom"
                    placeholder="•••"
                    value={formData.cvv}
                    onChange={handleChange}
                    maxLength={4}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-success-custom w-100 py-3 fs-5 rounded-3"
                disabled={submitting}
              >
                {submitting ? (
                  <><span className="spinner-border spinner-border-sm me-2"></span>Processing...</>
                ) : (
                  <><i className="bi bi-check2-circle me-2"></i>Pay ₹{booking.totalRent} Now</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
