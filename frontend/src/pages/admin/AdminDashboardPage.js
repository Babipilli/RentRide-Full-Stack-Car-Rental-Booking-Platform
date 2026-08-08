import React, { useEffect, useState } from 'react';
import { getDashboardStatsApi } from '../../services/adminService';
import LoadingSpinner from '../../components/LoadingSpinner';

const StatCard = ({ title, value, icon, color }) => (
  <div className="col-6 col-md-4 col-lg-2">
    <div className="custom-card p-4 text-center h-100">
      <div
        className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
        style={{ width: 56, height: 56, background: `${color}22` }}
      >
        <i className={`bi ${icon} fs-3`} style={{ color }}></i>
      </div>
      <div className="fw-bold fs-2 text-light">{value}</div>
      <div className="text-muted small">{title}</div>
    </div>
  </div>
);

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getDashboardStatsApi();
        if (res.success) setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner message="Loading dashboard metrics..." />;
  if (!stats) return <div className="container py-5 text-center text-muted">Failed to load statistics.</div>;

  return (
    <div className="container py-5">
      <div className="mb-5">
        <h2 className="fw-bold text-light mb-1">Admin Control Dashboard</h2>
        <p className="text-muted">System-wide overview of fleet and rental operations</p>
      </div>

      {/* Stats Grid */}
      <div className="row g-3 mb-5">
        <StatCard title="Companies" value={stats.totalCompanies} icon="bi-building" color="#3b82f6" />
        <StatCard title="Variants" value={stats.totalVariants} icon="bi-grid-3x3-gap" color="#8b5cf6" />
        <StatCard title="Vehicles" value={stats.totalVehicles} icon="bi-truck" color="#06b6d4" />
        <StatCard title="Customers" value={stats.totalCustomers} icon="bi-people" color="#10b981" />
        <StatCard title="Total Bookings" value={stats.totalBookings} icon="bi-journal-bookmark" color="#f59e0b" />
        <StatCard title="Revenue" value={`₹${stats.totalRevenue}`} icon="bi-currency-rupee" color="#ef4444" />
      </div>

      {/* Booking Breakdown */}
      <h4 className="fw-bold text-light mb-3">Booking Status Breakdown</h4>
      <div className="row g-3">
        <div className="col-6 col-md-3">
          <div className="custom-card p-4">
            <div className="text-warning fw-bold fs-1">{stats.pendingBookings}</div>
            <div className="text-muted">Pending Approval</div>
            <div className="mt-2" style={{ height: '4px', borderRadius: 4, background: '#f59e0b22' }}>
              <div style={{ width: `${stats.totalBookings ? (stats.pendingBookings / stats.totalBookings * 100) : 0}%`, height: '100%', background: '#f59e0b', borderRadius: 4 }}></div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="custom-card p-4">
            <div className="text-primary fw-bold fs-1">{stats.approvedBookings}</div>
            <div className="text-muted">Approved</div>
            <div className="mt-2" style={{ height: '4px', borderRadius: 4, background: '#3b82f622' }}>
              <div style={{ width: `${stats.totalBookings ? (stats.approvedBookings / stats.totalBookings * 100) : 0}%`, height: '100%', background: '#3b82f6', borderRadius: 4 }}></div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="custom-card p-4">
            <div className="text-success fw-bold fs-1">{stats.paidBookings}</div>
            <div className="text-muted">Paid & Confirmed</div>
            <div className="mt-2" style={{ height: '4px', borderRadius: 4, background: '#10b98122' }}>
              <div style={{ width: `${stats.totalBookings ? (stats.paidBookings / stats.totalBookings * 100) : 0}%`, height: '100%', background: '#10b981', borderRadius: 4 }}></div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="custom-card p-4">
            <div className="text-danger fw-bold fs-1">{stats.rejectedBookings}</div>
            <div className="text-muted">Rejected</div>
            <div className="mt-2" style={{ height: '4px', borderRadius: 4, background: '#ef444422' }}>
              <div style={{ width: `${stats.totalBookings ? (stats.rejectedBookings / stats.totalBookings * 100) : 0}%`, height: '100%', background: '#ef4444', borderRadius: 4 }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
