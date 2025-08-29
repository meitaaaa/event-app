import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <h2>SMKN 4 BOGOR EVENT CENTER</h2>
        </Link>
        
        <div className="nav-menu">
          <Link to="/" className="nav-link">BERANDA</Link>
          <Link to="/events" className="nav-link">KEGIATAN</Link>
          <Link to="/certificates" className="nav-link">SERTIFIKAT</Link>
          
          {user ? (
            <div className="nav-user">
              <span className="user-name">Hi, {user.name}</span>
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </div>
          ) : (
            <div className="nav-auth">
              <Link to="/login" className="btn-login">LOGIN</Link>
              <Link to="/register" className="btn-register">DAFTAR</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
