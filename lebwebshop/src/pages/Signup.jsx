import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    if (password !== confirmPassword) {
      setMessage('❌ Passwords do not match!');
      setIsSubmitting(false);
      return;
    }

    if (password.length < 6) {
      setMessage('❌ Password must be at least 6 characters!');
      setIsSubmitting(false);
      return;
    }

    if (!/^\d{10,11}$/.test(mobile.replace(/[^0-9]/g, ''))) {
      setMessage('❌ Please enter a valid mobile number (10-11 digits)');
      setIsSubmitting(false);
      return;
    }

    setTimeout(() => {
      setMessage('✅ Account created successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }, 1000);
  };

  return (
    <>
      <header>
        <h1>Carat Crumbs</h1>
        <p>Create your Carat account ✨</p>
      </header>

      <div className="wrappp">
        <form id="SignupStatik" onSubmit={handleSubmit}>
          <h1>Sign Up</h1>

          <div className="input-box">
            <input
              type="text"
              id="firstname"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="input-box">
            <input
              type="text"
              id="lastname"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="input-box">
            <input
              type="email"
              id="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="input-box">
            <input
              type="password"
              id="entpassword"
              placeholder="Create Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="input-box">
            <input
              type="password"
              id="conpassword"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="input-box">
            <input
              type="tel"
              id="mobile"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="input-box">
            <input
              type="text"
              id="address"
              placeholder="Home Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>

          {message && (
            <p 
              id="message" 
              className={`error-message ${message.includes('✅') ? 'success-message' : ''}`}
              style={{ 
                color: message.includes('✅') ? '#2e7d32' : '#c62828',
                textAlign: 'center',
                fontWeight: 'bold',
                marginBottom: '15px'
              }}
            >
              {message}
            </p>
          )}

          <input
            type="submit"
            className="submitbutton"
            value={isSubmitting ? 'Creating Account...' : 'Sign Up'}
            disabled={isSubmitting}
          />

          <div className="register-link">
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
};

export default Signup;