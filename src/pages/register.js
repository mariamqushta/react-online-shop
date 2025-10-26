import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill in all fields!");
      return;
    }

    // Save user data in localStorage
    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration successful!");
    navigate("/login");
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
