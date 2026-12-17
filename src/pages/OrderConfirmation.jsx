import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function OrderConfirmation() {
  const orders = useSelector((state) => state.orders.orders);
  const latestOrder = orders[0];

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1 style={{ color: "green" }}>Order Placed Successfully! 🎉</h1>

      {latestOrder ? (
        <>
          <h2>Thank you for shopping!</h2>
          <p>Order ID: {latestOrder.id}</p>
          <p>Status: {latestOrder.status}</p>
          <h2>Total: ${latestOrder.total.toFixed(2)}</h2>
        </>
      ) : (
        <p>No recent order found.</p>
      )}

      <Link to="/">Continue Shopping</Link>
    </div>
  );
}

export default OrderConfirmation;