import React from "react";
import { Routes, Route } from "react-router-dom";
import {
  ApproveEvent,
  ChatPage,
  Home,
  Login,
  Passwordreset,
  PostEvent,
  Register,
  StudentVerificationAdmin,
  ViewUsers,
} from "./page";
import Dashboard from "./page/Dashboard";
import Calendar from "./page/EventCalender";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/reset-password" element={<Passwordreset />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/alumini/post-event" element={<PostEvent />} />
      <Route path="/view-profile" element={<ViewUsers />} />
      <Route path="/Chat" element={<ChatPage />} />
      <Route path="/event-calender" element={<Calendar />} />
      <Route path="/admin/approve-event" element={<ApproveEvent />} />
      <Route
        path="/admin/approve-profile"
        element={<StudentVerificationAdmin />}
      />
    </Routes>
  );
}

export default App;
