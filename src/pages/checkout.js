import React from "react";
import { Link } from "react-router-dom";

function Checkout({ cart, setCart }) {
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
   <h2 className="text-center h1">Checkout</h2>
    <hr></hr>
   <div className="d-flex row">
    <div className="col-9">
       
      <div className="cartproduct container border border-1 rounded-4 p-0">
      <div className="w-100 bg-body-secondary rounded-top-4 p-2 ">
        <h2>Billing address</h2>
      </div>
       <form className="p-3">
         <div className="d-flex justify-content-around"> 
                <div className="p-2 w-100">
                        <h4 className="my-4">First Name</h4>
                        <input
                            className="p-2 w-100"
                        />
                </div>
                <div className="p-2 w-100">
                        <h4 className="my-4">Last Name</h4>
                        <input
                            className="p-2 w-100"
                        />
                </div>
         </div>
         <div className="p-2 w-100">
                <h4 className="my-4">Email</h4>
                <input
                    className="p-2 w-100"
                    type="email"
                    placeholder="you@example.com"
                />
                <h4 className="my-4">Address</h4>
                <input
                    className="p-2 w-100"
                    placeholder="1234 main st"
                />
                <h4 className="my-4">Address 2 (Optional)</h4>
                <input
                    className="p-2 w-100"
                    placeholder="Apartment or suite"
                />
          </div>

         <div className="d-flex justify-content-around"> 
                <div className="p-2 w-100">
                        <h4 className="my-4">Country</h4>
                        <select className="p-2 w-100" >
                        <option>choose...</option>
                        </select>
                </div>
                <div className="p-2 w-100">
                        <h4 className="my-4">State</h4>
                        <select className="p-2 w-100" >
                        <option>choose...</option>
                        </select>
                </div>
                <div className="p-2 w-100">
                        <h4 className="my-4">Zip</h4>
                        <input
                            className="p-2 w-100"
                            
                        />
                </div>
         </div>
         <hr></hr>
         <h3>Payment</h3>
                  <div className="d-flex justify-content-around"> 
                <div className="p-2 w-100">
                        <h4 className="my-4">Name on card</h4>
                        <input
                            className="p-2 w-100"
                        />
                        <p className="text-secondary">full name as displayed on card</p>
                </div>
                <div className="p-2 w-100">
                        <h4 className="my-4">Credit card number</h4>
                        <input
                            className="p-2 w-100"
                        />
                </div>
             </div>

            <div className="d-flex justify-content-around w-50"> 
                <div className="p-2 w-100">
                        <h4 className="my-4">Expiration</h4>
                        <input
                            className="p-2 w-100"
                        />
                </div>
                <div className="p-2 w-100">
                        <h4 className="my-4">CVV</h4>
                        <input
                            className="p-2 w-100"
                        />
                </div>
             </div>
             <hr></hr>
          <div class="d-grid gap-2">
            <button class="btn btn-primary" type="button">continue to checkout</button>
            </div>
       </form>
      </div>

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
       
      </div>
    </div>

   </div>
   </div>


  );
}

export default Checkout;