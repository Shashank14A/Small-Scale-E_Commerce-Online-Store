import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    alert("Please login first!");
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
