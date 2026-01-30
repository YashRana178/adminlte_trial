import React from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import Users from './Users';
import Settings from './Settings';

function Dashboard() {
  return (
    <div className="wrapper">
      {/* Navbar */}
      <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <button className="btn btn-danger" onClick={() => {
              localStorage.removeItem('token');
              window.location.href = '/login';
            }}>Logout</button>
          </li>
        </ul>
      </nav>

      {/* Sidebar */}
      <aside className="main-sidebar sidebar-dark-primary elevation-4">
        <Link to="/dashboard" className="brand-link">
          <span className="brand-text font-weight-light">AdminLTE</span>
        </Link>
        <div className="sidebar">
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column" role="menu">
              <li className="nav-item">
                <Link to="/dashboard" className="nav-link">
                  <i className="nav-icon fas fa-tachometer-alt"></i>
                  <p>Dashboard</p>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/dashboard/users" className="nav-link">
                  <i className="nav-icon fas fa-users"></i>
                  <p>Users</p>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/dashboard/settings" className="nav-link">
                  <i className="nav-icon fas fa-cogs"></i>
                  <p>Settings</p>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Content */}
      <div className="content-wrapper">
        <Routes>
          <Route path="/dashboard" element={
            <div className="content">
              <div className="container-fluid p-3">
                <h1>Welcome to AdminLTE Dashboard</h1>
              </div>
            </div>
          } />
          <Route path="/dashboard/users" element={<Users />} />
          <Route path="/dashboard/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}

export default Dashboard;
