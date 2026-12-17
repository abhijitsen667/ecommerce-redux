import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { placeOrder } from "../features/ordersSlice";
import { clearCart } from "../features/cartSlice";

import {
  selectCartSubtotal,
  selectCartDiscount,
  selectCartTax,
  selectCartTotal,
} from "../selectors/cartSelectors";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);

  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleCheckout = (e) => {
    e.preventDefault();

    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    dispatch(
      placeOrder({
        items: items,
        subtotal,
        discount,
        tax,
        total,
        customer: { name, phone, address },
      })
    );

    dispatch(clearCart());

    navigate("/order-confirmation");
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h1>Checkout 💳</h1>

      <h3>Order Total: ${total.toFixed(2)}</h3>

      <form onSubmit={handleCheckout}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={{ width: "100%", padding: "12px", marginBottom: "15px" }}
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            minHeight: "100px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "14px",
            background: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;