import React, { useEffect, useState } from "react";

function ComplaintsList() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch complaints from backend
  useEffect(() => {
    fetch("http://localhost:5000/complaints") // ✅ make sure backend runs on 5000
      .then((res) => res.json())
      .then((data) => {
        setComplaints(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching complaints:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading complaints...</p>;
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <header
        style={{
          background: "#2563eb",
          color: "white",
          padding: "10px",
          borderRadius: "8px",
        }}
      >
        <h1>Smart Complaint Assistant</h1>
      </header>

      <h2 style={{ marginTop: "20px" }}>📢 Complaints List</h2>

      {complaints.length === 0 ? (
        <p>No complaints found.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "15px",
          }}
        >
          {complaints.map((c) => (
            <div
              key={c._id}
              style={{
                background: "#f9fafb",
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <h3 style={{ color: "#111827" }}>{c.title}</h3>
              <p>{c.description}</p>
              <p>
                <em>📍 {c.location || "No location"}</em>
              </p>
              <p>
                <strong>Status:</strong> {c.status}
              </p>
              <small style={{ color: "gray" }}>
                📅 {new Date(c.createdAt).toLocaleString()}
              </small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ComplaintsList;
