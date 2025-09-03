import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";

export default function Shop() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        const normalized = data.map((c) =>
          typeof c === "string" ? { slug: c, name: c } : c
        );
        setCategories(normalized);
      });
  }, []);

  return (
    <div className="shop">
      <aside className="sidebar">
        <h3>Categories</h3>
        <ul>
          <li><Link to=".">All Products</Link></li>
          <li><Link to="mens">Mens</Link></li>
          <li><Link to="womens">Womens</Link></li>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link to={c.slug}>{c.name}</Link>
            </li>
          ))}
        </ul>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
