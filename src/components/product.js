import {React}from "react";
import "../App.css";
import { Link  } from 'react-router-dom';

function Product({ id: _id, img, name, description, cost, onAddToCart }) {

 
const item = { id: _id, img, name, description, cost };
  

  return (
    <div className="card p-1 my-2 " style={{ width: "18rem" }}>
      <img src={img} className="card-img-top w-100 h-50" alt={name} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{description}</p>
        <hr />
        <p className="card-text text-center">${cost}</p>
        <hr />
        <div className="mx-auto" >
          <button type="button" className="btn btn-dark mx-1">
           <Link to={`/choosenproduct/${_id}`} className="text-light text-decoration-none" >Buy Now</Link> 
          </button>
          <button type="button" className="btn btn-dark mx-1" onClick={() => onAddToCart(item)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;
