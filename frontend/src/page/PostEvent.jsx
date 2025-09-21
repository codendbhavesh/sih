import React, { useState } from "react";

export default function PostEvent() {
  const [eventData, setEventData] = useState({
    title: "",
    date: "",
    time: "",
    venue: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just log the data. Later connect to backend.
    console.log("Event Posted:", eventData);

    // Clear form after submission
    setEventData({
      title: "",
      date: "",
      time: "",
      venue: "",
      description: "",
    });
    alert("Event posted successfully!");
  };

  return (
    <div
      className="post-event-container"
      style={{
        maxWidth: "600px",
        margin: "auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Post New Event
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Event Title:</label>
          <br />
          <input
            type="text"
            name="title"
            value={eventData.title}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Date:</label>
          <br />
          <input
            type="date"
            name="date"
            value={eventData.date}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Time:</label>
          <br />
          <input
            type="time"
            name="time"
            value={eventData.time}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Venue:</label>
          <br />
          <input
            type="text"
            name="venue"
            value={eventData.venue}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Description:</label>
          <br />
          <textarea
            name="description"
            value={eventData.description}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", minHeight: "100px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Post Event
        </button>
      </form>
    </div>
  );
}
