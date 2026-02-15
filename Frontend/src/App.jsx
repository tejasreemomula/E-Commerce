import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Header from "./components/Header";
import api from "./api";

export default function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const data = localStorage.getItem("user");
      // ignore explicit "undefined" string or bad JSON
      if (data && data !== "undefined") {
        setUser(JSON.parse(data));
      }
    } catch (err) {
      console.warn("Failed to parse user from localStorage", err);
      localStorage.removeItem("user");
    }
  }, []);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const clearCart = () => setCart([]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    api.post("/auth/logout");
    navigate("/");
  };

  return (
    <div className="app">
      <Header user={user} cartCount={cart.length} onLogout={handleLogout} />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <Home addToCart={addToCart} />
              ) : (
                <Login onLogin={setUser} />
              )
            }
          />
          <Route
            path="/products"
            element={<Products addToCart={addToCart} />}
          />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/signup" element={<Signup onSignup={setUser} />} />
          <Route
            path="/cart"
            element={<Cart cart={cart} clearCart={clearCart} />}
          />
          <Route
            path="/checkout"
            element={<Checkout cart={cart} clearCart={clearCart} />}
          />
        </Routes>
      </main>
    </div>
  );
}
