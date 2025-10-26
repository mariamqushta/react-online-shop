import React from "react";
import Cartproduct from "../components/cartproducts";
import { Link  } from 'react-router-dom';

function Cart({ cart, setCart }) {
    const totalPrice = cart.reduce((acc, item) => {
    const itemTotal = Number(item.price || item.cost) * (item.quantity || 1);
    return acc + itemTotal;
  }, 0);
   const Product=cart.reduce((acc, item)=>{
     const product = Number(item.quantity || 1);
    return acc + product;
   }, 0)

   const shipping =30
   const finalprice=totalPrice+shipping
  return (
   <div className="cart container pt-5 mt-5">
   <h2 className="text-center h1">Cart</h2>
    <hr></hr>
   <div className="d-flex row">
    <div className="col-9">
       <Cartproduct cart={cart} setCart={setCart}/>
    </div>

    <div className="col-3">
        <div className="cartproduct container border border-1 rounded-4 p-0">
      <div className="w-100 bg-body-secondary rounded-top-4 p-2 ">
        <h2>Order summary</h2>
      </div>
      <div className="d-flex justify-content-between p-2 " > 
      <div>products({Product})</div>
      <div>${totalPrice.toFixed(0)}</div>

      </div>
      <div className="d-flex justify-content-between p-2">
        <div>shipping</div>
         <div>$30</div>
      </div>
      <div className="d-flex justify-content-between p-2">
        <div><b>Total amount</b></div>
        <div><b>${finalprice.toFixed(0)}</b></div>
      </div>
       <div className="d-grid gap-2 mx-auto p-2">
           <button className="btn btn-dark" type="button"><Link to="/checkout" className="text-light text-decoration-none" >Go to checkout</Link></button>
       </div>
      </div>
    </div>

   </div>
   </div>
  );
}

export default Cart;
