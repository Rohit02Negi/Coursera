import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu, X, User, BookOpen, LogOut } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Courses', href: '/courses' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-brand">
            <Link to="/" className="brand-link">
              <BookOpen className="brand-icon" />
              <span className="brand-text">EduLearn</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="navbar-links">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`nav-link ${isActive(item.href) ? 'nav-link-active' : ''}`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="navbar-actions">
            {user ? (
              <div className="user-actions">
                <Link to="/dashboard" className="user-link">
                  <User className="icon" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={logout}
                  className="logout-btn"
                >
                  <LogOut className="icon" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="auth-actions">
                <Link to="/login" className="login-link">
                  Login
                </Link>
                <Link to="/signup" className="btn btn-primary">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="mobile-menu-btn">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="menu-toggle"
            >
              {isOpen ? <X className="icon" /> : <Menu className="icon" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-content">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`mobile-nav-link ${isActive(item.href) ? 'mobile-nav-link-active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="mobile-nav-link"
                    onClick={() => setIsOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout()
                      setIsOpen(false)
                    }}
                    className="mobile-nav-link mobile-logout-btn"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="mobile-nav-link"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="mobile-nav-link mobile-signup-btn"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .navbar {
          background: var(--white);
          box-shadow: var(--shadow);
          border-bottom: 1px solid var(--gray-200);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 64px;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
        }

        .brand-link {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: var(--gray-900);
        }

        .brand-icon {
          width: 32px;
          height: 32px;
          color: var(--primary-500);
        }

        .brand-text {
          font-size: 20px;
          font-weight: 700;
        }

        .navbar-links {
          display: flex;
          gap: 32px;
        }

        .nav-link {
          padding: 8px 16px;
          text-decoration: none;
          color: var(--gray-700);
          font-weight: 500;
          border-radius: var(--radius);
          transition: all 0.3s ease;
          border-bottom: 2px solid transparent;
        }

        .nav-link:hover {
          color: var(--primary-500);
        }

        .nav-link-active {
          color: var(--primary-500);
          border-bottom-color: var(--primary-500);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .user-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .user-link {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: var(--gray-700);
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .user-link:hover {
          color: var(--primary-500);
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          color: var(--gray-700);
          font-weight: 500;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .logout-btn:hover {
          color: #ef4444;
        }

        .auth-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .login-link {
          text-decoration: none;
          color: var(--gray-700);
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .login-link:hover {
          color: var(--primary-500);
        }

        .mobile-menu-btn {
          display: none;
        }

        .menu-toggle {
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          color: var(--gray-700);
        }

        .mobile-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: var(--white);
          box-shadow: var(--shadow-lg);
          border-top: 1px solid var(--gray-200);
        }

        .mobile-menu-content {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .mobile-nav-link {
          padding: 12px 16px;
          text-decoration: none;
          color: var(--gray-700);
          font-weight: 500;
          border-radius: var(--radius);
          transition: all 0.3s ease;
        }

        .mobile-nav-link:hover {
          background: var(--gray-100);
          color: var(--primary-500);
        }

        .mobile-nav-link-active {
          background: var(--primary-50);
          color: var(--primary-500);
        }

        .mobile-logout-btn {
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
        }

        .mobile-signup-btn {
          background: var(--primary-500);
          color: var(--white);
          text-align: center;
        }

        .mobile-signup-btn:hover {
          background: var(--primary-600);
          color: var(--white);
        }

        .icon {
          width: 20px;
          height: 20px;
        }

        @media (max-width: 768px) {
          .navbar-links,
          .navbar-actions {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }

          .mobile-menu {
            display: block;
          }
        }
      `}</style>
    </nav>
  )
}

export default Navbar