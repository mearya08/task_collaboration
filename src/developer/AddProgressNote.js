import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AddProgressNote() {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/developer/projects")
      .then(res => setProjects(res.data.projects))
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://127.0.0.1:8000/api/developer/add-note", { project_id: projectId, note })
      .then(res => {
        setMsg(res.data.message);
        setNote("");
      })
      .catch(err => setMsg("Error adding note"));
  };

  return (
    <div>
      <h2>Add Progress Note</h2>
      <form onSubmit={handleSubmit}>
        <select value={projectId} onChange={e => setProjectId(e.target.value)} required>
          <option value="">Select Project</option>
          {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
        </select>
        <br /><br />
        <textarea placeholder="Note" value={note} onChange={e => setNote(e.target.value)} required />
        <br /><br />
        <button type="submit">Add Note</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}