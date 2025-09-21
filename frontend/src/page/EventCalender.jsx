import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  Plus,
} from "lucide-react";

// Tailwind JIT CDN import
const TailwindStyles = () => (
  <link
    href="https://cdn.jsdelivr.net/npm/tailwindcss@3.3.3/dist/tailwind.min.css"
    rel="stylesheet"
  />
);

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [hoveredDate, setHoveredDate] = useState(null);
  const [events, setEvents] = useState({
    "2024-12-25": [{ title: "Christmas Day", time: "00:00", type: "holiday" }],
    "2024-12-31": [
      { title: "New Year's Eve", time: "20:00", type: "celebration" },
    ],
    "2024-12-15": [{ title: "Team Meeting", time: "14:00", type: "work" }],
    "2024-12-20": [
      { title: "Birthday Party", time: "18:00", type: "personal" },
    ],
  });

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  const formatDateKey = (date) => date.toISOString().split("T")[0];
  const isSameDay = (d1, d2) =>
    d1.getDate() === d2.getDate() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getFullYear() === d2.getFullYear();
  const isToday = (date) => isSameDay(date, new Date());

  const navigateMonth = (direction) => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev);
      newMonth.setMonth(prev.getMonth() + direction);
      return newMonth;
    });
  };

  const handleDateClick = (day) => {
    setSelectedDate(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    );
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    for (let i = 0; i < firstDay; i++)
      days.push(<div key={`empty-${i}`} className="h-12 md:h-16"></div>);

    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      );
      const dateKey = formatDateKey(currentDate);
      const dayEvents = events[dateKey] || [];
      const isSelected = isSameDay(currentDate, selectedDate);
      const isTodayDate = isToday(currentDate);

      days.push(
        <div
          key={day}
          className={`
            relative h-12 md:h-16 p-1 cursor-pointer rounded-xl transition-all duration-300 transform
            ${
              isSelected
                ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-xl scale-105"
                : isTodayDate
                ? "bg-gradient-to-br from-blue-100 to-cyan-200 text-blue-800 border-2 border-blue-400"
                : "hover:bg-gradient-to-br hover:from-blue-50 hover:to-blue-100 hover:scale-105"
            }
            ${hoveredDate === day ? "shadow-lg" : ""}
          `}
          onClick={() => handleDateClick(day)}
          onMouseEnter={() => setHoveredDate(day)}
          onMouseLeave={() => setHoveredDate(null)}
        >
          <div className="flex flex-col h-full">
            <span
              className={`text-sm md:text-base font-semibold ${
                isSelected ? "text-white" : "text-gray-800"
              }`}
            >
              {day}
            </span>
            {dayEvents.length > 0 && (
              <div className="flex-1 flex flex-col justify-end">
                {dayEvents.slice(0, 2).map((event, index) => (
                  <div
                    key={index}
                    className={`
                      w-2 h-2 rounded-full mb-1 
                      ${
                        event.type === "holiday"
                          ? "bg-red-400"
                          : event.type === "celebration"
                          ? "bg-yellow-400"
                          : event.type === "work"
                          ? "bg-blue-400"
                          : "bg-green-400"
                      }
                      ${isSelected ? "bg-white bg-opacity-80" : ""}
                    `}
                  />
                ))}
                {dayEvents.length > 2 && (
                  <div
                    className={`text-xs ${
                      isSelected ? "text-white" : "text-gray-500"
                    }`}
                  >
                    +{dayEvents.length - 2}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  const selectedDateEvents = events[formatDateKey(selectedDate)] || [];

  return (
    <>
      <TailwindStyles />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-6">
        <div className="max-w-7xl w-full mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
              Modern Calendar
            </h1>
            <p className="text-gray-600 text-lg">
              Plan your days in a clean way
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calendar */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 backdrop-blur-sm bg-opacity-95">
                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-8">
                  <button
                    onClick={() => navigateMonth(-1)}
                    className="p-3 rounded-xl bg-gradient-to-r from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200 transition-all duration-300 transform hover:scale-110"
                  >
                    <ChevronLeft className="w-6 h-6 text-blue-600" />
                  </button>

                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                    {monthNames[currentMonth.getMonth()]}{" "}
                    {currentMonth.getFullYear()}
                  </h2>

                  <button
                    onClick={() => navigateMonth(1)}
                    className="p-3 rounded-xl bg-gradient-to-r from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200 transition-all duration-300 transform hover:scale-110"
                  >
                    <ChevronRight className="w-6 h-6 text-blue-600" />
                  </button>
                </div>

                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {dayNames.map((day) => (
                    <div
                      key={day}
                      className="text-center text-sm md:text-base font-semibold text-gray-500 py-2"
                    >
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {renderCalendarDays()}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Selected Date Info */}
              <div className="bg-white rounded-3xl shadow-2xl p-6 backdrop-blur-sm bg-opacity-95">
                <div className="flex items-center mb-4">
                  <CalendarDays className="w-6 h-6 text-blue-600 mr-3" />
                  <h3 className="text-xl font-bold text-gray-800">
                    Selected Date
                  </h3>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {selectedDate.getDate()}
                  </div>
                  <div className="text-gray-600">
                    {monthNames[selectedDate.getMonth()]}{" "}
                    {selectedDate.getFullYear()}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    {dayNames[selectedDate.getDay()]}day
                  </div>
                </div>
              </div>

              {/* Events */}
              <div className="bg-white rounded-3xl shadow-2xl p-6 backdrop-blur-sm bg-opacity-95">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">Events</h3>
                  <button className="p-2 rounded-xl bg-gradient-to-r from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200 transition-all duration-300 transform hover:scale-110">
                    <Plus className="w-5 h-5 text-blue-600" />
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedDateEvents.length > 0 ? (
                    selectedDateEvents.map((event, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 border-l-4 border-blue-400 hover:shadow-md transition-all duration-300"
                      >
                        <div className="font-semibold text-gray-800 mb-1">
                          {event.title}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="w-4 h-4 mr-2" />
                          {event.time}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <CalendarDays className="w-12 h-12 mx-auto mb-3 opacity-30" />
                      <p>No events for this day</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white rounded-3xl shadow-2xl p-6 backdrop-blur-sm bg-opacity-95">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  This Month
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Events</span>
                    <span className="font-bold text-blue-600">
                      {Object.values(events).flat().length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Days Left</span>
                    <span className="font-bold text-blue-600">
                      {getDaysInMonth(currentMonth) - new Date().getDate()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Calendar;
