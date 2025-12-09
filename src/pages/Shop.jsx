import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import productsData from "../data/products.json"; 
import "./Shop.css";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };
  const getTotal = () => cart.reduce((sum, item) => sum + item.price, 0);

  const handleSubscribe = () => {
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <div className="shop-page">
      {/* Banner */}
      <section className="shop-banner">
        <h1>🐾 Premium Products for Your Pets</h1>
        <p>Quality food, toys, and accessories for happy and healthy pets.</p>
        <Link to="/shop" className="btn-primary">Shop Now</Link>
      </section>

      {/* Categories */}
      <section className="shop-categories">
        <h2>Shop by Category</h2>
        <div className="category-cards">
          <div className="category-card">🍖<span>Food</span></div>
          <div className="category-card">🧸<span>Toys</span></div>
          <div className="category-card">🎀<span>Accessories</span></div>
          <div className="category-card">🛁<span>Grooming</span></div>
        </div>
      </section>

      {/* Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Cart below products */}
      <section className="cart-section">
        <h2>🛒 Your Cart</h2>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.name} - ₹{item.price}{" "}
                  <button onClick={() => removeFromCart(index)}>Remove</button>
                </li>
              ))}
            </ul>
            <h3>Total: ₹{getTotal()}</h3>
            <button onClick={() => alert(`Order placed! Total: ₹${getTotal()}`)}>Buy Now</button>
          </>
        )}
      </section>

      {/* Special Offers */}
      <section className="shop-offers">
        <h2>Special Offers</h2>
        <div className="offers-grid">
          <div className="offer-card">
            <h3>Buy 2 Get 1 Free!</h3>
            <p>On all cat toys this month.</p>
          </div>
          <div className="offer-card">
            <h3>20% Off Grooming Products</h3>
            <p>Keep your pet pampered at a discount.</p>
          </div>
        </div>
      </section>

      {/* CTA / Subscribe */}
      <section className="shop-cta">
        <h2>Subscribe for Exclusive Deals</h2>
        <button className="btn-primary" onClick={handleSubscribe}>Subscribe</button>
        {subscribed && <div className="subscribe-notification">Subscribed!</div>}
      </section>
    </div>
  );
}
