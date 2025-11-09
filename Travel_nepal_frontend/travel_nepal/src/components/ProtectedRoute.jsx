// import React from "react";
// import { getToken } from "../auth";
// import { Navigate } from "react-router-dom";

// const ProtectedRoute = ({ children }) => {
//   return getToken() ? children : <Navigate to="/admin/login" />;
// };

// export default ProtectedRoute;

import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  console.log("🔐 ProtectedRoute token:", token); // ✅ Add this log

  return token ? children : <Navigate to="/admin/login" replace />;
};

export default ProtectedRoute;
