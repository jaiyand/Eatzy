import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import FoodCard from "../components/FoodCard";
import foodData from "../data/foodData";

function Menu({ cartItems, addToCart, increaseQty, decreaseQty }) {
  const { hash } = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    if (!hash) return;
    const catId = hash.slice(1);
    const el = document.getElementById(catId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    if (["pizza", "burger", "sandwich"].includes(catId)) {
      setSelectedCategory(catId);
    }
  }, [hash]);

  // Filter food items based on category and search query
  const getFilteredItems = (catId) => {
    return foodData.filter((item) => {
      const matchesCategory = catId === "all" || item.category === catId;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  const handleCategoryFilter = (catId) => {
    setSelectedCategory(catId);
    if (catId !== "all") {
      const el = document.getElementById(catId);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const CategorySection = ({ id, title, icon }) => {
    const items = getFilteredItems(id);
    if (items.length === 0) return null;

    return (
      <div className="menu-category-section" id={id}>
        <div className="category-section-header">
          <h2 className="menu-category-title">
            <i className={`fas ${icon} category-icon`}></i> {title}
          </h2>
          <span className="category-item-count">{items.length} items</span>
        </div>

        <div className="food-grid">
          {items.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              cartItems={cartItems}
              addToCart={addToCart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          ))}
        </div>
      </div>
    );
  };

  const allFilteredItems = foodData.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="menu-page">
      <div className="container">
        <div className="menu-header-banner">
          <h1>Our Artisanal Menu</h1>
          <p>Explore our fresh, delicious dishes made to order</p>

          {/* Search Bar */}
          <div className="menu-search-wrapper">
            <i className="fas fa-search search-icon"></i>
            <input
              type="text"
              placeholder="Search pizzas, burgers, sandwiches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="menu-search-input"
            />
            {searchQuery && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="category-filter-tabs">
            <button
              className={`filter-tab ${selectedCategory === "all" ? "active" : ""}`}
              onClick={() => handleCategoryFilter("all")}
            >
              <i className="fas fa-border-all"></i> All Items
            </button>
            <button
              className={`filter-tab ${selectedCategory === "pizza" ? "active" : ""}`}
              onClick={() => handleCategoryFilter("pizza")}
            >
              <i className="fas fa-pizza-slice"></i> Pizzas
            </button>
            <button
              className={`filter-tab ${selectedCategory === "burger" ? "active" : ""}`}
              onClick={() => handleCategoryFilter("burger")}
            >
              <i className="fas fa-hamburger"></i> Burgers
            </button>
            <button
              className={`filter-tab ${selectedCategory === "sandwich" ? "active" : ""}`}
              onClick={() => handleCategoryFilter("sandwich")}
            >
              <i className="fas fa-bread-slice"></i> Sandwiches
            </button>
          </div>
        </div>

        {allFilteredItems.length === 0 ? (
          <div className="no-results-state">
            <i className="fas fa-search-minus no-results-icon"></i>
            <h3>No dishes found</h3>
            <p>Try searching for another dish or clear filters</p>
            <button
              className="btn-primary"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="menu-content">
            {(selectedCategory === "all" || selectedCategory === "pizza") && (
              <CategorySection id="pizza" title="Pizzas" icon="fa-pizza-slice" />
            )}
            {(selectedCategory === "all" || selectedCategory === "burger") && (
              <CategorySection id="burger" title="Burgers" icon="fa-hamburger" />
            )}
            {(selectedCategory === "all" || selectedCategory === "sandwich") && (
              <CategorySection id="sandwich" title="Sandwiches" icon="fa-bread-slice" />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Menu;
