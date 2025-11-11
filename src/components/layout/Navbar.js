import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          EduConnect
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/courses" className="nav-links">
              Courses
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/community" className="nav-links">
              Community
            </Link>
          </li>
          {isAuthenticated && (
            <li className="nav-item">
              <Link to="/dashboard" className="nav-links">
                Dashboard
              </Link>
            </li>
          )}
          {isAuthenticated && user && user.role === 'admin' && ( // DUMMY: user.role check will be real later
            <li className="nav-item">
              <Link to="/admin" className="nav-links">
                Admin
              </Link>
            </li>
          )}
          {/* DUMMY: Link for debugging components */}
          <li className="nav-item">
            <Link to="/debug" className="nav-links" style={{ color: 'red' }}>
              Debug
            </Link>
          </li>
        </ul>
        <div className="nav-auth">
          {isAuthenticated ? (
            <>
              <span className="navbar-user-name">Welcome, {user.username}</span>
              <button onClick={logout} className="btn btn-secondary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
