import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

function Navbar() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav style={{
      background: "#172554",
      color: "white",
      padding: "18px 25px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px"
    }}>
      <h2>ShopEasy 🛍️</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <Link to="/" style={{ color: "white" }}>Home</Link>
        <Link to="/cart" style={{ color: "white" }}>Cart ({cartCount})</Link>
        <Link to="/orders" style={{ color: "white" }}>Orders</Link>

        {user ? (
          <>
            <span>Hi, {user.username}</span>
            <button onClick={() => dispatch(logout())}>Logout</button>
          </>
        ) : (
          <Link to="/login" style={{ color: "white" }}>Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;