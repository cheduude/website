// src/components/MainContainer/blocks/HomeBlock.tsx
import React from 'react';
import HeroContentBlock from './HeroContentBlock';
import './HomeBlock.css';

interface HomeBlockProps {
  isMobile: boolean;
}

const HomeBlock: React.FC<HomeBlockProps> = ({ isMobile }) => {
  return (
    <div className="home-block">
      <HeroContentBlock isMobile={isMobile} />
    </div>
  );
};

export default HomeBlock;