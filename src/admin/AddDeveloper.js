import React, { useState } from "react";
import axios from "axios";

export default function AddDeveloper() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://127.0.0.1:8000/api/admin/add-developer",
        { name, email, password },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setMsg(res.data.message);
        setName(""); setEmail(""); setPassword("");
      }

    } catch (err) {
      setMsg(err.response?.data?.message || "Failed to add developer");
    }
  };

  return (
    <div style={{ maxWidth: "400px" }}>
      <h2>Add Developer</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Add Developer</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}