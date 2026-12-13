import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Redesigned Hero section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-left">
            <div className="hero-badge">
              <i className="fas fa-bolt"></i> ⚡ Ultra-Fast 30 Min Delivery
            </div>
            <h1 className="hero-title">
              Delicious Food, <br />
              <span className="text-highlight">Delivered Fresh</span> to You
            </h1>
            <p className="hero-description">
              Order from our curated selection of mouth-watering artisanal pizzas, juicy burgers, and toasted sandwiches prepared by expert chefs.
            </p>

            <div className="hero-actions">
              <Link to="/menu" className="btn-primary hero-btn">
                <span>Explore Full Menu</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
              <a href="#categories" className="btn-secondary hero-btn-secondary">
                <span>View Categories</span>
              </a>
            </div>

            <div className="hero-trust-badges">
              <div className="trust-item">
                <i className="fas fa-star trust-icon"></i>
                <div>
                  <strong>4.8 / 5.0</strong>
                  <span>Top Rated Food</span>
                </div>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <i className="fas fa-leaf trust-icon green"></i>
                <div>
                  <strong>100% Fresh</strong>
                  <span>Quality Ingredients</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-wrapper">
              <div className="hero-image-card">
                <img
                  src={process.env.PUBLIC_URL + "/img/category/pizza.jpg"}
                  onError={(e) => {
                    e.target.src = process.env.PUBLIC_URL + "/img/food/p1.jpg";
                  }}
                  alt="Artisanal Pizza"
                  className="main-hero-img"
                />
              </div>
              {/* Floating micro-badges */}
              <div className="floating-card badge-top-right">
                <div className="floating-icon orange"><i className="fas fa-motorcycle"></i></div>
                <div>
                  <div className="floating-title">Express Delivery</div>
                  <div className="floating-sub">30 Mins or Free</div>
                </div>
              </div>

              <div className="floating-card badge-bottom-left">
                <div className="floating-icon green"><i className="fas fa-fire"></i></div>
                <div>
                  <div className="floating-title">Hot & Fresh</div>
                  <div className="floating-sub">Straight from oven</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="categories-section" id="categories">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Food Categories</span>
            <h2 className="section-title">Popular Categories</h2>
            <p className="section-desc">Explore our top food categories crafted for your cravings</p>
          </div>

          <div className="category-grid">
            <div className="category-card">
              <Link to="/menu#pizza">
                <div className="category-img-wrapper">
                  <img
                    src={process.env.PUBLIC_URL + "/img/category/pizza.jpg"}
                    onError={(e) => {
                      e.target.src = process.env.PUBLIC_URL + "/img/food/p1.jpg";
                    }}
                    alt="Pizzas"
                  />
                  <span className="category-tag">6 Items</span>
                </div>
                <div className="category-info">
                  <h3>Cheesy Pizzas</h3>
                  <p>Hand-tossed with fresh toppings</p>
                  <span className="category-link-text">Browse Pizza <i className="fas fa-chevron-right"></i></span>
                </div>
              </Link>
            </div>

            <div className="category-card">
              <Link to="/menu#burger">
                <div className="category-img-wrapper">
                  <img
                    src={process.env.PUBLIC_URL + "/img/category/burger.jpg"}
                    onError={(e) => {
                      e.target.src = process.env.PUBLIC_URL + "/img/food/b1.jpg";
                    }}
                    alt="Burgers"
                  />
                  <span className="category-tag">6 Items</span>
                </div>
                <div className="category-info">
                  <h3>Juicy Burgers</h3>
                  <p>Loaded patties & special sauces</p>
                  <span className="category-link-text">Browse Burgers <i className="fas fa-chevron-right"></i></span>
                </div>
              </Link>
            </div>

            <div className="category-card">
              <Link to="/menu#sandwich">
                <div className="category-img-wrapper">
                  <img
                    src={process.env.PUBLIC_URL + "/img/category/sandwich.jpg"}
                    onError={(e) => {
                      e.target.src = process.env.PUBLIC_URL + "/img/food/s1.jpg";
                    }}
                    alt="Sandwiches"
                  />
                  <span className="category-tag">6 Items</span>
                </div>
                <div className="category-info">
                  <h3>Toasted Sandwiches</h3>
                  <p>Triple-decker grilled goodness</p>
                  <span className="category-link-text">Browse Sandwiches <i className="fas fa-chevron-right"></i></span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;