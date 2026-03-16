import React, { useState } from 'react';
import { dashboardData } from '../data/mockData';
import { Link } from 'react-router-dom';
import '../admin.css';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <span className="logo-icon">🌿</span> PlantCare Admin
        </div>
        <nav className="admin-nav">
          <button
            className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Quản lý Users
          </button>
          <button
            className={`admin-nav-item ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            💳 Giao dịch
          </button>
        </nav>
        <div className="admin-sidebar-footer">
          <Link to="/" className="back-link">← Về trang chủ</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <h2>Dashboard Tổng Quan</h2>
          <div className="admin-profile">Admin</div>
        </header>

        {/* Metrics Cards */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-title">Tổng lượt tải</div>
            <div className="metric-value">{dashboardData.totalDownloads.toLocaleString()}</div>
          </div>
          <div className="metric-card">
            <div className="metric-title">Doanh thu</div>
            <div className="metric-value text-green">{dashboardData.revenue.toLocaleString()} đ</div>
          </div>
          <div className="metric-card">
            <div className="metric-title">Tổng Users</div>
            <div className="metric-value">{dashboardData.users.length}</div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="admin-content">
          {activeTab === 'users' && (
            <div className="admin-card">
              <h3>Danh sách Người dùng</h3>
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Tên</th>
                      <th>Email</th>
                      <th>Gói</th>
                      <th>Ngày tham gia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardData.users.map(user => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td><span className={`badge badge-${user.plan.toLowerCase()}`}>{user.plan}</span></td>
                        <td>{user.joinDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="admin-card">
              <h3>Lịch sử Giao dịch</h3>
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Mã GD</th>
                      <th>Người dùng</th>
                      <th>Gói mua</th>
                      <th>Số tiền (VND)</th>
                      <th>Ngày</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardData.transactions.map(txn => (
                      <tr key={txn.id}>
                        <td>{txn.id}</td>
                        <td>{txn.userName}</td>
                        <td><span className={`badge badge-${txn.plan.toLowerCase()}`}>{txn.plan}</span></td>
                        <td className="text-green">{txn.amount.toLocaleString()} đ</td>
                        <td>{txn.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
