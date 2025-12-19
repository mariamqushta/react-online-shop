import {React}from "react";
import "../App.css";

function Cartproduct({ cart, setCart }) {



const handleIncrease = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleDecrease = (id) => {
    const updatedCart = cart
      .map((item) =>
        item._id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0); 

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };


  return (
     <div className="cartproduct container border border-1 rounded-4 p-0">
      <div className="w-100 bg-body-secondary rounded-top-4 p-2 ">
        <h2>Item List</h2>
      </div>
      
      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        cart.map((item, index) => (
          <div key={item._id || index} className="d-flex row p-2">
            <img src={item.img} className="col-3" style={{height:"200px"}} alt={item.name}/>
            <h3 className="mt-5 col-6">{item.name}</h3>
            <div className=" col-3">
             <span className="p-5 fs-3" style={{pointer:"carousel"}} onClick={()=> handleDecrease(item._id)}>-</span>
             <span>{item.quantity}</span>
             <span className="p-5 fs-3" style={{pointer:"carousel"}} onClick={()=> handleIncrease(item._id)}>+</span>
             <p className="p-4 w-75 mx-auto fs-5"> {item.quantity} x ${item.cost}</p>
            </div>
          <hr></hr>
          </div>
         
        ))
            
      )}
    </div>
  );
}

export default Cartproduct;