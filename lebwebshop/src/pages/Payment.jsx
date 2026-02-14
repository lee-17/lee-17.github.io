import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [deliveryOption, setDeliveryOption] = useState('standard');

  return (
    <>
      <header>
        <h1>Carat Crumbs</h1>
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
          <form>
            <h2>Payment Method</h2>

            <label>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash on Delivery
            </label>
            <br />

            <label>
              <input
                type="radio"
                name="payment"
                value="gcash"
                checked={paymentMethod === 'gcash'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              GCash
            </label>
            <br />

            <label>
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit/Debit Card
            </label>

            <h2>Delivery Option</h2>

            <label>
              <input
                type="radio"
                name="delivery"
                value="standard"
                checked={deliveryOption === 'standard'}
                onChange={(e) => setDeliveryOption(e.target.value)}
              />
              Standard Delivery
            </label>
            <br />

            <label>
              <input
                type="radio"
                name="delivery"
                value="pickup"
                checked={deliveryOption === 'pickup'}
                onChange={(e) => setDeliveryOption(e.target.value)}
              />
              Pick-up
            </label>
            <br />
            <br />

            <Link to="/transaction" className="btn">
              Confirm Order
            </Link>
          </form>
        </main>
      </div>
    </>
  );
};

export default Payment;