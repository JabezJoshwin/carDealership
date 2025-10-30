import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';
import { logout } from '../services/api';

const Navbar = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">Luxury Cars</Link>
      <div className="nav-links">
        {user ? (
          user.role === 'admin' ? (
            <>
              <Link to="/admin" className="nav-link">Admin Dashboard</Link>
              <button onClick={handleLogout} className="nav-link logout-button">Logout</button>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="nav-link">Browse Cars</Link>
              <Link to="/my-bookings" className="nav-link">My Bookings</Link>
              <button onClick={handleLogout} className="nav-link logout-button">Logout</button>
            </>
          )
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
