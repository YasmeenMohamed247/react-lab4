import ProductCard from "./ProductCard";

export default function ProductsGrid({ products, loading, error }) {
  if (loading) return <p>Loading products…</p>;
  if (error) return <p className="error">{error}</p>;
  if (!products?.length) return <p>No products found.</p>;

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
