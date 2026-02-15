import React, { useState } from "react";

export default function Checkout({ cart, clearCart }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app you'd call a payments/order endpoint.
    setSubmitted(true);
    clearCart();
  };

  const total = cart.reduce((s, p) => s + (p.price || 0), 0);

  return (
    <div>
      <h2>Checkout</h2>
      {submitted ? (
        <div className="success">Order placed! Thank you.</div>
      ) : (
        <div className="checkout">
          <div className="summary">
            <h3>Order summary</h3>
            <div>Items: {cart.length}</div>
            <div>Total: ${total.toFixed(2)}</div>
          </div>
          <form onSubmit={handleSubmit} className="checkout-form">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              required
            />
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Shipping address"
              required
            />
            <button className="btn" type="submit">
              Place order
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
