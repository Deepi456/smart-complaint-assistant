import React, { useState } from "react";
import ComplaintForm from "./components/ComplaintForm";
import ComplaintsList from "./components/ComplaintsList";

function App() {
  const [refresh, setRefresh] = useState(false);

  // Simulate admin user
  const isAdmin = true; // Change to false to hide admin buttons

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>🏙️ Smart City Complaint Portal</h1>

      {/* Complaint submission form */}
      <ComplaintForm onSubmitSuccess={() => setRefresh(!refresh)} />

      {/* Complaints list */}
      <ComplaintsList refresh={refresh} isAdmin={isAdmin} />
    </div>
  );
}

export default App;
