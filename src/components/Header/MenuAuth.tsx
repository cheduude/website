import React, { useState } from 'react';
import './MenuAuth.css';

const MenuAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowDropdown(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowDropdown(false);
    localStorage.removeItem('token');
  };

  const userMenuItems = [
    { label: 'МОИ ЗАКАЗЫ', href: '/orders' },
    { label: 'НАСТРОЙКИ', href: '/settings' },
    { label: 'ПОДДЕРЖКА', href: '/support' },
    { label: 'ДОСТУПЫ', href: '/access', adminOnly: true }
  ];

  // URL для аватара (можно заменить на реальный)
  const avatarUrl = "https://pbs.twimg.com/profile_images/378800000639740507/fc0aaad744734cd1dbc8aeb3d51f8729_400x400.jpeg";
  // URL для иконки пользователя (если нет аватара)
  const userIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";

  return (
    <div className="menu-auth">
      {isLoggedIn ? (
        <div className="user-menu">
          <button 
            className="auth-button user-toggle"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <img src={avatarUrl} alt="Profile" />
            <div className="auth-text">PROFILE</div>
          </button>
          
          {showDropdown && (
            <div className="dropdown-menu">
              {userMenuItems.map((item, index) => (
                <a 
                  key={index} 
                  href={item.href} 
                  className="dropdown-item"
                  onClick={() => setShowDropdown(false)}
                >
                  {item.label}
                </a>
              ))}
              <button onClick={handleLogout} className="logout-btn">
                ВЫЙТИ
              </button>
            </div>
          )}
        </div>
      ) : (
        <button className="auth-button" onClick={handleLogin}>
          <img src={userIcon} alt="Login" />
          <div className="auth-text">ВОЙТИ</div>
        </button>
      )}
    </div>
  );
};

export default MenuAuth;