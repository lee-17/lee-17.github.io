import React from 'react';
import { Link } from 'react-router-dom';


const Home = () => {
  return (
    <>
      <header>
        <h1>Carat Crumbs</h1>
        <p>Crumbs that make your fangirl heart flutter</p>
      </header>

      <div className="container">
        <aside>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login">Login</Link>
        </aside>
        
        <main>
          <h2 className="featured-title">Featured Products</h2>

          <div className="products">
            <div className="product">
              <img src="assets/images/croissant.jpg" alt="Shining Croissant" />
              <p><strong>Shining Croissant</strong></p>
              <p>₱80.00</p>
            </div>

            <div className="product">
              <img src="assets/images/melonpan.jpg" alt="Pretty U Melon Pan" />
              <p><strong>Pretty U Melon Pan</strong></p>
              <p>₱65.00</p>
            </div>

            <div className="product">
              <img src="assets/images/RV.jpg" alt="Red Velvet Slice" />
              <p><strong>Red Velvet Slice</strong></p>
              <p>₱85.00</p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Home;