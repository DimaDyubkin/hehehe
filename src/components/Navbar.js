import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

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
        <Link to="/" className="nav-logo">
          TravelBook
        </Link>
        
        <div className="nav-menu">
          {user ? (
            <>
              <Link to="/" className="nav-item">Главная</Link>
              <Link to="/map" className="nav-item">Карта</Link>
              <Link to="/booking" className="nav-item">Бронирование</Link>
              <Link to="/attractions" className="nav-item">Достопримечательности</Link>
              <Link to="/friends" className="nav-item">Друзья</Link>
              <Link to="/chat" className="nav-item">Чат</Link>
              
              <div className="user-menu">
                <span className="user-name">{user.name}</span>
                <button onClick={handleLogout} className="logout-btn">
                  Выйти
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/" className="nav-item">Главная</Link>
              <Link to="/login" className="nav-item login-btn">Войти</Link>
              <Link to="/register" className="nav-item register-btn">Регистрация</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;