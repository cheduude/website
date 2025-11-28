// src/components/Footer/Footer.tsx
import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="sitemap-manual">
          <h4>Карта сайта</h4>
          <div className="sitemap-links">
            <div className="sitemap-column">
              <p>Главная</p>
              <a href="/about">О нас</a>
              <a href="/services">Услуги</a>
            </div>
            <div className="sitemap-column">
              <p>Контакты</p>
              <a href="/privacy">Политика конфиденциальности</a>
              <a href="/terms">Условия использования</a>
            </div>
            <div className="sitemap-column">
              <p>Поддержка</p>
              <a href="/mail">Email: support@mysite.com</a>
              <a href="/telega">Telegram: @help_support</a>
              
            </div>
          </div>
        </div>
        
       
        
        <div className="copyright">
          <p>&copy; 2025 Мой сайт. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;