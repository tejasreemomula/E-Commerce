const axios = require("axios");

const products = [
  {
    name: "Comfort Sneakers",
    price: 69.99,
    description: "Comfortable everyday shoes",
    image: "https://via.placeholder.com/400x300?text=Shoes",
  },
  {
    name: "Classic Watch",
    price: 129.99,
    description: "Stylish analog watch",
    image: "https://via.placeholder.com/400x300?text=Watch",
  },
  {
    name: "Wireless Headphones",
    price: 89.99,
    description: "Noise-cancelling headphones",
    image: "https://via.placeholder.com/400x300?text=Headphones",
  },
];

async function seed() {
  for (const p of products) {
    try {
      const res = await axios.post("http://localhost:3000/api/products", p);
      console.log("Created:", res.data.name);
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
    }
  }
}

seed();
