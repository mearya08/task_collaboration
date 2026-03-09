import React, { useState, useEffect } from "react";
import axios from "axios";

export default function AddProject() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [developerId, setDeveloperId] = useState("");
  const [clientId, setClientId] = useState("");
  const [status, setStatus] = useState("pending");
  const [msg, setMsg] = useState("");

  const [developers, setDevelopers] = useState([]);
  const [clients, setClients] = useState([]);

  const token = localStorage.getItem("token");

  // Fetch developers and clients for dropdown
  useEffect(() => {
    const fetchData = async () => {
      try {
        const devRes = await axios.get(
          "http://127.0.0.1:8000/api/admin/get-developers",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setDevelopers(devRes.data.developers);

        const clientRes = await axios.get(
          "http://127.0.0.1:8000/api/admin/get-clients",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setClients(clientRes.data.clients);
      } catch (err) {
        console.log("Failed to fetch developers/clients");
      }
    };
    fetchData();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!developerId || !clientId) {
      setMsg("Please select both developer and client");
      return;
    }

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/admin/create-project",
        { title, description, developer_id: developerId, client_id: clientId, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setMsg(res.data.message);
        setTitle("");
        setDescription("");
        setDeveloperId("");
        setClientId("");
        setStatus("pending");
      } else {
        setMsg("Failed to create project");
      }
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "500px" }}>
      <h2>Add / Assign Project</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "10px" }}
        />
        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <select
          value={developerId}
          onChange={(e) => setDeveloperId(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "10px" }}
        >
          <option value="">Select Developer</option>
          {developers.map((dev) => (
            <option key={dev.id} value={dev.id}>{dev.name}</option>
          ))}
        </select>

        <select
          value={clientId}
          onChange={(e) => setClientId(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "10px" }}
        >
          <option value="">Select Client</option>
          {clients.map((cli) => (
            <option key={cli.id} value={cli.id}>{cli.name}</option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button
          type="submit"
          style={{
            padding: "8px 16px",
            background: "#0c1a33",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add Project
        </button>
      </form>
      <p>{msg}</p>
    </div>
  );
}