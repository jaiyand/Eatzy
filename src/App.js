import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";

function App() {

  //Load cart from localStorage on first load
  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  //Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  //User session state
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user"))
  );

  //Add to cart
  const addToCart = (item) => {
    setCartItems((items) => {
      const exists = items.find((i) => i.id === item.id);
      return exists? items.map((i) =>i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
      : [...items, { ...item, qty: 1 }];
    });
  };

  //Update quantity
  const updateQty = (id, change) => {
    setCartItems((items) =>
      items.map((i) =>i.id === id ? { ...i, qty: i.qty + change } : i).filter((i) => i.qty > 0)
    );
  };

  //Props for Menu page
  const menuProps = {
    cartItems,
    addToCart,
    increaseQty: (id) => updateQty(id, 1),
    decreaseQty: (id) => updateQty(id, -1),
  };

  return (
    <Router>
      <Header cartCount={cartItems.length} user={user} setUser={setUser} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/menu" element={<Menu {...menuProps} />} />
        <Route
          path="/menu/:category"
          element={<Menu key={window.location.pathname} {...menuProps} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              increaseQty={(id) => updateQty(id, 1)}
              decreaseQty={(id) => updateQty(id, -1)}
              removeItem={(id) =>
                setCartItems((items) => items.filter((i) => i.id !== id))
              }
            />
          }
        />

        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn setUser={setUser} />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;