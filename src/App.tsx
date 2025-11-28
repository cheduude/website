// src/App.tsx
import React, { Suspense, lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header/Header';
import MainContainer from './components/MainContainer/MainContainer';
import Footer from './components/Footer/Footer';
import { useSecurityHeaders } from './security/helmetConfig';
import { useDeviceDetect } from './security/deviceDetect';
import './App.css';

const HomeBlock = lazy(() => import('./components/MainContainer/blocks/HomeBlock'));
const DashboardBlock = lazy(() => import('./components/MainContainer/blocks/DashboardBlock'));

function App() {
  useSecurityHeaders();
  const { isMobile } = useDeviceDetect();

  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <HelmetProvider>
      <div className="app-wrapper">
        <div className="site-body">
          <Header isMobile={isMobile} />
          
          <main className="main-content">
            <MainContainer>
              <Suspense fallback={<div className="loading">Загрузка...</div>}>
                {isAuthenticated ? <DashboardBlock /> : <HomeBlock isMobile={isMobile} />}
              </Suspense>
            </MainContainer>
          </main>
        </div>

        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;