import {React}from "react";
import "../App.css";
import { FiLogIn } from "react-icons/fi";
import { IoPersonAddSharp } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";
import { Link  } from 'react-router-dom';

function Header({ cartCount }) {
 


  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
      <div className="container">
        <b><Link className="navbar-brand text-dark mx-3" to="/">E-commerce</Link></b>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav mx-auto p-2">
            <Link className="nav-link active h2" aria-current="page" to="/">Home</Link>
            <Link className="nav-link h2" to="/products">Products</Link>
            <Link className="nav-link h2" to="/about">About</Link>
            <Link className="nav-link  h2" to="/contact">Contact</Link>
          </div>

        <div>
        <div className="navbar-nav  ">
          <Link className="nav-link" to="/login"><button type="button" className="btn btn-outline-dark"> <FiLogIn /> login</button></Link>
          <Link className="nav-link" to="/register"><button type="button" className="btn btn-outline-dark"> <IoPersonAddSharp /> Register</button></Link>
          <Link className="nav-link" to="/cart"><button type="button" className="btn btn-outline-dark"> <FaCartShopping /> card (<span id="card">{cartCount}</span>)</button></Link>
        </div>
        </div>


        </div>




      </div>
    </nav>
  );
}

export default Header;

