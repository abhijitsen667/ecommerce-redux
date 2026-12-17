import { useSelector } from "react-redux";

function Orders() {
  const orders = useSelector((state) => state.orders.orders);

  return (
    <div style={{ padding: "30px" }}>
      <h1>My Orders 📦</h1>

      {orders.length === 0 ? (
        <h3>No orders placed yet.</h3>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "15px",
            }}
          >
            <h3>Order #{order.id}</h3>
            <p>Date: {order.date}</p>
            <p>Status: {order.status}</p>
            <p>Products: {order.items.length}</p>
            <h3>Total: ${order.total.toFixed(2)}</h3>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;