import React from "react";
import { Link } from "react-router-dom";

function Cart({ cartItems, increaseQty, decreaseQty, removeItem }) {
  //Calculate total
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  //Save checkout , clear cart
  const handleCheckout = () => {
    const order = {
      id: Date.now(),
      items: cartItems,
      total,
      date: new Date().toLocaleString(),
    };

    //Save in localStorage
    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];
    existingOrders.push(order);
    localStorage.setItem("orders", JSON.stringify(existingOrders));

    //Create json file and download
    const dataStr = JSON.stringify(order, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `order-${order.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert("Order placed & file downloaded! 🎉");

    //Clear cart
    localStorage.removeItem("cart");
    window.location.reload();
  };

  //Empty cart state
  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="container">
          <div className="empty-cart-card">
            <div className="empty-cart-icon">
              <i className="fas fa-shopping-basket"></i>
            </div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any delicious food items yet.</p>
            <Link to="/menu" className="btn-primary empty-cart-btn">
              <i className="fas fa-utensils"></i> Browse Our Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="container">
        <div className="cart-header-title">
          <h1>Shopping Cart</h1>
          <span className="cart-item-badge">
            {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"}
          </span>
        </div>

        <div className="cart-layout-grid">
          {/* Left Column: Cart Items List */}
          <div className="cart-items-container">
            {cartItems.map((item) => (
              <div className="cart-item-card" key={item.id}>
                <div className="cart-item-img-wrapper">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-img"
                  />
                </div>

                <div className="cart-details">
                  <h3 className="cart-item-title">{item.name}</h3>
                  <div className="cart-item-price-single">₹{item.price} each</div>

                  <div className="cart-action-row">
                    <div className="qty-controls">
                      <button
                        className="qty-btn minus"
                        onClick={() => decreaseQty(item.id)}
                        aria-label="Decrease"
                      >
                        −
                      </button>
                      <span className="qty-num">{item.qty}</span>
                      <button
                        className="qty-btn plus"
                        onClick={() => increaseQty(item.id)}
                        aria-label="Increase"
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      <i className="fas fa-trash-alt"></i> Remove
                    </button>
                  </div>
                </div>

                <div className="cart-item-total">
                  <span className="total-label">Subtotal</span>
                  <span className="total-val">₹{item.price * item.qty}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Order Summary Card */}
          <div className="cart-summary-sidebar">
            <div className="summary-card">
              <h3 className="summary-title">Order Summary</h3>

              <div className="summary-row">
                <span>Items Subtotal</span>
                <span>₹{total}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <span className="text-free">FREE</span>
              </div>

              <div className="summary-row">
                <span>Taxes & Charges</span>
                <span className="text-muted">Included</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row total-row">
                <span>Grand Total</span>
                <span className="grand-total-val">₹{total}</span>
              </div>

              <button className="btn-primary checkout-btn" onClick={handleCheckout}>
                <span>Place Order & Checkout</span>
                <i className="fas fa-arrow-right"></i>
              </button>

              <div className="summary-guarantee">
                <i className="fas fa-shield-alt"></i> 100% Safe & Secure Order
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
