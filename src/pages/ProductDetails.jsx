import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading…</p>;

  return (
    <section className="product-details">
      <Link to={-1}>&larr; Back</Link>
      <div className="details-grid">
        <img src={product.thumbnail} alt={product.title} />
        <div>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p><b>Price:</b> ${product.price}</p>
          <p><b>Rating:</b> ⭐ {product.rating}</p>
        </div>
      </div>
    </section>
  );
}
