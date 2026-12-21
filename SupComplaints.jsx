import Sidebar from "./Sidebar.jsx";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllComplaints, closeComplaint } from "../features/complaintsSlice.js";
// Import Reactstrap Modal components
import {
 Modal,
 ModalHeader,
 ModalBody,
 ModalFooter,
 Button
} from "reactstrap";
export default function SupComplaints() {
 // Connect to Redux store and manage selected complaint
 const dispatch = useDispatch()
 const complaints = useSelector(state => state.complaints.items)
 const [selected, setSelected] = useState(null)
 // Fetch all complaints when the page loads
 useEffect(()=>{ dispatch(fetchAllComplaints()) }, [dispatch])
 // Open and close complaint details modal
 const toggleModal = () => setSelected(null)
 // Close the selected complaint
 const handleResolve = async (id) => {
   await dispatch(closeComplaint(id))
   if(selected?.id === id) setSelected({...selected, status: "Closed"})
   alert("Complaint Closed!")
 }
 return (
<div style={{ display: "flex", background: "#f1f5f9", minHeight: "100vh" }}>
<Sidebar />
<div style={{ flex: 1 }}>
       {/* Supervisor header */}
<div style={{ background: "white", padding: "15px 25px", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "15px", borderBottom: "1px solid #eee" }}>
<span style={{ fontSize: "20px" }}>🔔</span>
<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
<div style={{ width: "35px", height: "35px", background: "#dbeafe", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>👤</div>
<b>Supervisor</b> <span>⌄</span>
</div>
</div>
<div style={{ padding: "25px" }}>
         {/* Display complaints count and table */}
<h2>Complaints ({complaints.length})</h2>
<div style={{ background: "white", borderRadius: "12px", overflow: "hidden", marginTop: "15px" }}>
<table style={{ width: "100%", borderCollapse: "collapse" }}>
<thead>
<tr style={{ borderBottom: "1px solid #eee" }}>
<th style={{ padding: "15px", textAlign: "left" }}>ID</th>
<th style={{ textAlign: "left" }}>Student</th>
<th style={{ textAlign: "left" }}>Issue</th>
<th style={{ textAlign: "left" }}>Date</th>
<th style={{ textAlign: "left" }}>Status</th>
<th style={{ textAlign: "left" }}>Action</th>
</tr>
</thead>
<tbody>
               {/* Display each complaint in a table row */}
               {complaints.map((c, i) => (
<tr key={c.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
<td style={{ padding: "15px" }}>C00{i+1}</td>
<td>
                     {c.studentName || "Student"}
<div style={{fontSize:'11px', color:'#888'}}>{c.studentEmail}</div>
</td>
<td>{c.title}</td>
<td>{c.date}</td>
<td>
<span style={{ background: c.status === "Closed" || c.status === "Resolved" ? "#dcfce7" : "#fee2e2", color: c.status === "Closed" || c.status === "Resolved" ? "#16a34a" : "#dc2626", padding: "5px 12px", borderRadius: "6px" }}>
                       {c.status}
</span>
</td>
<td>
<button
                       onClick={()=>setSelected(c)}
                       style={{ background: "#1e6bff", color: "white", border: "none", padding: "7px 14px", borderRadius: "6px", cursor:'pointer' }}
>
                       View
</button>
</td>
</tr>
               ))}
</tbody>
</table>
           {/* Show message when there are no complaints */}
           {complaints.length === 0 && (
<p style={{padding:'20px', color:'#666'}}>
               No complaints yet. Ask a student to submit one.
</p>
           )}
</div>
         {/* Display complaint details in Reactstrap Modal */}
<Modal isOpen={!!selected} toggle={toggleModal}>
<ModalHeader toggle={toggleModal}>
             Complaint Details
</ModalHeader>
<ModalBody>
             {selected && (
<div>
<h5>{selected.title}</h5>
<p>
<strong>Description:</strong> {selected.description}
</p>
<p>
<strong>Student:</strong> {selected.studentName || "Student"}
</p>
<p>
<strong>Email:</strong> {selected.studentEmail}
</p>
<p>
<strong>Room:</strong> {selected.room || "Not assigned"}
</p>
<p>
<strong>Type:</strong> {selected.type}
</p>
<p>
<strong>Incident Date:</strong> {selected.incidentDate}
</p>
<p>
<strong>Urgent:</strong> {selected.isUrgent ? "Yes" : "No"}
</p>
<p>
<strong>Status:</strong> {selected.status}
</p>
<p>
<strong>Submission Date:</strong> {selected.date}
</p>
</div>
             )}
</ModalBody>
<ModalFooter>
             {/* Show resolve button only for open complaints */}
             {selected && selected.status !== "Closed" && selected.status !== "Resolved" && (
<Button
                 color="success"
                 onClick={() => handleResolve(selected.id)}
>
                 Mark as Closed
</Button>
             )}
<Button color="secondary" onClick={toggleModal}>
               Close
</Button>
</ModalFooter>
</Modal>
</div>
</div>
</div>
 );
}