import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Success({ clearCart }) {
  const navigate = useNavigate();

  useEffect(() => {
    clearCart(); // 🔥 clear cart after order
  }, []);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>✅ Order Placed Successfully!</h1>
      <p>Thank you for shopping 🛍️</p>

      <button onClick={() => navigate("/")}>
        Go to Home
      </button>
    </div>
  );
}

export default Success;