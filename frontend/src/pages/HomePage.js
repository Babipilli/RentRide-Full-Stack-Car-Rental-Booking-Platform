import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPublicCompaniesApi, getPublicVariantsApi } from '../services/publicService';
import LoadingSpinner from '../components/LoadingSpinner';

const HomePage = () => {
  const [variants, setVariants] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCompanies();
    fetchVariants('');
  }, []);

  const fetchCompanies = async () => {
    try {
      const res = await getPublicCompaniesApi();
      if (res.success) {
        setCompanies(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchVariants = async (companyName) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getPublicVariantsApi(companyName);
      if (res.success) {
        setVariants(res.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCompanyChange = (e) => {
    const val = e.target.value;
    setSelectedCompany(val);
    fetchVariants(val);
  };

  return (
    <div>
      {/* Hero Header */}
      <section className="hero-section">
        <div className="container">
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 mb-3 fw-bold">
            PREMIUM FLEET RENTALS
          </span>
          <h1 className="hero-title">Experience Ultimate Freedom On The Road</h1>
          <p className="hero-subtitle">
            Choose from our world-class luxury & commercial vehicles. Transparent pricing, instant approval, and 24/7 service.
          </p>
        </div>
      </section>

      {/* Filter & Catalog Container */}
      <div className="container py-5">
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between mb-4 gap-3">
          <div>
            <h3 className="fw-bold text-light mb-1">Available Fleet</h3>
            <p className="text-muted small mb-0">Select a variant to view specs and reserve dates</p>
          </div>

          <div className="d-flex align-items-center gap-2 style-select" style={{ minWidth: '280px' }}>
            <label className="form-label-custom mb-0 text-nowrap"><i className="bi bi-funnel me-1"></i> Filter Company:</label>
            <select className="form-select form-select-custom" value={selectedCompany} onChange={handleCompanyChange}>
              <option value="">All Companies</option>
              {companies.map((comp) => (
                <option key={comp.id} value={comp.companyName}>
                  {comp.companyName}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner message="Fetching fleet catalog..." />
        ) : error ? (
          <div className="alert alert-danger rounded-4">{error}</div>
        ) : variants.length === 0 ? (
          <div className="text-center py-5 custom-card p-5">
            <i className="bi bi-car-front display-1 text-muted"></i>
            <h4 className="mt-3 text-light">No Vehicles Found</h4>
            <p className="text-muted">No car variants available for the selected company filter.</p>
          </div>
        ) : (
          <div className="row g-4">
            {variants.map((variant) => (
              <div key={variant.id} className="col-12 col-md-6 col-lg-4">
                <div className="custom-card h-100 d-flex flex-column">
                  <div className="card-img-wrapper">
                    <img
                      src={
                        variant.image
                          ? `http://localhost:8080${variant.image}`
                          : 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'
                      }
                      alt={variant.variantName}
                    />
                    <div className="price-pill">
                      ₹{variant.rentPerDay} <span className="small fw-normal text-muted">/ day</span>
                    </div>
                  </div>

                  <div className="card-body p-4 d-flex flex-column flex-grow-1">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="badge bg-secondary-subtle text-light rounded-pill px-3 py-1 text-uppercase fw-semibold" style={{ fontSize: '0.7rem' }}>
                        {variant.companyName}
                      </span>
                      <span className="text-muted small">
                        <i className="bi bi-calendar-event me-1"></i>{variant.modelYear}
                      </span>
                    </div>

                    <h5 className="card-title fw-bold text-light mb-3">{variant.variantName}</h5>

                    <div className="row g-2 mb-4 text-muted small">
                      <div className="col-6">
                        <i className="bi bi-fuel-pump text-primary me-1"></i> Fuel: <strong className="text-light">{variant.fuelType}</strong>
                      </div>
                      <div className="col-6">
                        <i className="bi bi-snow text-primary me-1"></i> AC: <strong className="text-light">{variant.ac}</strong>
                      </div>
                      <div className="col-6">
                        <i className="bi bi-people text-primary me-1"></i> Seats: <strong className="text-light">{variant.seatingCapacity}</strong>
                      </div>
                      <div className="col-6">
                        <i className="bi bi-[#3b82f6] text-primary me-1"></i> Model: <strong className="text-light">{variant.modelNumber}</strong>
                      </div>
                    </div>

                    <div className="mt-auto">
                      <Link to={`/variant/${variant.id}`} className="btn btn-primary-custom w-100 text-center">
                        <i className="bi bi-calendar-check me-2"></i> View Specs & Book
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
