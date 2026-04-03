import React from "react";
import { useNavigate } from "react-router-dom";

function Cart({ cart, addToCart, removeFromCart }) {
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>

      <div className="cart-layout">
        {/* LEFT - Items */}
        <div className="cart-items">
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-card">
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className="qty">
                    <button onClick={() => removeFromCart(item.id)}>➖</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => addToCart(item)}>➕</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT - Summary */}
        <div className="cart-summary">
          <h3>Subtotal ({cart.length} items)</h3>
          <h2>₹{total}</h2>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;