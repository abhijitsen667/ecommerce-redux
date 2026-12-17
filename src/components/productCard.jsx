import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "12px",
      padding: "15px",
      background: "white",
      color: "#222"
    }}>
      <Link to={`/product/${product.id}`} style={{ color: "inherit", textDecoration: "none" }}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            width: "100%",
            height: "180px",
            objectFit: "contain"
          }}
        />

        <h4>{product.title}</h4>
      </Link>

      <p>⭐ {product.rating?.rate || "N/A"}</p>

      <h3>${product.price}</h3>

      <button
        onClick={() => dispatch(addToCart(product))}
        style={{
          width: "100%",
          padding: "10px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;