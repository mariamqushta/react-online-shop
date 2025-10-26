import React from "react";
import "../App.css";

function About() {
  
    const types=[
        {type:"Men’s clothing", img:"Young blonde man doing shopping in a store _ Premium Photo.jpg"},
        {type:"Women’s clothing", img:"Chi Siamo.jpg"},
        {type:"Jewelery", img:"58d09829-fef2-4110-8dc1-5c68748790ea.jpg"},
        {type:"Electronics", img:"Exploring the Major Components of Computer Hardware.jpg"},
    ]

  return (
    <div className="about container pt-5 mt-5">
     <h2 className="text-center">Latest Products</h2>
      <hr></hr>
      <div className="container text-center fs-6">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet
        consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      </div>
   
    <h2 className="text-center my-4">Latest Products</h2>
    <div>

   <div className="main-cards mt-5">
        <div className="main-cards-container w-90 mx-auto">
          <div className="row d-flex justify-content-between">
          {types.map((item, index) => (
              <div key={index} className="card my-4" style={{ width: "18rem",height:"250px" }}>
                <img src={item.img} className="card-img-top px-0 mx-0 w-100" style={{ width: "100%",height:"200px" }} alt={item.type} />
                <div className="card-body">
                  <h4 className="card-text text-center">{item.type}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>

    </div>
  );
}

export default About;