import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCustomerBookingByIdApi } from '../services/bookingService';
import LoadingSpinner from '../components/LoadingSpinner';

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'PENDING': return 'badge-pending';
    case 'APPROVED': return 'badge-approved';
    case 'PAID_AND_CONFIRMED': return 'badge-confirmed';
    case 'REJECTED': case 'DEACTIVATED': return 'badge-rejected';
    default: return 'badge-pending';
  }
};

const BookingDetailPage = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await getCustomerBookingByIdApi(bookingId);
        if (res.success) setBooking(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  if (loading) return <LoadingSpinner message="Loading booking receipt..." />;
  if (!booking) return <div className="container py-5"><div className="alert alert-danger">Booking not found.</div></div>;

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center mb-4 gap-3">
        <Link to="/customer/bookings" className="text-muted text-decoration-none small">
          <i className="bi bi-arrow-left me-1"></i> My Bookings
        </Link>
        <span className="text-muted">/</span>
        <span className="text-light small">Booking #{booking.id}</span>
      </div>

      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <h2 className="fw-bold text-light mb-0">Booking Receipt</h2>
        <span className={`badge-custom ${getStatusBadgeClass(booking.bookingStatus)} fs-6`}>
          {booking.bookingStatus.replace('_', ' ')}
        </span>
      </div>

      <div className="row g-4">
        {/* Variant Details */}
        <div className="col-12 col-lg-6">
          <div className="custom-card p-4 h-100">
            <h5 className="fw-bold text-light mb-3"><i className="bi bi-car-front me-2 text-primary"></i>Vehicle Details</h5>
            <div className="rounded-3 overflow-hidden mb-3" style={{ height: '180px' }}>
              <img
                src={booking.variant?.image ? `http://localhost:8080${booking.variant.image}` : 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80'}
                alt={booking.variant?.variantName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <table className="table table-custom mb-0">
              <tbody>
                <tr><td className="text-muted">Company</td><td className="text-light fw-semibold">{booking.variant?.companyName}</td></tr>
                <tr><td className="text-muted">Model</td><td className="text-light fw-semibold">{booking.variant?.variantName}</td></tr>
                <tr><td className="text-muted">Fuel Type</td><td className="text-light">{booking.variant?.fuelType}</td></tr>
                <tr><td className="text-muted">Seating</td><td className="text-light">{booking.variant?.seatingCapacity} Seats</td></tr>
                {booking.vehicle && (
                  <tr><td className="text-muted">Assigned Vehicle</td><td className="text-success fw-bold">{booking.vehicle.registrationNumber}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Booking + Customer + Payment */}
        <div className="col-12 col-lg-6">
          {/* Booking Info */}
          <div className="custom-card p-4 mb-4">
            <h5 className="fw-bold text-light mb-3"><i className="bi bi-journal-bookmark me-2 text-primary"></i>Booking Information</h5>
            <table className="table table-custom mb-0">
              <tbody>
                <tr><td className="text-muted">Booking ID</td><td className="text-light fw-bold">#{booking.id}</td></tr>
                <tr><td className="text-muted">From Date</td><td className="text-light">{booking.fromDate}</td></tr>
                <tr><td className="text-muted">To Date</td><td className="text-light">{booking.toDate}</td></tr>
                <tr><td className="text-muted">Total Days</td><td className="text-light">{booking.totalDays} Days</td></tr>
                <tr><td className="text-muted">Total Rent</td><td className="text-primary fw-bold fs-5">₹{booking.totalRent}</td></tr>
                <tr><td className="text-muted">Booking Status</td><td><span className={`badge-custom ${getStatusBadgeClass(booking.bookingStatus)}`}>{booking.bookingStatus}</span></td></tr>
                <tr><td className="text-muted">Payment Status</td><td><span className={`badge-custom ${booking.paymentStatus === 'PAID' ? 'badge-confirmed' : 'badge-pending'}`}>{booking.paymentStatus}</span></td></tr>
              </tbody>
            </table>
          </div>

          {/* Customer Info */}
          <div className="custom-card p-4 mb-4">
            <h5 className="fw-bold text-light mb-3"><i className="bi bi-person-badge me-2 text-primary"></i>Customer Details</h5>
            <table className="table table-custom mb-0">
              <tbody>
                <tr><td className="text-muted">Name</td><td className="text-light">{booking.customer?.firstName} {booking.customer?.lastName}</td></tr>
                <tr><td className="text-muted">Email</td><td className="text-light">{booking.customer?.email}</td></tr>
                <tr><td className="text-muted">Contact</td><td className="text-light">{booking.customer?.contactNumber}</td></tr>
                {booking.customer?.drivingLicense && (
                  <>
                    <tr><td className="text-muted">License No.</td><td className="text-light">{booking.customer.drivingLicense.licenseNumber}</td></tr>
                    <tr><td className="text-muted">License Expiry</td><td className="text-light">{booking.customer.drivingLicense.expiryDate}</td></tr>
                  </>
                )}
              </tbody>
            </table>
          </div>

          {/* Payment Receipt */}
          {booking.payment && (
            <div className="custom-card p-4 border border-success-subtle">
              <h5 className="fw-bold text-success mb-3"><i className="bi bi-receipt me-2"></i>Payment Receipt</h5>
              <table className="table table-custom mb-0">
                <tbody>
                  <tr><td className="text-muted">Transaction ID</td><td className="text-success fw-bold">{booking.payment.transactionId}</td></tr>
                  <tr><td className="text-muted">Card Holder</td><td className="text-light">{booking.payment.cardHolderName}</td></tr>
                  <tr><td className="text-muted">Card Number</td><td className="text-light">{booking.payment.maskedCardNumber}</td></tr>
                  <tr><td className="text-muted">Amount Paid</td><td className="text-primary fw-bold fs-5">₹{booking.payment.amount}</td></tr>
                  <tr><td className="text-muted">Transaction Time</td><td className="text-light">{new Date(booking.payment.transactionTime).toLocaleString()}</td></tr>
                  <tr><td className="text-muted">Status</td><td><span className="badge-custom badge-confirmed">PAID</span></td></tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingDetailPage;
