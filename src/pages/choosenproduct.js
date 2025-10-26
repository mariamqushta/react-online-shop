import React from "react";
import { useParams, Link } from "react-router-dom";
import { FaStar } from "react-icons/fa6";
import { element } from "../models/elementdata";
import "../App.css";

function Choosenproduct({ onAddToCart }) {
  const { id } = useParams();
  const product = element.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="container pt-5 mt-5 text-center">
        <h2>Product not found 😕</h2>
        <Link to="/" className="btn btn-dark mt-3">Back to Home</Link>
      </div>
    );
  }

  // Get related products (same type, exclude current)
  const related = element.filter(
    (item) => item.type === product.type && item.id !== product.id
  );

  // Duplicate items for smooth looping effect
  const looped = [...related, ...related];

  return (
    <div className="container pt-5 mt-5">
      <div className="row">
        <div className="col-md-6">
          <img src={product.img} alt={product.name} className="img-fluid rounded-3" />
        </div>
        <div className="col-md-6">
          <h3 className="text-secondary">{product.type}</h3>
          <h2 className="my-3">{product.name}</h2>
          <p><FaStar /> {product.rate}</p>
          <h3>${product.cost}</h3>
          <p className="fs-3">{product.description2}</p>
          <button
            className="btn btn-dark mt-3 mx-1"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
          <Link to="/cart" className="btn btn-outline-dark mt-3">
            Go to Cart
          </Link>
        </div>
      </div>

      <hr className="my-5" />

      <h3 className="mb-4">You may also like</h3>

      {/* Continuous sliding section */}
      <div className="related-container">
        <div className="related-slider">
          {looped.map((item, index) => (
            <div key={index} className="related-card text-center shadow-sm">
              <img
                src={item.img}
                alt={item.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h6>{item.name}</h6>
                <p className="text-muted">${item.cost}</p>
                <div className="d-flex justify-content-center gap-2">
                <button type="button" className="btn btn-dark mx-1">
                <Link to={`/choosenproduct/${id}`} className="text-light text-decoration-none" >Buy Now</Link> 
                </button>
                  <button
                    className="btn btn-dark btn-sm"
                    onClick={() => onAddToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Choosenproduct;
