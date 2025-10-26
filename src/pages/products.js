import React, { useState } from "react";
import "../App.css";
import { element } from "../models/elementdata";
import Product from "../components/product";

function Products({ onAddToCart }) {
      const [type, setType] = useState("All");
      const filteredElements =
        type === "All" ? element : element.filter((item) => item.type === type);
  return ( 
  
   <div className="products container pt-5 mt-5">
      <h2 className="text-center">Latest Products</h2>
      <hr></hr>
      <div className="mx-auto w-50 py-5">
          <button
            type="button"
            className="btn btn-outline-dark mx-2"
            onClick={() => setType("All")}
          >
            All
          </button>

          <button
            type="button"
            className="btn btn-outline-dark mx-2"
            onClick={() => setType("Men's clothing")}
          >
            Men’s clothing
          </button>

          <button
            type="button"
            className="btn btn-outline-dark mx-2"
            onClick={() => setType("Women's clothing")}
          >
            Women’s clothing
          </button>

          <button
            type="button"
            className="btn btn-outline-dark mx-2"
            onClick={() => setType("Jewelry")}
          >
            Jewelery
          </button>

          <button
            type="button"
            className="btn btn-outline-dark mx-2"
            onClick={() => setType("Electronics")}
          >
            Electronics
          </button>
      </div> 



      <div className="main-cards mt-5">
        <div className="main-cards-container w-90 mx-auto">
          <div className="row d-flex justify-content-between">
            {
            
              filteredElements.map((item, index) => (
              <Product key={index} id={item.id} img={item.img} name={item.name} description={item.description} cost={item.cost} onAddToCart={onAddToCart} />
            ))
            
            }
          </div>
        </div>
      </div>


   </div>  
   );
}

export default Products;