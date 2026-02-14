import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';


const Transact = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState('Processing your transaction...');
  const [showReceipt, setShowReceipt] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('✅ Transaction Successful!');
      setShowReceipt(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <header>
        <h1>Carat Crumbs</h1>
        <p>Crumbs that make your fangirl heart flutter</p>
      </header>

      <div className="container">
        <aside>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/profile">Profile</Link>
        </aside>
        
        <main>
          <h2 id="status">{status}</h2>

          {showReceipt && (
            <div id="receipt" className="products">
              <div className="product">
                <p><strong>Order ID</strong></p>
                <p>CC-2025-001</p>

                <p><strong>Payment Method</strong></p>
                <p>Cash on Delivery</p>

                <p><strong>Delivery Option</strong></p>
                <p>Standard Delivery</p>

                <hr />

                <p><strong>Order Summary</strong></p>
                <p>Shining Croissant – ₱80.00</p>
                <p>Pretty U Melon Pan – ₱65.00</p>
                <p>Red Velvet Slice – ₱85.00</p>

                <hr />

                <p><strong>Total Paid</strong></p>
                <p>₱230.00</p>
              </div>
            </div>
          )}

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              navigate('/'); 
            }}
          >
            <button type="submit">Back to Home</button>
          </form>
        </main>
      </div>
    </>
  );
};

export default Transact;