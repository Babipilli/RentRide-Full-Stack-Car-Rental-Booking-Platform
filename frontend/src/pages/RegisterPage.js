import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerCustomerApi } from '../services/authService';
import Swal from 'sweetalert2';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    contactNumber: '',
    address: '',
    city: '',
    pincode: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await registerCustomerApi(formData);
      if (res.success) {
        Swal.fire({
          icon: 'success',
          title: 'Account Registered Successfully!',
          text: 'Please log in with your email and password.',
          confirmButtonColor: '#3b82f6',
        }).then(() => {
          navigate('/login');
        });
      }
    } catch (err) {
      Swal.fire('Registration Failed', err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-7">
          <div className="custom-card p-4 p-md-5">
            <div className="text-center mb-4">
              <i className="bi bi-person-plus-fill display-4 text-primary mb-2 d-block"></i>
              <h3 className="fw-bold text-light">Create Customer Account</h3>
              <p className="text-muted small">Register to start renting premium vehicles</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="row g-3 mb-3">
                <div className="col-6">
                  <label className="form-label-custom">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    className="form-control form-control-custom"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label-custom">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    className="form-control form-control-custom"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-6">
                  <label className="form-label-custom">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control form-control-custom"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label-custom">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control form-control-custom"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Contact Number</label>
                <input
                  type="text"
                  name="contactNumber"
                  className="form-control form-control-custom"
                  placeholder="10-digit phone number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label-custom">Street Address</label>
                <input
                  type="text"
                  name="address"
                  className="form-control form-control-custom"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="row g-3 mb-4">
                <div className="col-6">
                  <label className="form-label-custom">City</label>
                  <input
                    type="text"
                    name="city"
                    className="form-control form-control-custom"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-6">
                  <label className="form-label-custom">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    className="form-control form-control-custom"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary-custom w-100 py-3 rounded-3 font-semibold mb-3"
                disabled={submitting}
              >
                {submitting ? 'Registering...' : 'Register Account'}
              </button>
            </form>

            <div className="text-center text-muted small mt-2">
              Already have an account?{' '}
              <Link to="/login" className="text-primary fw-semibold text-decoration-none">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
