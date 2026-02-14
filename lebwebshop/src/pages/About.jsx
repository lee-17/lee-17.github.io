import React from 'react';
import { Link } from 'react-router-dom';


const About = () => {
  return (
    <>
      <header>
        <h1>About Carat Crumbs</h1>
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
          <h2>Our Company</h2>
          <p>
            Carat Crumbs is an online bakery inspired by K-pop culture,
            offering freshly baked pastries for every fan.
          </p>

          <h2>Owner Profile</h2>
          <p>
            Hi! I'm <strong>Leanne Baccay</strong>, an IT student and the
            owner of Carat Crumbs. This website was built as part of my
            journey in web development.
          </p>
        </main>
      </div>
    </>
  );
};

export default About;