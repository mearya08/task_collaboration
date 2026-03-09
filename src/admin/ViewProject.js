import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ViewProject() {

  const [projects, setProjects] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {

    const fetchProjects = async () => {

      try {

        const res = await axios.get(
          "http://127.0.0.1:8000/api/admin/projects-status",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setProjects(res.data.projects);

      } catch (error) {

        console.log(error);
        setMsg("Failed to load projects");

      }

    };

    fetchProjects();

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h2>All Project Status</h2>

      {msg && <p style={{ color: "red" }}>{msg}</p>}

      <table style={{ width: "100%", borderCollapse: "collapse" }}>

        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Sl No</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Project Title</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Developer</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
          </tr>
        </thead>

        <tbody>

          {projects.length > 0 ? (

            projects.map((proj, index) => (

              <tr key={proj.id}>

                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {index + 1}
                </td>

                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {proj.title}
                </td>

                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {proj.developer ? proj.developer.name : "-"}
                </td>

                <td style={{ border: "1px solid #ccc", padding: "8px" }}>

                    {proj.status === "pending" && (
                        <span style={{ color: "white", background: "orange", padding: "4px 8px", borderRadius: "4px" }}>
                        Pending
                        </span>
                    )}

                    {proj.status === "in_progress" && (
                        <span style={{ color: "white", background: "blue", padding: "4px 8px", borderRadius: "4px" }}>
                        In Progress
                        </span>
                    )}

                    {proj.status === "completed" && (
                        <span style={{ color: "white", background: "green", padding: "4px 8px", borderRadius: "4px" }}>
                        Completed
                        </span>
                    )}

                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="4" style={{ textAlign: "center", padding: "10px" }}>
                No projects found
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}