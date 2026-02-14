import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    setTimeout(() => {
      if (email === 'yumeko@gmail.com' && password === 'password') {
        setMessage('✅ Login successful! Redirecting...');
        setTimeout(() => {
          navigate('/profile');
        }, 1000);
      } else {
        setMessage('❌ Invalid email or password. Please try again.');
        setIsSubmitting(false);
      }
    }, 1000);
  };

  return (
    <>
      <header>
        <h1>Carat Crumbs</h1>
        <p>Welcome back, Carat 💎</p>
      </header>

      <div className="wrappp">
        <form id="LoginStatik" onSubmit={handleSubmit}>
          <h1>Log In</h1>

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
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

          <div className="remembernforgot">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isSubmitting}
              />{' '}
              Remember me
            </label>
          </div>

          <input
            type="submit"
            className="submitbutton"
            value={isSubmitting ? 'Logging in...' : 'Login'}
            disabled={isSubmitting}
          />

          <div className="register-link">
            <p>
              Don't have an account? <Link to="/signup">Register</Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;