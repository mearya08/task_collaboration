import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ViewProjects() {
  const [projects, setProjects] = useState([]);
  const [statusUpdates, setStatusUpdates] = useState({}); // <-- for tracking status dropdown changes
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/developer/projects", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }, // <-- auth header
        });
        setProjects(res.data.projects);

        // initialize statusUpdates state
        const initialStatus = {};
        res.data.projects.forEach((proj) => {
          initialStatus[proj.id] = proj.status;
        });
        setStatusUpdates(initialStatus);

      } catch (err) {
        console.log(err);
        setMsg("Failed to fetch projects");
      }
    };

    fetchProjects();
  }, []);

  // Function to update status for a project (victim update marked)
  const handleUpdate = async () => {
    try {
      // loop through projects and update one by one
      for (const proj of projects) {
        await axios.post(
          `http://127.0.0.1:8000/api/developer/project-update/${proj.id}`, // <-- victim route
          { status: statusUpdates[proj.id] },
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
      }
      setMsg("Projects updated successfully");
      // refresh project list
      const res = await axios.get("http://127.0.0.1:8000/api/developer/projects", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setProjects(res.data.projects);
    } catch (err) {
      console.log(err);
      setMsg(err.response?.data?.message || "Failed to update projects");
    }
  };

  return (
    <div>
      <h2>Your Assigned Projects</h2>
      {msg && <p style={{ color: "green" }}>{msg}</p>}

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Sl No</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Title</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Current Status</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Update Status</th> {/* <-- new column */}
          </tr>
        </thead>
        <tbody>
          {projects.map((proj, index) => (
            <tr key={proj.id}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{index + 1}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{proj.title}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{proj.status}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                <select
                  value={statusUpdates[proj.id] || proj.status}
                  onChange={(e) =>
                    setStatusUpdates((prev) => ({ ...prev, [proj.id]: e.target.value }))
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Update button */}
      <div style={{ marginTop: "15px" }}>
        <button
          onClick={handleUpdate} // <-- victim function for updating status
          style={{
            padding: "8px 16px",
            background: "#0c1a33",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Update Status
        </button>
      </div>
    </div>
  );
}




// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function ViewProjects() {
//   const [projects, setProjects] = useState([]);
//   const [msg, setMsg] = useState("");

//   useEffect(() => {
//     const fetchProjects = async () => {
//       try {
//         const res = await axios.get("http://127.0.0.1:8000/api/developer/projects");
//         setProjects(res.data.projects);
//       } catch (err) {
//         console.log(err);
//         setMsg("Failed to fetch projects");
//       }
//     };

//     fetchProjects();
//   }, []);

//   return (
//     <div>
//       <h2>Your Assigned Projects</h2>
//       {msg && <p style={{ color: "red" }}>{msg}</p>}
//       <table style={{ width: "100%", borderCollapse: "collapse" }}>
//         <thead>
//           <tr>
//             <th style={{ border: "1px solid #ccc", padding: "8px" }}>Title</th>
//             <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {projects.map((proj) => (
//             <tr key={proj.id}>
//               <td style={{ border: "1px solid #ccc", padding: "8px" }}>{proj.title}</td>
//               <td style={{ border: "1px solid #ccc", padding: "8px" }}>{proj.status}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }