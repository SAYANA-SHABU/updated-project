import React, { useEffect, useState } from "react";
import "./SecurityDashboard.css";


const SecurityDashboard = () => {
const [students, setStudents] = useState([]);
const [selected, setSelected] = useState([]);


const fetchStudentsWithReturnTime = async () => {
try {
const res = await fetch("http://localhost:5000/security/students-with-return-time");
const data = await res.json();
setStudents(data);
} catch (err) {
console.error("Error:", err);
}
};


useEffect(() => {
fetchStudentsWithReturnTime();
}, []);


const toggleSelect = (id) => {
setSelected((prev) =>
prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
);
};


const submitReturned = async () => {
if (!selected.length) return alert("Select at least one student");


try {
  const res = await fetch("http://localhost:5000/security/mark-returned", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentIds: selected }),
  });

  if (res.ok) {
    alert("Students marked returned");
    setSelected([]);
    fetchStudentsWithReturnTime();
  } else {
    alert("Update failed");
  }
} catch (err) {
  alert("Server error");
}

};


return (
<div className="security-container">
<h2 className="title">Students With Return Time</h2>


  <table className="security-table">
    <thead>
      <tr>
        <th>Photo</th>
        <th>Name</th>
        <th>Adm No</th>
        <th>Department</th>
        <th>Semester</th>
        <th>Purpose</th>
        <th>Date</th>
        <th>Return Time</th>
        <th>Returned</th>
      </tr>
    </thead>

    <tbody>
      {students.length === 0 ? (
        <tr>
          <td colSpan="9" className="empty-msg">No students with return time.</td>
        </tr>
      ) : (
        students.map((s) => (
          <tr key={s._id}>
            <td>
              <img
                src={`http://localhost:5000/student/image/${s._id}`}
                alt=""
                className="student-img"
              />
            </td>
            <td>{s.name}</td>
            <td>{s.admNo}</td>
            <td>{s.dept}</td>
            <td>{s.sem}</td>
            <td>{s.purpose}</td>
            <td>{new Date(s.date).toLocaleString()}</td>
            <td>{s.returnTime}</td>
            <td>
              <input
                type="checkbox"
                checked={selected.includes(s._id)}
                onChange={() => toggleSelect(s._id)}
              />
            </td>
          </tr>
        ))
      )}
    </tbody>
  </table>

  <button className="submit-btn" onClick={submitReturned}>
    Submit Returned Students
  </button>
</div>

);
};


export default SecurityDashboard;