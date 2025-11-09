// import React, { use, useState } from "react";
// import "../styles/AdminLogin.css";
// import { useNavigate } from "react-router-dom";
// const AdminLogin = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();
//   const login = async () => {
//     try {
//       const res = await API.post("/admin/login", { username, password });
//       setToken(res.data.token);
//       navigate("/admin/dashboard");
//     } catch {
//       alert("Login failed");
//     }
//   };

//   return (
//     <div className="admin-login">
//       <h2>Admin Login</h2>
//       <input
//         placeholder="Username"
//         onChange={(e) => setUsername(e.target.value)}
//       />
//       <input
//         type="password"
//         placeholder="Password"
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button onClick={login}>Login</button>
//     </div>
//   );
// };

// export default AdminLogin;

import React, { useState } from "react";
import "../styles/AdminLogin.css";
import { useNavigate } from "react-router-dom";
import API from "../api"; // ✅ Make sure this is imported

import { setToken } from "../auth";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      console.log("🚀 Sending login request", { username, password });
      const res = await API.post("/admin/login", { username, password });
      console.log("✅ Login response:", res.data);

      //   localStorage.setItem("adminToken", res.data.token); // ✅ Save token
      setToken(res.data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error("❌ Login error:", err.response?.data || err.message);
      alert("Login failed");
    }
  };

  return (
    <div className="admin-login">
      <h2>Admin Login</h2>
      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>
    </div>
  );
};

export default AdminLogin;
