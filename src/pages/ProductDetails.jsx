import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector(
    (state) => state.products.entities[id]
  );

  const loading = useSelector(
    (state) => state.products.loading
  );

  if (loading) return <h2>Loading product...</h2>;

  if (!product) return <h2>Product not found!</h2>;

  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "40px",
        flexWrap: "wrap",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "300px",
          height: "350px",
          objectFit: "contain",
        }}
      />

      <div style={{ maxWidth: "500px" }}>
        <h1>{product.title}</h1>
        <p>Category: {product.category}</p>
        <h2>${product.price}</h2>
        <p>⭐ {product.rating?.rate} / 5</p>
        <p>{product.description}</p>

        <button
          onClick={() => dispatch(addToCart(product))}
          style={{
            padding: "12px 25px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;