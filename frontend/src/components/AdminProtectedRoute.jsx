import React from "react";
import { Navigate } from "react-router-dom";
import { getUser } from "../utils/auth"; // adjust path if different

const AdminProtectedRoute = ({ children }) => {
  const user = getUser(); // user should have a `role` property

  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminProtectedRoute;
