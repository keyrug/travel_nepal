import React, { useState } from "react";
import API from "../api";
import "../styles/AdminLogin.css";
const AdminRegister = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await API.post("/admin/register", { username, password });
      alert("Admin registered successfully");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="admin-login">
      <h2>Admin Register</h2>
      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={register}>Register</button>
    </div>
  );
};

export default AdminRegister;
