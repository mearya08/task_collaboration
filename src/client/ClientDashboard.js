import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ClientDashboard() {
  const [projects, setProjects] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/client/projects", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setProjects(res.data.projects);
      } catch (err) {
        console.log(err);
        setMsg("Failed to fetch projects");
      }
    };
    fetchProjects();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/api/logout");
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      window.location.href = "/";
    } catch (err) {
      console.log(err);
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
        <h2 style={{ margin: 0 }}>Client's Panel</h2>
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

      {/* Main content */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h2>Assigned Projects</h2>
        {msg && <p style={{ color: "red" }}>{msg}</p>}
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Sl No</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Project Title</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Progress Notes</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((proj, index) => (
              <tr key={proj.id}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{index + 1}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{proj.title}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{proj.status}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {proj.updates.length > 0 ? (
                    <ul style={{ paddingLeft: "15px" }}>
                      {proj.updates.map((update) => (
                        <li key={update.id}>{update.note}</li>
                      ))}
                    </ul>
                  ) : (
                    "-"
                  )}
                </td>              
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}