import React, { useState } from "react";
import api from "../api/api";


function Admin() {
  const [name, setName] = useState("");
  const [img, setImg] = useState("");
  const [description, setDescription] = useState("");
  const [description2, setDescription2] = useState("");
  const [cost, setCost] = useState("");
  const [rate, setrate] = useState("");
  const [type, setType] = useState("Men's clothing"); // default category

  const handleAddProduct = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  try {
    const res = await api.post(
      "/products/add",
      {
        name,
        type,
        img,
        cost: Number(cost),
        rate: Number(rate),
        description,
        description2
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Product added successfully!");
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Failed to add product");
  }
};


  return (
    <div className="container mt-5 pt-5">
      <h2 className="text-center">Admin Panel – Add Product</h2>

      <form className="mt-4 w-50 mx-auto" onSubmit={handleAddProduct}>

        <label>Product Name</label>
        <input
          type="text"
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Image URL</label>
        <input
          type="text"
          className="form-control mb-3"
          value={img}
          onChange={(e) => setImg(e.target.value)}
          required
        />

        <label>short Description</label>
        <textarea
          className="form-control mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <label>Description in details</label>
        <textarea
          className="form-control mb-3"
          value={description2}
          onChange={(e) => setDescription2(e.target.value)}
          required
        />

        <label>Cost</label>
        <input
          type="number"
          className="form-control mb-3"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          required
        />

        <label>Category</label>
        <select
          className="form-control mb-3"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>Men's clothing</option>
          <option>Women's clothing</option>
          <option>Jewelry</option>
          <option>Electronics</option>
        </select>

        <button className="btn btn-dark w-100">Add Product</button>
      </form>
    </div>
  );
}

export default Admin;
