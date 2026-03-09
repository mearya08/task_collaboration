import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./login/Login";
import AdminDashboard from "./admin/AdminDashboard";
import DeveloperDashboard from "./developer/DeveloperDashboard";
import ClientDashboard from "./client/ClientDashboard";

function App() {
  // state to track logged-in user
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  // redirect helper
  const RequireAuth = ({ children }) => {
    return user ? children : <Navigate to="/" />;
  };

  return (
    <Routes>
      <Route path="/" element={<Login setUser={setUser} />} />
      
      <Route
        path="/admin/dashboard"
        element={
          <RequireAuth>
            <AdminDashboard admin={user} setAdmin={setUser} />
          </RequireAuth>
        }
      />

      <Route
        path="/developer/dashboard"
        element={
          <RequireAuth>
            <DeveloperDashboard developer={user} setDeveloper={setUser} />
          </RequireAuth>
        }
      />

      <Route
        path="/client/dashboard"
        element={
          <RequireAuth>
            <ClientDashboard client={user} setClient={setUser} />
          </RequireAuth>
        }
      />
    </Routes>
  );
}

export default App;