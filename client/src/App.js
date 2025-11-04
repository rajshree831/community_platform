import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import "./App.css";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import BookingsPage from "./pages/BookingsPage";
import ProviderDashboard from "./pages/ProviderDashboard";
import ProviderBookingsPage from "./pages/ProviderBookingsPage";
import ProviderMyServices from "./pages/ProviderMyServices";
import ProviderAddService from "./pages/ProviderAddService";
import BrowseServices from "./pages/browseServices"; // ✅ make sure the file name matches exactly (capitalization matters)


// ✅ Private Route Wrapper
const PrivateRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Provider Routes */}
            <Route
              path="/provider/dashboard"
              element={
                <PrivateRoute>
                  <ProviderDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/provider/bookings"
              element={
                <PrivateRoute>
                  <ProviderBookingsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/provider/my-services"
              element={
                <PrivateRoute>
                  <ProviderMyServices />
                </PrivateRoute>
              }
            />
            <Route
              path="/provider/add-service"
              element={
                <PrivateRoute>
                  <ProviderAddService />
                </PrivateRoute>
              }
            />

            {/* Customer Routes */}
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/bookings"
              element={
                <PrivateRoute>
                  <BookingsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/services"
              element={
                <PrivateRoute>
                  <BrowseServices />
                </PrivateRoute>
              }
            />

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
