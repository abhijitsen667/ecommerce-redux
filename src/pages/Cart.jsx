import { useDispatch, useSelector } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cartSlice";

import {
  selectCartSubtotal,
  selectCartDiscount,
  selectCartTax,
  selectCartTotal,
} from "../selectors/cartSelectors";

import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);

  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Shopping Cart 🛒</h1>

      {items.length === 0 ? (
        <>
          <h2>Your cart is empty!</h2>
          <Link to="/">Continue Shopping</Link>
        </>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "center",
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
                flexWrap: "wrap",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "contain",
                }}
              />

              <div style={{ flex: 1 }}>
                <h3>{item.title}</h3>
                <p>${item.price}</p>

                <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                  -
                </button>

                <strong style={{ margin: "10px" }}>
                  {item.quantity}
                </strong>

                <button onClick={() => dispatch(increaseQuantity(item.id))}>
                  +
                </button>

                <br />

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  style={{ marginTop: "10px", color: "red" }}
                >
                  Remove
                </button>
              </div>

              <h3>
                ${(item.price * item.quantity).toFixed(2)}
              </h3>
            </div>
          ))}

          <div style={{
            maxWidth: "400px",
            marginLeft: "auto",
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}>
            <h2>Price Details</h2>
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Discount: -${discount.toFixed(2)}</p>
            <p>Tax: ${tax.toFixed(2)}</p>
            <hr />
            <h2>Total: ${total.toFixed(2)}</h2>

            <button
              onClick={() => navigate("/checkout")}
              style={{
                width: "100%",
                padding: "12px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;