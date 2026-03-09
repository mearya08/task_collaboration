import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import AddDeveloper from "../admin/AddDeveloper";
import AddClient from "../admin/AddClient";
import AddProject from "./AddProject";
import ViewProject from "./ViewProject";

export default function AdminDashboard({ admin, setAdmin }) {
  const [activePage, setActivePage] = useState("dashboard");
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      await axios.post("http://127.0.0.1:8000/api/logout", {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // remove user + token
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      delete axios.defaults.headers.common["Authorization"];
      setAdmin(null);

      navigate("/"); // redirect to login
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    }
  };

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "createDeveloper", label: "Create Developer" },
    { id: "createClient", label: "Create Client" },
    { id: "createProject", label: "Create Project" },
    { id: "viewProgress", label: "View Project Progress" },
  ];

  const renderContent = () => {
    switch (activePage) {
      case "dashboard":
        return <h2>Welcome, {admin?.name || "Admin"}!</h2>;
      case "createDeveloper":
        return <AddDeveloper />;
      case "createClient":
        return <AddClient />;
      case "createProject":
        return <AddProject />;
      case "viewProgress":
        return <ViewProject/>;
      default:
        return <h2>Welcome, {admin?.name || "Admin"}!</h2>;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width: "220px", background: "#0c1a33", color: "white", padding: "20px", display: "flex", flexDirection: "column" }}>
        <h3 style={{ marginBottom: "20px" }}>Menu</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {sidebarItems.map(item => (
            <li
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                padding: "10px",
                cursor: "pointer",
                background: activePage === item.id ? "#f7b500" : "transparent",
                color: activePage === item.id ? "black" : "white",
                marginBottom: "5px",
                borderRadius: "4px"
              }}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Navbar */}
        <div style={{
          height: "60px",
          background: "#0c1a33",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px"
        }}>
          <h2>Admin Portal</h2>
          <button
            onClick={handleLogout}
            style={{
              background: "#f7b500",
              border: "none",
              padding: "8px 16px",
              cursor: "pointer",
              borderRadius: "4px",
            }}
          >
            Logout
          </button>
        </div>

        {/* Content area */}
        <div style={{ padding: "20px", background: "#f4f4f4", flex: 1, overflowY: "auto" }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}