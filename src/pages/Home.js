import React, { useState,useEffect } from "react";
import Welcome from "../components/welcome";
import "../App.css";
import Product from "../components/product";
import { element } from "../models/elementdata";

import api from "../api/api";


function Home({ onAddToCart }) {

  const [type, setType] = useState("All");
  // const filteredElements =
  //   type === "All" ? element : element.filter((item) => item.type === type);
  const [products, setProducts] = useState([]);

useEffect(() => {
  const fetchProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };
  fetchProducts();
}, []);

const filteredElements =
  type === "All"
    ? products
    : products.filter((item) => item.type === type);

  return ( 
   <div className="home">
   <Welcome/>

   <div className="container mt-4">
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
              <Product key={item._id} id={item._id} img={item.img} name={item.name} description={item.description} cost={item.cost} onAddToCart={onAddToCart}/>
            ))
            
            }
          </div>
        </div>
      </div>


   </div>  

   </div>
   );
}

export default Home;