import React from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const handleOrder = () => {
    navigate("/success");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>💳 Checkout</h2>

      <input placeholder="Name" /><br /><br />
      <input placeholder="Address" /><br /><br />
      <input placeholder="Phone" /><br /><br />

      <button onClick={handleOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;