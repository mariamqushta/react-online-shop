import React, { useState } from "react";
import api from "../api/api";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setrole] = useState("");
  const navigate = useNavigate();

  const handleRegister =async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !role) {
      alert("Please fill in all fields!");
      return;
    }

    // Save user data in localStorage
    // const user = { name, email, password };
    // localStorage.setItem("user", JSON.stringify(user));


     try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password,
        role
      });
    alert("Registration successful!");
    navigate("/login");
        } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register container pt-5 mt-5">
      <h2 className="text-center pt-5">Register</h2>
      <hr />
      <div className="container w-50 mx-auto mt-4 pb-5">
        <form onSubmit={handleRegister}>
          <h4 className="my-4">Full Name</h4>
          <input
            className="p-2 w-100"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <h4 className="my-4">Email address</h4>
          <input
            className="p-2 w-100"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <h4 className="my-4">Password</h4>
          <input
            className="p-2 w-100"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <h4 className="my-4">role</h4>
          <select
            className="p-2 w-100"
            value={role}
            onChange={(e) => setrole(e.target.value)}
          >
            <option value="">Select role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <p className="my-4">
            Already have an account? <Link to="/login">Login</Link>
          </p>

          <div className="w-25 my-4 mx-auto">
            <button type="submit" className="btn btn-secondary mt-2 ms-4 p-2 fs-4">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
