import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  return (
    <div className="Contact container pt-5 mt-5">
      <h2 className="text-center pt-5">Contact</h2>
      <hr />
      <div className="container w-50 mx-auto mt-4 pb-5">
        <form >
             <h4 className="my-4">Name</h4>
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

        <h4 className="my-4">Message</h4>
          <textarea
            className=" w-100"
            placeholder="Enter your message"
            />

          <div className="w-25 my-4 mx-auto">
            <button type="submit" className="btn btn-secondary mt-2 ms-5 p-2 fs-5">
              save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Contact;
