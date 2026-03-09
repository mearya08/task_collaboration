import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ViewProjects from "../developer/ViewProjects";
import AddProgressNote from "../developer/AddProgressNote";
import UploadAttachment from "../developer/UploadAttachment";

export default function DeveloperDashboard() {
  const [activeTab, setActiveTab] = useState("viewProjects");
  const navigate = useNavigate();

  // Logout function
const handleLogout = async () => {
  try {
    await axios.post(
      "http://127.0.0.1:8000/api/logout",
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );
    // Clear token & user
    localStorage.removeItem("token");
    navigate("/"); // redirect to login
  } catch (err) {
    console.log(err.response?.data?.message || err.message);
    alert("Logout failed");
  }
};


  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Navbar */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#0c1a33",
        color: "white",
      }}>
        <h2 style={{ margin: 0 }}>Developer Panel</h2>
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            border: "none",
            borderRadius: "6px",
            background: "#f7b500",
            color: "#0c1a33",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Logout
        </button>
      </div>

      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        <div style={{
          width: "220px",
          background: "#162447",
          color: "white",
          padding: "20px",
          minHeight: "100%",
        }}>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li
              onClick={() => setActiveTab("viewProjects")}
              style={{ margin: "10px 0", cursor: "pointer" }}
            >
              View Projects
            </li>
            <li
              onClick={() => setActiveTab("addProgress")}
              style={{ margin: "10px 0", cursor: "pointer" }}
            >
              Add Progress Note
            </li>
            <li
              onClick={() => setActiveTab("uploadAttachment")}
              style={{ margin: "10px 0", cursor: "pointer" }}
            >
              Upload Attachment
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: "20px" }}>
          {activeTab === "viewProjects" && <ViewProjects />}
          {activeTab === "addProgress" && <AddProgressNote />}
          {activeTab === "uploadAttachment" && <UploadAttachment />}
        </div>
      </div>
    </div>
  );
}