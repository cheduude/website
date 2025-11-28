// src/security/helmetConfig.ts
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

export const useSecurityHeaders = () => {
  useEffect(() => {
    // Эти заголовки будут дублироваться на бэкенде
  }, []);

  return (
    <Helmet>
      <meta httpEquiv="Content-Security-Policy" content="
        default-src 'self';
        script-src 'self' 'unsafe-inline';
        style-src 'self' 'unsafe-inline';
        img-src 'self' data: https:;
        connect-src 'self';
        font-src 'self';
        object-src 'none';
        frame-ancestors 'none';
      " />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta name="referrer" content="no-referrer" />
      <meta httpEquiv="Strict-Transport-Security" content="max-age=31536000; includeSubDomains" />
    </Helmet>
  );
};