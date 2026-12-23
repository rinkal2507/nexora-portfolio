
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

import ManagePortfolio from './admin/ManagePortfolio';
import ManageInquiries from './admin/ManageInquiries';
import ManageBusiness from './admin/ManageBusiness';

export default function AdminDashboard() {

  const [activePage, setActivePage] = useState('Dashboard');
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState({
    totalInquiries: 0,
    newInquiries: 0,
    contactedInquiries: 0,
    totalUsers: 0,
    totalPortfolios:0,
    totalBusinesses:0
  });

  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  // Fetch Dashboard Data
  useEffect(() => {

    const fetchDashboardData = async () => {
      try {

        const token = localStorage.getItem('adminToken');

        if (!token) {
          navigate('/admin/login');
          return;
        }

        const response = await fetch(
          'http://localhost:5000/api/admin/dashboard',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        console.log('Dashboard API Response:', data);

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('adminToken');
          navigate('/admin/login');
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || 'Failed to load dashboard');
        }

        setDashboardData(data.stats);
        setRecentInquiries(data.recentInquiries);

      } catch (error) {
        console.error('Dashboard Error:', error);
        setError(error.message);

      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

  }, [navigate]);


  // Fetch Registered Users
  const fetchUsers = async () => {

    try {

      setUsersLoading(true);

      const token = localStorage.getItem('adminToken');

      const response = await fetch(
        'http://localhost:5000/api/admin/users',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch users');
      }

      setUsers(data.users);

    } catch (error) {

      console.error('Users Error:', error);

    } finally {

      setUsersLoading(false);

    }
  };


  // Sidebar Menu
  const menuItems = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Portfolio', icon: '▣' },
    { name: 'Businesses', icon: '◫' },
    { name: 'Inquiries', icon: '✉' },
    { name: 'Users', icon: '♙' },
    { name: 'Settings', icon: '⚙' }
  ];


  // Dashboard Statistics
  const stats = [
  {
    title: 'Total Portfolios',
    value: dashboardData.totalPortfolios,
    icon: '▣',
    change: 'Total portfolio projects',
    color: 'blue'
  },
  {
    title: 'Total Businesses',
    value: dashboardData.totalBusinesses,
    icon: '◫',
    change: 'Total businesses',
    color: 'green'
  },
  {
    title: 'Total Inquiries',
    value: dashboardData.totalInquiries,
    icon: '✉',
    change: `${dashboardData.newInquiries} new inquiries`,
    color: 'orange'
  },
  {
    title: 'Registered Users',
    value: dashboardData.totalUsers,
    icon: '♙',
    change: 'Total registered users',
    color: 'purple'
  }
];


  // Logout
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };


  return (

    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <div className="dashboard-brand">

          <div className="dashboard-brand-icon">N</div>

          <div>
            <h2>NEXORA</h2>
            <span>ADMIN PANEL</span>
          </div>

        </div>


        <div className="sidebar-menu">

          <p className="sidebar-heading">MAIN MENU</p>

          {menuItems.map((item) => (

            <button
              key={item.name}
              className={`sidebar-link ${
                activePage === item.name ? 'active' : ''
              }`}
              onClick={() => {

                setActivePage(item.name);

                if (item.name === 'Users') {
                  fetchUsers();
                }

              }}
            >

              <span className="sidebar-icon">
                {item.icon}
              </span>

              {item.name}

            </button>

          ))}

        </div>


        <div className="sidebar-bottom">

          <div className="admin-profile">

            <div className="admin-avatar">A</div>

            <div>
              <h4>Administrator</h4>
              <p>Super Admin</p>
            </div>

          </div>


          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <span>↪</span> Logout
          </button>

        </div>

      </aside>


      {/* Main Content */}
      <main className="admin-main">


        {/* Top Navbar */}
        <header className="dashboard-topbar">

          <div>
            <h2>{activePage}</h2>
            <p>Welcome back! Here's what's happening with Nexora.</p>
          </div>

          <div className="dashboard-top-actions">

            <button
              className="notification-btn"
              aria-label="Notifications"
            >
              ♧
              <span></span>
            </button>

            <div className="top-admin-avatar">A</div>

          </div>

        </header>


        {/* Dashboard Content */}

        {activePage === 'Dashboard' ? (

          <div className="dashboard-content">


            {/* Welcome Section */}
            <div className="dashboard-welcome">

              <div>
                <span>OVERVIEW</span>
                <h1>Dashboard Overview</h1>
                <p>
                  Track your website activity and manage your content.
                </p>
              </div>

              <div className="welcome-icon">✦</div>

            </div>


            {/* Statistics */}
            <div className="dashboard-stats">

              {stats.map((stat) => (

                <div className="stat-card" key={stat.title}>

                  <div className={`stat-icon ${stat.color}`}>
                    {stat.icon}
                  </div>

                  <p>{stat.title}</p>

                  <h2>{stat.value}</h2>

                  <span>{stat.change}</span>

                </div>

              ))}

            </div>


            {/* Recent Inquiries */}
            <section className="dashboard-section">

              <div className="section-title">

                <div>
                  <h2>Recent Inquiries</h2>
                  <p>
                    Latest messages received from your website.
                  </p>
                </div>

                <button
                  onClick={() => setActivePage('Inquiries')}
                >
                  View All →
                </button>

              </div>


              <div className="inquiry-table-wrapper">

                <table className="inquiry-table">

                  <thead>
                    <tr>
                      <th>NAME</th>
                      <th>EMAIL</th>
                      <th>SUBJECT</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>


                  <tbody>

                    {loading ? (

                      <tr>
                        <td colSpan="4">
                          Loading inquiries...
                        </td>
                      </tr>

                    ) : error ? (

                      <tr>
                        <td colSpan="4">{error}</td>
                      </tr>

                    ) : recentInquiries.length === 0 ? (

                      <tr>
                        <td colSpan="4">
                          No inquiries received yet.
                        </td>
                      </tr>

                    ) : (

                      recentInquiries.map((inquiry) => (

                        <tr key={inquiry._id}>

                          <td>{inquiry.fullName}</td>

                          <td>{inquiry.email}</td>

                          <td>{inquiry.subject}</td>

                          <td>
                            <span
                              className={`inquiry-status ${
                                (inquiry.status || 'New').toLowerCase()
                              }`}
                            >
                              {inquiry.status || 'New'}
                            </span>
                          </td>

                        </tr>

                      ))

                    )}

                  </tbody>

                </table>

              </div>

            </section>


            {/* Quick Actions */}
            <section className="quick-actions-section">

              <h2>Quick Actions</h2>

              <p>Manage your website content quickly.</p>


              <div className="quick-actions">

                <button
                  onClick={() => setActivePage('Portfolio')}
                >

                  <span>＋</span>

                  <div>
                    <h4>Manage Portfolio</h4>
                    <p>Add or update projects</p>
                  </div>

                  <b>→</b>

                </button>


                <button
                  onClick={() => setActivePage('Businesses')}
                >

                  <span>＋</span>

                  <div>
                    <h4>Manage Businesses</h4>
                    <p>Update business details</p>
                  </div>

                  <b>→</b>

                </button>


                <button
                  onClick={() => setActivePage('Inquiries')}
                >

                  <span>✉</span>

                  <div>
                    <h4>View Inquiries</h4>
                    <p>Check customer messages</p>
                  </div>

                  <b>→</b>

                </button>

              </div>

            </section>

          </div>


        ) : activePage === 'Users' ? (


          /* Manage Users */
          <div className="dashboard-content">

            <section className="dashboard-section">

              <div className="section-title">

                <div>
                  <h2>Manage Users</h2>
                  <p>
                    View all registered users on your website.
                  </p>
                </div>

                <span>Total Users: {users.length}</span>

              </div>


              <div className="inquiry-table-wrapper">

                <table className="inquiry-table">

                  <thead>
                    <tr>
                      <th>SR. NO.</th>
                      <th>FULL NAME</th>
                      <th>EMAIL ADDRESS</th>
                      <th>REGISTERED DATE</th>
                    </tr>
                  </thead>


                  <tbody>

                    {usersLoading ? (

                      <tr>
                        <td colSpan="4">Loading users...</td>
                      </tr>

                    ) : users.length === 0 ? (

                      <tr>
                        <td colSpan="4">
                          No registered users found.
                        </td>
                      </tr>

                    ) : (

                      users.map((user, index) => (

                        <tr key={user._id}>

                          <td>{index + 1}</td>

                          <td>{user.fullName}</td>

                          <td>{user.email}</td>

                          <td>
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>

                        </tr>

                      ))

                    )}

                  </tbody>

                </table>

              </div>

            </section>

          </div>


        ) : activePage === 'Portfolio' ? (

          <ManagePortfolio />


          ) : activePage === 'Inquiries' ? (

  <ManageInquiries />

) : activePage === 'Businesses' ? (

  <ManageBusiness />

) : (

          /* Other Pages */
          <div className="dashboard-placeholder">

            <div className="placeholder-icon">✦</div>

            <h2>{activePage} Management</h2>

            <p>
              This section will be connected to your backend
              and database in the next steps.
            </p>

            <button
              onClick={() => setActivePage('Dashboard')}
            >
              ← Back to Dashboard
            </button>

          </div>

        )}


        {/* Footer */}
        <footer className="dashboard-footer">
          © 2026 Nexora Admin Panel. All rights reserved.
        </footer>


      </main>

    </div>

  );

}
