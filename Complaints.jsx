import { useNavigate } from "react-router-dom"
import StudentSidebar from "./StudentSidebar.jsx"
import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchMyComplaints, addComplaint } from "../features/complaintsSlice.js"
import {
 Modal,
 ModalHeader,
 ModalBody,
 ModalFooter,
 Button
} from "reactstrap"
export default function Complaints(){
 // Navigate between pages
 const navigate = useNavigate()
 // Get current student information
 const currentUser = useSelector(state => state.user.currentUser) || {}
 const email = currentUser.email || ""
 const name = currentUser.name || "Student"
 // Store complaint details
 const [title, setTitle] = useState("")
 const [description, setDescription] = useState("")
 const dispatch = useDispatch()
 const complaints = useSelector(state => state.complaints.items)
 const [type, setType] = useState("Maintenance")
 const [isUrgent, setIsUrgent] = useState(false)
 const [incidentDate, setIncidentDate] = useState("")
 // Manage complaint details modal
 const [modal, setModal] = useState(false)
 const [selectedComplaint, setSelectedComplaint] = useState(null)
 // Toggle modal visibility
 const toggleModal = () => setModal(!modal)
 // Fetch student's complaints
 useEffect(()=>{ dispatch(fetchMyComplaints(email)) }, [dispatch, email])
 // Submit a new complaint
 const handleSubmit = async () => {
   try {
     await dispatch(addComplaint({
       title, description, type, isUrgent, incidentDate,
       studentEmail: email, studentName: name, room: currentUser.room || ""
     })).unwrap()
   } catch (message) {
     // Show error message
     alert(message)
     return
   }
   // Reset form fields
   setTitle("")
   setDescription("")
   setType("Maintenance")
   setIsUrgent(false)
   setIncidentDate("")
   alert("Complaint submitted!")
   // Return to student dashboard
   navigate("/student-dashboard")
 }
 return (
<div style={{display:'flex', minHeight:'100vh', fontFamily:'system-ui'}}>
<StudentSidebar />
<div style={{flex:1, background:'#f8fafc', padding:'25px'}}>
<h2 style={{fontSize:'18px', fontWeight:'bold'}}>Submit Complaint</h2>
       {/* Complaint form */}
<div style={{maxWidth:'500px', background:'white', padding:'20px', borderRadius:'10px', border:'1px solid #e5e7eb', marginTop:'15px'}}>
<input
           placeholder="Title"
           value={title}
           onChange={e=>setTitle(e.target.value)}
           style={{width:'100%', padding:'10px', border:'1px solid #ddd', borderRadius:'8px', marginBottom:'12px'}}
         />
<textarea
           placeholder="Description"
           value={description}
           onChange={e=>setDescription(e.target.value)}
           style={{width:'100%', padding:'10px', border:'1px solid #ddd', borderRadius:'8px', height:'100px', marginBottom:'12px'}}
         />
         {/* Select complaint type */}
<div style={{marginBottom:12}}>
<b style={{fontSize:13}}>Complaint Type:</b><br/>
<label style={{fontSize:13, marginRight:12}}><input type="radio" name="type" value="Maintenance" checked={type==="Maintenance"} onChange={e=>setType(e.target.value)} /> Maintenance</label>
<label style={{fontSize:13, marginRight:12}}><input type="radio" name="type" value="Cleaning" checked={type==="Cleaning"} onChange={e=>setType(e.target.value)} /> Cleaning</label>
<label style={{fontSize:13}}><input type="radio" name="type" value="Noise" checked={type==="Noise"} onChange={e=>setType(e.target.value)} /> Noise</label>
</div>
         {/* Mark complaint as urgent */}
<div style={{marginBottom:12}}>
<label style={{fontSize:13}}><input type="checkbox" checked={isUrgent} onChange={e=>setIsUrgent(e.target.checked)} /> Urgent complaint</label>
</div>
         {/* Select incident date */}
<div style={{marginBottom:12}}>
<b style={{fontSize:13}}>Date of Incident:</b><br/>
<input type="date" value={incidentDate} onChange={e=>setIncidentDate(e.target.value)} style={{width:'100%', padding:'10px', border:'1px solid #ddd', borderRadius:'8px', marginTop:6}} />
</div>
         {/* Submit complaint */}
<button onClick={handleSubmit} style={{width:'100%', padding:'11px', background:'#2563eb', color:'white', border:'none', borderRadius:'8px', fontWeight:'bold', cursor:'pointer'}}>Submit</button>
</div>
       {/* Display student's complaints */}
<div style={{marginTop:'20px', maxWidth:'500px'}}>
<h3 style={{fontSize:'14px', fontWeight:'bold'}}>My Complaints ({complaints.length})</h3>
         {complaints.map(c=>(
<div key={c.id} style={{background:'white', border:'1px solid #e5e7eb', borderRadius:'8px', padding:'12px', marginTop:'8px'}}>
<div style={{fontWeight:'bold', fontSize:'13px'}}>{c.title} {c.isUrgent ? "🔴 Urgent" : ""}</div>
<div style={{fontSize:'11px', color:'#666', marginTop:'4px'}}>{c.description}</div>
<div style={{fontSize:'11px', color:'#2563eb', marginTop:'4px'}}>{c.type} - Incident: {c.incidentDate}</div>
<div style={{fontSize:'10px', marginTop:'6px', background:'#fef3c7', color:'#92400e', display:'inline-block', padding:'3px 8px', borderRadius:'10px'}}>{c.status} - {c.date}</div>
             {/* Open complaint details in modal */}
<div style={{marginTop:'10px'}}>
<Button
                 color="primary"
                 size="sm"
                 onClick={() => {
                   setSelectedComplaint(c)
                   setModal(true)
                 }}
>
                 View Details
</Button>
</div>
</div>
         ))}
</div>
       {/* Complaint details modal */}
<Modal isOpen={modal} toggle={toggleModal}>
<ModalHeader toggle={toggleModal}>
           Complaint Details
</ModalHeader>
<ModalBody>
           {selectedComplaint && (
<div>
<p><strong>Title:</strong> {selectedComplaint.title}</p>
<p><strong>Description:</strong> {selectedComplaint.description}</p>
<p><strong>Type:</strong> {selectedComplaint.type}</p>
<p><strong>Incident Date:</strong> {selectedComplaint.incidentDate}</p>
<p><strong>Urgent:</strong> {selectedComplaint.isUrgent ? "Yes" : "No"}</p>
<p><strong>Status:</strong> {selectedComplaint.status}</p>
<p><strong>Submission Date:</strong> {selectedComplaint.date}</p>
</div>
           )}
</ModalBody>
<ModalFooter>
<Button color="secondary" onClick={toggleModal}>
             Close
</Button>
</ModalFooter>
</Modal>
</div>
</div>
 )
}
