import React from 'react';
import { Link } from 'react-router-dom';


const Profile = () => {
  const userProfile = {
    name: 'Yumeko Jabami',
    email: 'yumeko@gmail.com',
    mobile: '0912345678',
    address: 'hatdog'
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
          <h2>Your Profile</h2>
          <div className="product" style={{ textAlign: 'left', padding: '25px' }}>
            <p><strong>Name:</strong> {userProfile.name}</p>
            <p><strong>Email:</strong> {userProfile.email}</p>
            <p><strong>Mobile:</strong> {userProfile.mobile}</p>
            <p><strong>Address:</strong> {userProfile.address}</p>
            <hr style={{ margin: '15px 0' }} />
            <Link 
              to="/login" 
              style={{ 
                display: 'inline-block',
                color: '#5a2c1d',
                fontWeight: 'bold',
                textDecoration: 'none',
                marginTop: '10px'
              }}
            >
              Logout / Return to Login
            </Link>
          </div>
        </main>
      </div>
    </>
  );
};

export default Profile;