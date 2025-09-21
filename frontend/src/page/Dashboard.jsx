import React from "react";
import { useNavigate } from "react-router-dom";

// Fake auth (replace with real auth)
const useAuth = () => {
  return {
    user: {
      name: "John Doe",
      role: "student", // or "alumni"
    },
  };
};

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md px-6 py-8">
        <h2 className="text-2xl font-bold text-blue-600 mb-8">AlumniConnect</h2>
        <nav className="space-y-4">
          <a className="block text-gray-700 hover:text-blue-600">
            🏠 Dashboard
          </a>
          <a className="block text-gray-700 hover:text-blue-600">💬 Messages</a>
          <a className="block text-gray-700 hover:text-blue-600">📅 Events</a>
          <a className="block text-gray-700 hover:text-blue-600">
            💼 Opportunities
          </a>
          <a className="block text-gray-700 hover:text-blue-600">👤 Profile</a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="flex items-center justify-between bg-white px-6 py-4 shadow">
          <input
            type="text"
            placeholder="Search..."
            className="w-1/3 px-4 py-2 border rounded-lg"
          />
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Hi, {user.name}</span>
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="p-6 space-y-8">
          {/* Quick Stats */}
          <section className="grid grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <h3 className="text-lg font-semibold">Connections</h3>
              <p className="text-2xl font-bold text-blue-600">128</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <h3 className="text-lg font-semibold">Events Joined</h3>
              <p className="text-2xl font-bold text-green-600">5</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <h3 className="text-lg font-semibold">Messages</h3>
              <p className="text-2xl font-bold text-purple-600">12</p>
            </div>
          </section>

          {/* Role-specific dashboard */}
          {user.role === "student" ? <StudentDashboard /> : <AlumniDashboard />}

          {/* Announcements */}
          <section className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-4">📢 Announcements</h3>
            <ul className="space-y-2">
              <li className="border-b pb-2">
                New mentorship program starting soon!
              </li>
              <li className="border-b pb-2">
                Alumni Meet scheduled for Oct 15
              </li>
              <li className="pb-2">Internship fair on Nov 10</li>
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}

/* ---------------- STUDENT DASHBOARD ---------------- */
function StudentDashboard() {
  return (
    <div className="space-y-6">
      {/* Opportunities */}
      <section className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">💼 Opportunities</h3>
        <ul className="space-y-2">
          <li className="border-b pb-2">
            Internship at Google - Apply by Oct 5
          </li>
          <li className="border-b pb-2">Software Engineer Role at Infosys</li>
        </ul>
      </section>

      {/* Mentorship */}
      <section className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">🎓 Mentorship</h3>
        <p className="text-gray-600">
          Connect with alumni mentors to get career guidance.
        </p>
        <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Find a Mentor
        </button>
      </section>

      {/* Suggested Alumni */}
      <section className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">👥 Suggested Alumni</h3>
        <ul className="space-y-2">
          <li className="flex justify-between">
            <span>Jane Smith - Senior Engineer @ Microsoft</span>
            <button className="px-3 py-1 bg-blue-500 text-white rounded">
              Connect
            </button>
          </li>
          <li className="flex justify-between">
            <span>Rahul Sharma - Product Manager @ Amazon</span>
            <button className="px-3 py-1 bg-blue-500 text-white rounded">
              Connect
            </button>
          </li>
        </ul>
      </section>
    </div>
  );
}

/* ---------------- ALUMNI DASHBOARD ---------------- */
function AlumniDashboard() {
  return (
    <div className="space-y-6">
      {/* Post Opportunities */}
      <section className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">💼 Post Opportunities</h3>
        <p className="text-gray-600">
          Share job/internship opportunities with students.
        </p>
        <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          Post Job
        </button>
      </section>

      {/* Student Queries */}
      <section className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">❓ Student Queries</h3>
        <ul className="space-y-2">
          <li className="border-b pb-2">
            "How do I prepare for placements?" - Riya
          </li>
          <li className="pb-2">"Best resources for AI/ML?" - Aarav</li>
        </ul>
        <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Answer Queries
        </button>
      </section>

      {/* Share Success Stories */}
      <section className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">🌟 Share Success Story</h3>
        <p className="text-gray-600">
          Inspire students by sharing your professional journey.
        </p>
        <button className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
          Share Story
        </button>
      </section>

      {/* Suggested Students */}
      <section className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">👥 Suggested Students</h3>
        <ul className="space-y-2">
          <li className="flex justify-between">
            <span>Aditya Verma - 3rd Year CS</span>
            <button className="px-3 py-1 bg-blue-500 text-white rounded">
              Mentor
            </button>
          </li>
          <li className="flex justify-between">
            <span>Meera Gupta - 4th Year IT</span>
            <button className="px-3 py-1 bg-blue-500 text-white rounded">
              Mentor
            </button>
          </li>
        </ul>
      </section>
    </div>
  );
}
