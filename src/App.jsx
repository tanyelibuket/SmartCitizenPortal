import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import CitizenNewRequest from "./pages/CitizenNewRequest.jsx";
import CitizenMyRequests from "./pages/CitizenMyRequests.jsx";
import StaffDashboard from "./pages/StaffDashboard.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route
        path="/citizen/*"
        element={
          <Layout>
            <Routes>
              <Route path="requests" element={<CitizenMyRequests />} />
              <Route path="new" element={<CitizenNewRequest />} />
              <Route path="*" element={<Navigate to="requests" replace />} />
            </Routes>
          </Layout>
        }
      />
      <Route
        path="/staff/*"
        element={
          <Layout>
            <Routes>
              <Route path="dashboard" element={<StaffDashboard />} />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Routes>
          </Layout>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
