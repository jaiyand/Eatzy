import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand-section">
            <div className="footer-logo">
              <img src="/img/logo.png" alt="Eatzy Logo" />
              <span>Eatzy</span>
            </div>
            <p className="footer-tagline">
              Your favorite food partner. Serving happiness, artisanal pizzas, juicy burgers, and crispy sandwiches on every plate.
            </p>

            <div className="social-links">
              <a href="#facebook" aria-label="Facebook" className="social-icon">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#instagram" aria-label="Instagram" className="social-icon">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#twitter" aria-label="Twitter" className="social-icon">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#linkedin" aria-label="LinkedIn" className="social-icon">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div className="footer-links-section">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/menu">Our Menu</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/signin">Sign In</Link>
              </li>
            </ul>
          </div>

          <div className="footer-links-section">
            <h3>Categories</h3>
            <ul>
              <li>
                <Link to="/menu#pizza">Cheesy Pizzas</Link>
              </li>
              <li>
                <Link to="/menu#burger">Juicy Burgers</Link>
              </li>
              <li>
                <Link to="/menu#sandwich">Toasted Sandwiches</Link>
              </li>
            </ul>
          </div>

          <div className="footer-contact-section">
            <h3>Contact Us</h3>
            <p className="contact-item">
              <i className="fas fa-map-marker-alt"></i> Thillainagar, Trichy
            </p>
            <p className="contact-item">
              <i className="fas fa-phone-alt"></i> +91 8825613114
            </p>
            <p className="contact-item">
              <i className="fas fa-envelope"></i> support@eatzy.com
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2004-2026 Eatzy Food Technologies Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
