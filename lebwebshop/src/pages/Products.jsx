import React from 'react';
import { Link } from 'react-router-dom';


const Products = () => {
  const pastries = [
    { id: 1, name: 'Shining Croissant', price: '₱80.00', img: 'assets/images/croissant.jpg', alt: 'Shining Croissant' },
    { id: 2, name: 'Pretty U Melon Pan', price: '₱65.00', img: 'assets/images/melonpan.jpg', alt: 'Pretty U Melon Pan' },
    { id: 3, name: 'Red Velvet Slice', price: '₱85.00', img: 'assets/images/RV.jpg', alt: 'Red Velvet Slice' }
  ];

  const drinks = [
    { id: 4, name: 'Diamond Biscoff', price: '₱120.00', img: 'assets/images/biscoff.jpg', alt: 'Diamond Biscoff' },
    { id: 5, name: 'Crush Coffee', price: '₱120.00', img: 'assets/images/coffee.jpg', alt: 'Crush Coffee' },
    { id: 6, name: 'Choco Love', price: '₱110.00', img: 'assets/images/choco-ms.jpg', alt: 'Choco Love' }
  ];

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
          <h2>Pastries</h2>
          <div className="products">
            {pastries.map((item) => (
              <div key={item.id} className="product">
                <img src={item.img} alt={item.alt} />
                <p><strong>{item.name}</strong></p>
                <p>{item.price}</p>
              </div>
            ))}
          </div>

          <h2>Drinks</h2>
          <div className="products">
            {drinks.map((item) => (
              <div key={item.id} className="product">
                <img src={item.img} alt={item.alt} />
                <p><strong>{item.name}</strong></p>
                <p>{item.price}</p>
              </div>
            ))}
          </div>
        </main>
      </div>

     
    </>
  );
};

export default Products;