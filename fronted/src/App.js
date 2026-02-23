import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ProtectedRoute from "./auth/PrivateRoute";
import AuthProvider from "./auth/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./pages/sidebar.js";
import Header from "./pages/header.js";
import AddDepartment from "./pages/add-department.js";
import ViewDepartment from "./pages/view-department.js";
import EditDepartment from "./pages/edit-department.js";
import AddEmployee from "./pages/add-employee.js";
import ViewEmployee from "./pages/view-employee.js";
import EditEmployee from "./pages/edit-employee.js";
import AddAttendance from "./pages/add-attendance.js";
import ViewAttendance from "./pages/view-attendance.js";
import EditAttendance from "./pages/edit-attendance.js";
import AddLeaveRequest from "./pages/add-leave-request.js";
import ViewLeaveRequest from "./pages/view-leave-request.js";
import EditLeaveRequest from "./pages/edit-leave-request.js";
import AddLeaveBalance from "./pages/add-leave-balance.js";
import ViewLeaveBalance from "./pages/view-leave-balance.js";
import EditLeaveBalance from "./pages/edit-leave-balance.js";
import EmployeeProfile from "./pages/employee-profile.js";


function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const location = useLocation();
  const hideSidebarPaths = ["/", "/login", "/register"];
  const shouldHideSidebar = hideSidebarPaths.includes(location.pathname.toLowerCase());

  const hideHeaderPaths = ["/", "/login", "/register"];
  const shouldHideHeader = hideHeaderPaths.includes(location.pathname.toLowerCase());

  return (

    <AuthProvider>
      {!shouldHideSidebar && <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />}
      {!shouldHideHeader && <Header setSidebarOpen={setSidebarOpen} />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
        <Route path="/add-department" element={<ProtectedRoute> <AddDepartment /></ProtectedRoute>} />
        <Route path="/view-department" element={<ProtectedRoute> <ViewDepartment /></ProtectedRoute>} />
        <Route path="/edit-department/:id" element={<ProtectedRoute> <EditDepartment /></ProtectedRoute>} />
        <Route path="/add-employee" element={<ProtectedRoute> <AddEmployee /></ProtectedRoute>} />
        <Route path="/view-employee" element={<ProtectedRoute> <ViewEmployee /></ProtectedRoute>} />
        <Route path="/edit-employee/:id" element={<ProtectedRoute> <EditEmployee /></ProtectedRoute>} />
        <Route path="/add-attendance" element={<ProtectedRoute> <AddAttendance /></ProtectedRoute>} />
        <Route path="/view-attendance" element={<ProtectedRoute> <ViewAttendance /></ProtectedRoute>} />
        <Route path="/edit-attendance/:id" element={<ProtectedRoute> <EditAttendance /></ProtectedRoute>} />
        <Route path="/add-leave-request" element={<ProtectedRoute> <AddLeaveRequest /></ProtectedRoute>} />
        <Route path="/view-leave-request" element={<ProtectedRoute> <ViewLeaveRequest /></ProtectedRoute>} />
        <Route path="/edit-leave-request/:id" element={<ProtectedRoute> <EditLeaveRequest /></ProtectedRoute>} />
        <Route path="/add-leave-balance" element={<ProtectedRoute> <AddLeaveBalance /></ProtectedRoute>} />
        <Route path="/view-leave-balance" element={<ProtectedRoute> <ViewLeaveBalance /></ProtectedRoute>} />
        <Route path="/edit-leave-balance/:id" element={<ProtectedRoute> <EditLeaveBalance /></ProtectedRoute>} />
        <Route path="/employee-profile/:id" element={<ProtectedRoute> <EmployeeProfile /></ProtectedRoute>} />

      </Routes>
    </AuthProvider>

  );
}

export default App;
