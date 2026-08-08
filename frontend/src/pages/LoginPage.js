import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginApi } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import Swal from 'sweetalert2';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      Swal.fire('Required', 'Please provide email and password', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const res = await loginApi({ email, password });
      if (res.success && res.data) {
        loginUser(res.data);
        Swal.fire({
          icon: 'success',
          title: 'Welcome Back!',
          text: `Logged in successfully as ${res.data.name}`,
          timer: 1500,
          showConfirmButton: false,
        });

        if (res.data.role === 'ROLE_ADMIN') {
          navigate('/admin/dashboard');
        } else {
          navigate('/customer/bookings');
        }
      }
    } catch (err) {
      Swal.fire('Authentication Error', err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-5">
          <div className="custom-card p-4 p-md-5">
            <div className="text-center mb-4">
              <i className="bi bi-shield-lock-fill display-4 text-primary mb-2 d-block"></i>
              <h3 className="fw-bold text-light">Sign In</h3>
              <p className="text-muted small">Enter your credentials to access your account</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label-custom">Email Address</label>
                <input
                  type="email"
                  className="form-control form-control-custom"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label-custom">Password</label>
                <input
                  type="password"
                  className="form-control form-control-custom"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary-custom w-100 py-3 rounded-3 font-semibold mb-3"
                disabled={submitting}
              >
                {submitting ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>

            <div className="text-center text-muted small mt-3">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary fw-semibold text-decoration-none">
                Register Customer
              </Link>
            </div>

            <div className="p-3 bg-dark rounded-3 border border-secondary text-muted small mt-4">
              <strong className="text-light">Demo Credentials:</strong><br />
              Admin: <code>admin@gmail.com</code> / <code>admin123</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
