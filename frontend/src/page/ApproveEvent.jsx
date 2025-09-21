import React, { useState, useEffect } from "react";

// Mock data - replace with API call later
const mockEvents = [
  {
    id: 1,
    title: "AI Workshop",
    organizer: "Rohan Sharma (Alumni)",
    date: "2025-10-25",
    time: "10:00 AM",
    venue: "Room 101",
    description: "Introductory workshop on AI and ML.",
    status: "Pending",
  },
  {
    id: 2,
    title: "Coding Hackathon",
    organizer: "Aditi Garg (Student)",
    date: "2025-10-28",
    time: "11:00 AM",
    venue: "Lab 3",
    description: "24-hour coding competition.",
    status: "Pending",
  },
];

export default function ApproveEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Replace this with API call
    setEvents(mockEvents);
  }, []);

  const handleApprove = (id) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id ? { ...event, status: "Approved" } : event
      )
    );
    alert("Event approved!");
    // TODO: Call backend API to update status
  };

  const handleReject = (id) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id ? { ...event, status: "Rejected" } : event
      )
    );
    alert("Event rejected!");
    // TODO: Call backend API to update status
  };

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Approve Events / Requests
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {events.map((event) => (
          <div
            key={event.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
            }}
          >
            <h3>{event.title}</h3>
            <p>
              <strong>Organizer:</strong> {event.organizer}
            </p>
            <p>
              <strong>Date:</strong> {event.date} | <strong>Time:</strong>{" "}
              {event.time}
            </p>
            <p>
              <strong>Venue:</strong> {event.venue}
            </p>
            <p>
              <strong>Description:</strong> {event.description}
            </p>
            <p>
              <strong>Status:</strong> {event.status}
            </p>

            {event.status === "Pending" && (
              <div style={{ marginTop: "10px" }}>
                <button
                  style={{
                    marginRight: "10px",
                    padding: "8px 15px",
                    background: "#4CAF50",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleApprove(event.id)}
                >
                  Approve
                </button>
                <button
                  style={{
                    padding: "8px 15px",
                    background: "#f44336",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleReject(event.id)}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
