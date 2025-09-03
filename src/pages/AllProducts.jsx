import { useEffect, useState } from "react";
import ProductsGrid from "../components/ProductsGrid";

export default function AllProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  return (
    <section>
      <h2>🛒 All Products</h2>
      <ProductsGrid products={products} loading={loading} />
    </section>
  );
}
