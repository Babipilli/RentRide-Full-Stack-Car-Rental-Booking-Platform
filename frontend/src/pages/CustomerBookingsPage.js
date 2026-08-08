import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCustomerBookingsApi, cancelBookingApi } from '../services/bookingService';
import LoadingSpinner from '../components/LoadingSpinner';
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

const CustomerBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await getCustomerBookingsApi();
      if (res.success) setBookings(res.data);
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    const result = await Swal.fire({
      title: 'Cancel Booking?',
      text: 'Are you sure you want to cancel this booking? This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#334155',
      confirmButtonText: 'Yes, Cancel Booking',
    });

    if (result.isConfirmed) {
      try {
        const res = await cancelBookingApi(bookingId);
        if (res.success) {
          Swal.fire('Cancelled', 'Your booking has been cancelled.', 'success');
          fetchBookings();
        }
      } catch (err) {
        Swal.fire('Error', err.message, 'error');
      }
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="fw-bold text-light mb-1">My Bookings</h2>
          <p className="text-muted small mb-0">Manage your car rental reservations</p>
        </div>
        <Link to="/" className="btn btn-primary-custom">
          <i className="bi bi-plus-circle me-2"></i>Book Another Car
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner message="Loading your bookings..." />
      ) : bookings.length === 0 ? (
        <div className="custom-card p-5 text-center">
          <i className="bi bi-journal-x display-1 text-muted d-block mb-3"></i>
          <h4 className="text-light">No Bookings Yet</h4>
          <p className="text-muted mb-4">You haven't placed any rental bookings.</p>
          <Link to="/" className="btn btn-primary-custom">Browse Fleet</Link>
        </div>
      ) : (
        <div className="row g-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="col-12">
              <div className="custom-card p-4">
                <div className="row align-items-center g-3">
                  <div className="col-12 col-md-2 text-center">
                    <img
                      src={
                        booking.variant?.image
                          ? `http://localhost:8080${booking.variant.image}`
                          : 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=400&q=80'
                      }
                      alt={booking.variant?.variantName}
                      className="rounded-3"
                      style={{ width: '100%', maxWidth: '100px', height: '75px', objectFit: 'cover' }}
                    />
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="text-muted small mb-1">{booking.variant?.companyName}</div>
                    <h5 className="fw-bold text-light mb-1">{booking.variant?.variantName}</h5>
                    <div className="text-muted small">Booking #{booking.id}</div>
                    {booking.vehicle && (
                      <div className="text-success small mt-1">
                        <i className="bi bi-car-front me-1"></i> {booking.vehicle.registrationNumber}
                      </div>
                    )}
                  </div>
                  <div className="col-12 col-md-3">
                    <div className="text-muted small">Rental Period</div>
                    <div className="fw-semibold text-light">{booking.fromDate} → {booking.toDate}</div>
                    <div className="text-muted small">{booking.totalDays} Days</div>
                    <div className="fw-bold text-primary mt-1">₹{booking.totalRent}</div>
                  </div>
                  <div className="col-12 col-md-3 d-flex flex-column gap-2 align-items-end">
                    <div>
                      <span className={`badge-custom ${getStatusBadgeClass(booking.bookingStatus)}`}>
                        {booking.bookingStatus}
                      </span>
                    </div>
                    <div>
                      <span className={`badge-custom ${booking.paymentStatus === 'PAID' ? 'badge-confirmed' : 'badge-pending'}`}>
                        Payment: {booking.paymentStatus}
                      </span>
                    </div>
                    <div className="d-flex gap-2 flex-wrap justify-content-end mt-2">
                      {booking.bookingStatus === 'APPROVED' && booking.paymentStatus === 'PENDING' && (
                        <button
                          className="btn btn-success-custom btn-sm"
                          onClick={() => navigate(`/customer/pay/${booking.id}`)}
                        >
                          <i className="bi bi-credit-card me-1"></i> Pay Now
                        </button>
                      )}
                      {booking.paymentStatus === 'PENDING' && booking.bookingStatus !== 'DEACTIVATED' && booking.bookingStatus !== 'REJECTED' && (
                        <button
                          className="btn btn-sm btn-outline-danger rounded-2"
                          onClick={() => handleCancel(booking.id)}
                        >
                          <i className="bi bi-x-circle me-1"></i> Cancel
                        </button>
                      )}
                      {booking.paymentStatus === 'PAID' && (
                        <button
                          className="btn btn-sm btn-outline-light rounded-2"
                          onClick={() => navigate(`/customer/booking-detail/${booking.id}`)}
                        >
                          <i className="bi bi-receipt me-1"></i> View Receipt
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerBookingsPage;
