// src/components/Header/Header.tsx
import React from 'react';
import MenuAuth from './MenuAuth.tsx';
import './Header.css';

interface HeaderProps {
  isMobile: boolean;
}

const Header: React.FC<HeaderProps> = ({ isMobile }) => {
  return (
    <header className="header">
      <div className="header-content">
        {/* Логотип и навигация слева */}
        <div className="header-left">
          <div className="logo">YourLogo</div>
          <nav className={`main-nav ${isMobile ? 'mobile' : ''}`}>
            <a href="#home">Главная</a>
            <a href="#about">О нас</a>
            <a href="#services">Услуги</a>
          </nav>
        </div>

        {/* Меню авторизации справа */}
        <div className="header-right">
          <MenuAuth />
        </div>
      </div>
    </header>
  );
};

export default Header;