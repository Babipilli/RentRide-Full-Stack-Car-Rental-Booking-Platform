import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, isCustomer, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <i className="bi bi-car-front-fill fs-3 text-primary"></i>
          <span className="navbar-brand-title">DriveElite</span>
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item">
              <Link className="nav-link nav-link-custom" to="/">
                <i className="bi bi-house-door me-1"></i> Home
              </Link>
            </li>

            {isCustomer() && (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/customer/bookings">
                    <i className="bi bi-journal-bookmark me-1"></i> My Bookings
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/customer/profile">
                    <i className="bi bi-person-badge me-1"></i> Profile & License
                  </Link>
                </li>
              </>
            )}

            {isAdmin() && (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/admin/dashboard">
                    <i className="bi bi-speedometer2 me-1"></i> Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/admin/companies">
                    <i className="bi bi-building me-1"></i> Companies
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/admin/variants">
                    <i className="bi bi-grid-3x3-gap me-1"></i> Variants
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/admin/vehicles">
                    <i className="bi bi-truck me-1"></i> Vehicles
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/admin/bookings">
                    <i className="bi bi-card-checklist me-1"></i> All Bookings
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-link-custom" to="/admin/customers">
                    <i className="bi bi-people me-1"></i> Customers
                  </Link>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center gap-3">
            {isAuthenticated ? (
              <div className="d-flex align-items-center gap-3">
                <div className="text-end me-2 d-none d-sm-block">
                  <div className="fw-bold text-light small">{user?.name}</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    {isAdmin() ? 'Administrator' : 'Customer'}
                  </div>
                </div>
                <button className="btn btn-outline-danger btn-sm rounded-pill px-3" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right me-1"></i> Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light rounded-pill px-4">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary-custom rounded-pill px-4">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
