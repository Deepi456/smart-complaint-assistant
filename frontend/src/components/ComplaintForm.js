import React, { useState } from "react";

function ComplaintForm(props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!title || !description) {
      setMessage("Title and Description are required!");
      return;
    }

    // Send complaint to backend
    try {
      const response = await fetch("/complaints", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description, location }),
      });

      if (response.ok) {
        setMessage("Complaint submitted successfully!");
        setTitle("");
        setDescription("");
        setLocation("");
        // Call the callback to refresh list in parent component
        if (props.onSubmitSuccess) props.onSubmitSuccess();
      } else {
        setMessage("Failed to submit complaint.");
      }
    } catch (error) {
      setMessage("Error: " + error.message);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "20px auto" }}>
      <h2>Submit Complaint</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          placeholder="Location (optional)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ComplaintForm;
