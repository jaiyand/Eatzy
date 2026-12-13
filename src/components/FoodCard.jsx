function FoodCard({ item, cartItems, addToCart, increaseQty, decreaseQty }) {
  const cartItem = cartItems.find((i) => i.id === item.id);

  return (
    <div className="food-card">
      <div className="food-card-img-wrapper">
        <img src={item.image} alt={item.name} className="food-card-img" />
        <span className="category-badge-pill">{item.category}</span>
        <div className="rating-badge">
          <i className="fas fa-star"></i> 4.5
        </div>
      </div>

      <div className="food-card-content">
        <div className="food-card-header">
          <h3 className="food-title">{item.name}</h3>
        </div>

        {item.description && (
          <p className="food-desc" title={item.description}>
            {item.description}
          </p>
        )}

        <div className="food-card-footer">
          <div className="food-price-wrapper">
            <span className="price-currency">₹</span>
            <span className="price-amount">{item.price}</span>
          </div>

          {cartItem ? (
            <div className="qty-controls">
              <button
                className="qty-btn minus"
                onClick={() => decreaseQty(item.id)}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="qty-num">{cartItem.qty}</span>
              <button
                className="qty-btn plus"
                onClick={() => increaseQty(item.id)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          ) : (
            <button
              className="add-cart-btn"
              onClick={() => addToCart(item)}
            >
              <i className="fas fa-plus"></i> ADD
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
