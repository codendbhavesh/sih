import React, { useState, useEffect } from "react";

// Example data - replace with API fetch later
const mockUsers = [
  {
    id: 1,
    name: "Aditi Garg",
    role: "Student",
    course: "BTech CSE 1st Year",
    interests: "Coding, Painting, Music",
  },
  {
    id: 2,
    name: "Rohan Sharma",
    role: "Alumni",
    batch: "2020",
    currentPosition: "Software Engineer at Google",
    interests: "AI, Robotics",
  },
  {
    id: 3,
    name: "Priya Singh",
    role: "Student",
    course: "BTech IT 2nd Year",
    interests: "Gaming, Photography",
  },
  {
    id: 4,
    name: "Ankit Verma",
    role: "Alumni",
    batch: "2019",
    currentPosition: "Data Analyst at Amazon",
    interests: "Data Science, ML",
  },
];

export default function ViewUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // In real project, replace this with API call
    // fetch('/api/users').then(res => res.json()).then(data => setUsers(data));
    setUsers(mockUsers);
  }, []);

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Students & Alumni
      </h2>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}
      >
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
            }}
          >
            <h3>{user.name}</h3>
            <p>
              <strong>Role:</strong> {user.role}
            </p>
            {user.role === "Student" ? (
              <>
                <p>
                  <strong>Course:</strong> {user.course}
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>Batch:</strong> {user.batch}
                </p>
                <p>
                  <strong>Current Position:</strong> {user.currentPosition}
                </p>
              </>
            )}
            <p>
              <strong>Interests:</strong> {user.interests}
            </p>
            <button
              style={{
                marginTop: "10px",
                padding: "8px 15px",
                background: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onClick={() => alert(`View profile of ${user.name}`)}
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
