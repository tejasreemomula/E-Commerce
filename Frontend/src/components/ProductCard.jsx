import React from "react";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img
        src={product.image || "https://via.placeholder.com/220"}
        alt={product.name}
      />
      <h3>{product.name}</h3>
      <p className="price">₹{product.price}</p>
      <p className="desc">{product.description}</p>
      <button className="btn" onClick={() => onAdd(product)}>
        Add to cart
      </button>
    </div>
  );
}
