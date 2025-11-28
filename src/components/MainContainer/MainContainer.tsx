// src/components/MainContainer/MainContainer.tsx
import React from 'react';
import './MainContainer.css';

interface MainContainerProps {
  children: React.ReactNode;
}

const MainContainer: React.FC<MainContainerProps> = ({ children }) => {
  return (
    <div className="main-container">
      <div className="content-wrapper">
        {children}
      </div>
    </div>
  );
};

export default MainContainer;