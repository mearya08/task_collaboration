import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UploadAttachment() {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/developer/projects")
      .then(res => setProjects(res.data.projects))
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("project_id", projectId);
    formData.append("attachment", file);

    axios.post("http://127.0.0.1:8000/api/developer/upload-attachment", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    }).then(res => {
      setMsg(res.data.message);
      setFile(null);
    }).catch(err => setMsg("Error uploading file"));
  };

  return (
    <div>
      <h2>Upload Attachment</h2>
      <form onSubmit={handleSubmit}>
        <select value={projectId} onChange={e => setProjectId(e.target.value)} required>
          <option value="">Select Project</option>
          {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
        </select>
        <br /><br />
        <input type="file" onChange={e => setFile(e.target.files[0])} required />
        <br /><br />
        <button type="submit">Upload</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}