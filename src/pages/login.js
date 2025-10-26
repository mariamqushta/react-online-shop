import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No registered user found. Please register first!");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      alert(`Welcome back, ${storedUser.name}!`);
      navigate("/");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="login container pt-5 mt-5">
      <h2 className="text-center pt-5">Login</h2>
      <hr />
      <div className="container w-50 mx-auto mt-4 pb-5">
        <form onSubmit={handleLogin}>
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
            New here? <Link to="/register">Register</Link>
          </p>

          <div className="w-25 my-4 mx-auto">
            <button type="submit" className="btn btn-secondary mt-2 ms-5 p-2 fs-5">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
