import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <nav className="navbar navbar-light bg-light mt-2 footer">
      <div className="container ">
        <h3 className=" mx-auto">
          SEF Academy{" "}
          <Link to="#" className="text-dark">
            Mariam Qushta
          </Link>
        </h3>
      </div>
    </nav>
  );
}

export default Footer;
