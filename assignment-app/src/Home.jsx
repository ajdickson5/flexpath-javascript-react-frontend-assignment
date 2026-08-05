// Home.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Home(context) {
  const navigate = useNavigate();
  const handleRouteRedirect = () => {
    // Navigate programmatically and pack your context variable along for the ride
    navigate('/Search', { context });
  };

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/" className="navbar-brand ms-4 nav-link">
        User Behavior Data
      </Link>
      <Link to="/Search" className="navbar-brand ms-4 nav-link">
        Search Data
      </Link>
    </div>
  );
}
