import React, { useState } from 'react';
import { Link } from 'react-router-dom';


const Contact = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResponse('');
    
    setTimeout(() => {
      if (name.trim() && message.trim()) {
        setResponse('✅ Message sent successfully! We\'ll contact you soon.');
        setName('');
        setMessage('');
      } else {
        setResponse('❌ Please fill in both name and message fields.');
      }
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <>
      <header>
        <h1>Contact Us</h1>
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
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isSubmitting}
            />
            
            <label htmlFor="message">Message:</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              disabled={isSubmitting}
            ></textarea>
            
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Submit'}
            </button>
          </form>
          
          {response && (
            <div 
              id="contactResponse" 
              style={{ 
                textAlign: 'center', 
                marginTop: '15px', 
                fontWeight: 'bold',
                color: response.includes('✅') ? '#2e7d32' : '#c62828'
              }}
            >
              {response}
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default Contact;