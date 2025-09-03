import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductsGrid from "../components/ProductsGrid";

export default function CategoryProducts() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, [category]);

  return (
    <section>
      <h2>Category: {category}</h2>
      <ProductsGrid products={products} loading={loading} />
    </section>
  );
}
