import React, { useState } from "react";
import api from "../api/api";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await api.post("/auth/login", {
      email: email,
      password: password,
    });
     localStorage.setItem("token", response.data.token);
    // Save user info + token in localStorage
    localStorage.setItem("user", JSON.stringify(response.data));

    alert(`Welcome back, ${response.data.name}!`);
    if(response.data.role === "admin"){
      navigate("/admin")
    }else{
    navigate("/"); // redirect to home
    }
  } catch (error) {
    console.error(error);
    alert(
      error.response?.data?.message || "Invalid email or password!"
    );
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
