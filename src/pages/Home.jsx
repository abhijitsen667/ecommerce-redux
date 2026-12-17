import { useSelector } from "react-redux";
import { useState } from "react";
import ProductCard from "../components/productCard";

function Home() {
  const { ids, entities, loading, error } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const products = ids
    .map((id) => entities[id])
    .filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || product.category === category;

      return matchesSearch && matchesCategory;
    });

  if (sort === "low") {
    products.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    products.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    products.sort((a, b) => b.rating.rate - a.rating.rate);
  }

  const categories = [
    "all",
    ...new Set(ids.map((id) => entities[id]?.category).filter(Boolean))
  ];

  if (loading) return <h2>Loading Products...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div style={{ padding: "25px" }}>
      <h1>Explore Products 🛍️</h1>

      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "12px", width: "250px", marginRight: "10px" }}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "12px", marginRight: "10px" }}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat.toUpperCase()}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        style={{ padding: "12px" }}
      >
        <option value="default">Default Sorting</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>

      <h3>{products.length} Products Found</h3>

      {products.length === 0 && <p>No products found.</p>}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px"
      }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;