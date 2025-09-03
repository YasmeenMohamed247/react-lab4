import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <div className="card-body">
        <h4>{product.title}</h4>
        <p className="price">${product.price}</p>
        <Link className="btn" to={`/shop/product/${product.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}
