// src/components/MainContainer/blocks/DashboardBlock.tsx
import React from 'react';
import './DashboardBlock.css';

const DashboardBlock: React.FC = () => {
  return (
    <div className="dashboard-block">
      <h1>Личный кабинет</h1>
      <div className="dashboard-content">
        <div className="dashboard-card">
          <h3>Мои заказы</h3>
          <p>Здесь будут ваши заказы</p>
        </div>
        <div className="dashboard-card">
          <h3>Настройки</h3>
          <p>Управление настройками аккаунта</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardBlock;