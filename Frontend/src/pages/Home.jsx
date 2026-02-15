import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";

export default function Home({ addToCart }) {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setFeatured(res.data.slice(0, 3)))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="hero-inner">
          <h1>Simple & Modern Store</h1>
          <p className="muted">
            Quality products picked for you — fast, simple checkout.
          </p>
          <Link to="/products" className="btn">
            Shop products
          </Link>
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Featured products</h2>
        <div className="grid">
          {featured.map((p) => (
            <ProductCard key={p._id} product={p} onAdd={addToCart} />
          ))}
        </div>
      </section>
    </div>
  );
}
