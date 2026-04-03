import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";

import "./App.css";

function App() {

  // 💾 Load cart
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [darkMode, setDarkMode] = useState(false);

  // 💾 Save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // 🛒 Add to cart (with quantity)
  const addToCart = (item) => {
    const existingItem = cart.find((p) => p.id === item.id);

    if (existingItem) {
      setCart(
        cart.map((p) =>
          p.id === item.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // ➖ Remove (decrease quantity)
  const removeFromCart = (id) => {
    const existingItem = cart.find((p) => p.id === id);

    if (existingItem.quantity === 1) {
      setCart(cart.filter((p) => p.id !== id));
    } else {
      setCart(
        cart.map((p) =>
          p.id === id
            ? { ...p, quantity: p.quantity - 1 }
            : p
        )
      );
    }
  };

  // 🗑️ Clear cart (after order)
  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <div className={darkMode ? "app dark" : "app"}>

        <h1>🛍️ My Store</h1>

        {/* 🌙 Dark Mode */}
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* 🧭 Navbar */}
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/cart">
            Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </Link>
        </nav>

        {/* 📄 Routes */}
        <Routes>

          <Route
            path="/"
            element={<Home addToCart={addToCart} />}
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
              />
            }
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          {/* ✅ SUCCESS PAGE WITH CLEAR CART */}
          <Route
            path="/success"
            element={<Success clearCart={clearCart} />}
          />

        </Routes>

      </div>
    </Router>
  );
}

export default App;