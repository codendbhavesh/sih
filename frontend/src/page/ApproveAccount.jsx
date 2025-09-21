import React, { useState } from "react";
import {
  Eye,
  CheckCircle,
  XCircle,
  Database,
  Clock,
  User,
  Mail,
  Phone,
  GraduationCap,
  Calendar,
} from "lucide-react";

const StudentVerificationAdmin = () => {
  // Sample data for pending verification requests
  const [requests, setRequests] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@student.edu",
      phone: "+1-555-0123",
      studentId: "STU2024001",
      course: "Computer Science",
      year: "3rd Year",
      submittedDate: "2024-01-15",
      status: "pending",
      documents: ["ID Card", "Transcript", "Enrollment Certificate"],
    },
    {
      id: 2,
      name: "Emma Johnson",
      email: "emma.johnson@student.edu",
      phone: "+1-555-0124",
      studentId: "STU2024002",
      course: "Business Administration",
      year: "2nd Year",
      submittedDate: "2024-01-14",
      status: "pending",
      documents: ["ID Card", "Fee Receipt", "Course Registration"],
    },
    {
      id: 3,
      name: "Michael Davis",
      email: "michael.davis@student.edu",
      phone: "+1-555-0125",
      studentId: "STU2024003",
      course: "Engineering",
      year: "4th Year",
      submittedDate: "2024-01-13",
      status: "pending",
      documents: ["ID Card", "Academic Record", "Lab Access Form"],
    },
  ]);

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [dbCheckResult, setDbCheckResult] = useState(null);
  const [isChecking, setIsChecking] = useState(false);

  const openProfileModal = (request) => {
    setSelectedRequest(request);
    setShowModal(true);
    setDbCheckResult(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedRequest(null);
    setDbCheckResult(null);
  };

  const checkDatabase = async () => {
    setIsChecking(true);
    // Simulate database check
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Random result for demo purposes
    const isRegistered = Math.random() > 0.3;
    setDbCheckResult({
      found: isRegistered,
      details: isRegistered
        ? {
            studentId: selectedRequest.studentId,
            name: selectedRequest.name,
            course: selectedRequest.course,
            enrollmentDate: "2021-09-01",
            status: "Active",
          }
        : null,
    });
    setIsChecking(false);
  };

  const updateRequestStatus = (status) => {
    setRequests((prevRequests) =>
      prevRequests.map((req) =>
        req.id === selectedRequest.id ? { ...req, status } : req
      )
    );
    closeModal();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "text-yellow-600 bg-yellow-50";
      case "approved":
        return "text-green-600 bg-green-50";
      case "suspended":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Student Profile Verification
          </h1>
          <p className="text-gray-600">
            Manage pending student verification requests
          </p>
          <div className="mt-4 flex gap-4">
            <div className="bg-yellow-50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {requests.filter((r) => r.status === "pending").length}
              </div>
              <div className="text-sm text-yellow-700">Pending Requests</div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {requests.filter((r) => r.status === "approved").length}
              </div>
              <div className="text-sm text-green-700">Approved</div>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                {requests.filter((r) => r.status === "suspended").length}
              </div>
              <div className="text-sm text-red-700">Suspended</div>
            </div>
          </div>
        </div>

        {/* Requests Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Verification Requests
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {requests.map((request) => (
                  <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
                          <User className="h-6 w-6 text-white" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {request.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {request.studentId}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {request.course}
                      </div>
                      <div className="text-sm text-gray-500">
                        {request.year}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {request.submittedDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(
                          request.status
                        )}`}
                      >
                        {request.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => openProfileModal(request)}
                        className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  Student Profile Verification
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="px-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Student Information */}
                  <div className="space-y-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-4">
                      Student Information
                    </h4>

                    <div className="space-y-3">
                      <div className="flex items-center">
                        <User className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {selectedRequest.name}
                          </div>
                          <div className="text-sm text-gray-500">Full Name</div>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <Mail className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {selectedRequest.email}
                          </div>
                          <div className="text-sm text-gray-500">
                            Email Address
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <Phone className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {selectedRequest.phone}
                          </div>
                          <div className="text-sm text-gray-500">
                            Phone Number
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <GraduationCap className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {selectedRequest.course}
                          </div>
                          <div className="text-sm text-gray-500">
                            {selectedRequest.year}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {selectedRequest.submittedDate}
                          </div>
                          <div className="text-sm text-gray-500">
                            Submission Date
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h5 className="text-sm font-medium text-gray-900 mb-2">
                        Submitted Documents
                      </h5>
                      <div className="space-y-1">
                        {selectedRequest.documents.map((doc, index) => (
                          <div
                            key={index}
                            className="text-sm text-gray-600 bg-gray-50 p-2 rounded"
                          >
                            {doc}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Database Check Section */}
                  <div className="space-y-4">
                    <h4 className="text-md font-semibold text-gray-900 mb-4">
                      Database Verification
                    </h4>

                    <button
                      onClick={checkDatabase}
                      disabled={isChecking}
                      className="w-full flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 transition-colors"
                    >
                      <Database className="h-5 w-5 mr-2" />
                      {isChecking ? (
                        <>
                          <Clock className="h-4 w-4 mr-2 animate-spin" />
                          Checking Database...
                        </>
                      ) : (
                        "Check College Database"
                      )}
                    </button>

                    {dbCheckResult && (
                      <div
                        className={`p-4 rounded-lg ${
                          dbCheckResult.found
                            ? "bg-green-50 border border-green-200"
                            : "bg-red-50 border border-red-200"
                        }`}
                      >
                        <div
                          className={`flex items-center mb-2 ${
                            dbCheckResult.found
                              ? "text-green-800"
                              : "text-red-800"
                          }`}
                        >
                          {dbCheckResult.found ? (
                            <CheckCircle className="h-5 w-5 mr-2" />
                          ) : (
                            <XCircle className="h-5 w-5 mr-2" />
                          )}
                          <span className="font-medium">
                            {dbCheckResult.found
                              ? "Student Found in Database"
                              : "Student Not Found in Database"}
                          </span>
                        </div>

                        {dbCheckResult.found && dbCheckResult.details && (
                          <div className="text-sm text-green-700 space-y-1">
                            <div>
                              <strong>Student ID:</strong>{" "}
                              {dbCheckResult.details.studentId}
                            </div>
                            <div>
                              <strong>Name:</strong>{" "}
                              {dbCheckResult.details.name}
                            </div>
                            <div>
                              <strong>Course:</strong>{" "}
                              {dbCheckResult.details.course}
                            </div>
                            <div>
                              <strong>Enrollment:</strong>{" "}
                              {dbCheckResult.details.enrollmentDate}
                            </div>
                            <div>
                              <strong>Status:</strong>{" "}
                              {dbCheckResult.details.status}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => updateRequestStatus("suspended")}
                  className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  <XCircle className="h-4 w-4 mr-1" />
                  Suspend Account
                </button>
                <button
                  onClick={() => updateRequestStatus("approved")}
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Approve Request
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentVerificationAdmin;
