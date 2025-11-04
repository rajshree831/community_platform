import React from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="dashboard">
      {/* ✅ Navbar */}
      <nav className="navbar">
        <div className="container">
          <h2>Community Platform</h2>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <button onClick={handleLogout} className="btn btn-link">
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* ✅ Main Dashboard Content */}
      <div className="container mt-5">
        <div className="card p-4 shadow-sm">
          <h2>Welcome, {currentUser?.name}!</h2>
          <p className="mb-4">
            You are logged in as a <strong>{currentUser?.type}</strong>.
          </p>

          {/* ✅ User Info */}
          <div className="user-info mb-4">
            <p>
              <strong>Email:</strong> {currentUser?.email}
            </p>
            {currentUser?.contact && (
              <p>
                <strong>Contact:</strong> {currentUser.contact}
              </p>
            )}
            {currentUser?.address && (
              <p>
                <strong>Address:</strong> {currentUser.address}
              </p>
            )}
          </div>

          {/* ✅ Quick Actions Section */}
          <div className="quick-actions">
            <h4>Quick Actions</h4>
            <div className="row mt-3">
              {currentUser?.type === "customer" ? (
                // ---------------- CUSTOMER OPTIONS ----------------
                <>
                  <div className="col-md-4 mb-3">
                    <Link
                      to="/services"
                      className="btn btn-outline-primary btn-block"
                    >
                      Browse Services
                    </Link>
                  </div>

                  <div className="col-md-4 mb-3">
                    <Link
                      to="/bookings"
                      className="btn btn-outline-primary btn-block"
                    >
                      My Bookings
                    </Link>
                  </div>

                  <div className="col-md-4 mb-3">
                    <Link
                      to="/reviews"
                      className="btn btn-outline-primary btn-block"
                    >
                      My Reviews
                    </Link>
                  </div>
                </>
              ) : (
                // ---------------- PROVIDER OPTIONS ----------------
                <>
                  <div className="col-md-4 mb-3">
                    <Link
                      to="/provider/my-services"
                      className="btn btn-outline-primary btn-block"
                    >
                      My Services
                    </Link>
                  </div>

                  <div className="col-md-4 mb-3">
                    <Link
                      to="/provider/add-service"
                      className="btn btn-outline-success btn-block"
                    >
                      Add New Service
                    </Link>
                  </div>

                  <div className="col-md-4 mb-3">
                    <Link
                      to="/provider/bookings"
                      className="btn btn-outline-primary btn-block"
                    >
                      Manage Bookings
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
