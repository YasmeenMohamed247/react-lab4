import { NavLink } from "react-router-dom";

export default function Navbar() {
  const active = ({ isActive }) => (isActive ? "active" : "");

  return (
    <nav className="navbar">
      <h1 className="logo">🛍️ MyShop</h1>
      <div className="links">
        <NavLink className={active} to="/">Home</NavLink>
        <NavLink className={active} to="/about">About</NavLink>
        <NavLink className={active} to="/shop">Shop</NavLink>
      </div>
    </nav>
  );
}
