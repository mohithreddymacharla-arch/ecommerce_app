import { useState } from "react";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 79999,
      image:
        "https://images.unsplash.com/photo-1695048133142-1a20484d2569",
    },
    {
      id: 2,
      name: "MacBook Air",
      price: 109999,
      image:
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
    },
    {
      id: 3,
      name: "Samsung S24",
      price: 69999,
      image:
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf",
    },
    {
      id: 4,
      name: "Sony Headphones",
      price: 12999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="app">
      <nav className="navbar">
        <h1>Mohith Electronics</h1>

        <div className="cart">
          🛒 Cart ({cart.length})
        </div>
      </nav>

      <h2 className="title">Latest Electronic Devices</h2>

      <div className="products">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart-section">
        <h2>Cart Items</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <p>{item.name}</p>
              <p>₹{item.price}</p>
            </div>
          ))
        )}

        <h3>Total: ₹{total}</h3>

        <button className="checkout">
          Checkout
        </button>
      </div>
    </div>
  );
}

export default App;