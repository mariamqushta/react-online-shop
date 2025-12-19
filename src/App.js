import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/register";
import Products from "./pages/products";
import Footer from "./components/footer";
import Contact from "./pages/contact";
import Choosenproduct from "./pages/choosenproduct";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/about";
import Admin from "./pages/admin";
import Cart from "./pages/cart";
import Checkout from "./pages/checkout";

function App() {
  const [cart, setCart] = useState(() => {
  const saved = localStorage.getItem("cart");
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
});
const handleAddToCart = (item) => {
  const existingItem = cart.find(cartItem => cartItem._id === (item._id || item.id));

  let newCart;
  if (existingItem) {
    newCart = cart.map((cartItem) =>
      cartItem._id === (item._id || item.id)
        ? { ...cartItem, quantity: cartItem.quantity + 1 }
        : cartItem
    );
  } else {
    newCart = [
      ...cart,
      { ...item, quantity: 1, cost: Number(item.cost), _id: item._id || item.id }
    ];
  }

  setCart(newCart);
  localStorage.setItem("cart", JSON.stringify(newCart));
  alert(`${item.name} added to cart!`);
};


// const handleAddToCart = (item) => {
//   const existingItem = cart.find(cartItem => cartItem._id === item._id);


//   let newCart;
//   if (existingItem) {
//     // If the item exists, increase its quantity
//     newCart = cart.map((cartItem) =>
//       cartItem._id === item._id
//         ? { ...cartItem, quantity: cartItem.quantity + 1 }
//         : cartItem
//     );
//   } else {
//     // Otherwise, add the new item with quantity 1
//     newCart = [
//   ...cart,
//   { ...item, quantity: 1, cost: Number(item.cost), _id: item._id }
// ];

//   }

//   setCart(newCart);
//   localStorage.setItem("cart", JSON.stringify(newCart));
//   alert(`${item.name} added to cart!`);
// };

  return (
    <BrowserRouter>
      <Header cartCount={cart.length||0} />
      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
        <Route path="/choosenproduct/:id" element={<Choosenproduct onAddToCart={handleAddToCart}/>} />
        <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
