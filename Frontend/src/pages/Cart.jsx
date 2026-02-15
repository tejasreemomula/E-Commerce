import React from "react";
import { Link } from "react-router-dom";

export default function Cart({ cart, clearCart }) {
  const total = cart.reduce((s, p) => s + (p.price || 0), 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>
          Your cart is empty — <Link to="/">browse products</Link>
        </p>
      ) : (
        <div>
          <ul className="cart-list">
            {cart.map((p, i) => (
              <li key={i} className="cart-item">
                <img
                  src={p.image || "https://via.placeholder.com/80"}
                  alt={p.name}
                />
                <div>
                  <strong>{p.name}</strong>
                  <div>${p.price}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <div>
              Total: <strong>${total.toFixed(2)}</strong>
            </div>
            <div>
              <Link to="/checkout" className="btn">
                Checkout
              </Link>
              <button className="btn alt" onClick={clearCart}>
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
