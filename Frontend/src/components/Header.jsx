import React from "react";
import { Link } from "react-router-dom";

export default function Header({ user, cartCount, onLogout }) {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">Store</Link>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        {user ? (
          <>
            <span className="username">{user.name}</span>
            <button className="btn" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </nav>
    </header>
  );
}
