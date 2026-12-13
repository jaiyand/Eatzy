import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

function Header({ cartCount }) {
  //user state
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  //load user on refresh
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  //logout function
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-container">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <div className="logo-icon-wrapper">
            <img src="/img/logo.png" alt="Eatzy Logo" className="logo-img" />
          </div>
          <span className="brand-name">Eatzy</span>
        </Link>

        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </button>

        <nav className={`nav-menu ${menuOpen ? "nav-active" : ""}`}>
          <ul className="nav-links">
            <li>
              <NavLink to="/" onClick={closeMenu} className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
                <i className="fas fa-home nav-icon"></i> Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/menu" onClick={closeMenu} className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
                <i className="fas fa-utensils nav-icon"></i> Menu
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
                <i className="fas fa-envelope nav-icon"></i> Contact
              </NavLink>
            </li>

            {/* Cart with item count */}
            <li>
              <NavLink to="/cart" onClick={closeMenu} className={({ isActive }) => (isActive ? "nav-item cart-link active" : "nav-item cart-link")}>
                <i className="fas fa-shopping-bag nav-icon"></i>
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </NavLink>
            </li>

            {/* Sign In / Active User */}
            {user ? (
              <li className="nav-user-wrapper">
                <div className="user-pill">
                  <i className="fas fa-user-circle user-avatar"></i>
                  <span className="user-phone">{user.phone}</span>
                </div>
                <button
                  className="logout-btn"
                  onClick={() => {
                    handleLogout();
                    closeMenu();
                  }}
                  title="Logout"
                >
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </li>
            ) : (
              <li>
                <Link to="/signin" onClick={closeMenu} className="btn-signin-nav">
                  <i className="fas fa-user"></i> Sign In
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
