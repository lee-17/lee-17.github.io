import React from 'react';
import { Link, useNavigate } from 'react-router-dom';


const Cart = () => {
  const navigate = useNavigate();
  
  const cartItems = [
    { id: 1, name: 'Shining Croissant', price: 80.00 },
    { id: 2, name: 'Pretty U Melon Pan', price: 65.00 },
    { id: 3, name: 'Red Velvet Slice', price: 85.00 }
  ];

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price, 0);
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    navigate('/payment');
  };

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
          <h2>Shopping Cart</h2>
          
          <div className="products">
            {cartItems.map((item) => (
              <div key={item.id} className="product">
                <p><strong>{item.name}</strong></p>
                <p>₱{item.price.toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div style={{ 
            background: 'rgba(255, 248, 240, 0.95)', 
            padding: '20px', 
            borderRadius: '18px', 
            textAlign: 'center',
            marginTop: '20px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
            fontWeight: 'bold',
            fontSize: '20px',
            color: '#5a2c1d'
          }}>
            Total: ₱{calculateTotal().toFixed(2)}
          </div>

          <form 
            onSubmit={handleProceedToPayment} 
            style={{ marginTop: '25px' }}
          >
            <button type="submit">Proceed to Payment</button>
          </form>
        </main>
      </div>
    </>
  );
};

export default Cart;