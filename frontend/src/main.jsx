import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';
import App from './App';
import './styles/theme.css';
import './styles/globals.css';
import './styles/animations.css';
import './styles/cinematic.css';
createRoot(document.getElementById('root')).render(<React.StrictMode>
  <BrowserRouter>
    <ThemeProvider>
      <AuthProvider>
        <PortfolioProvider>
          <App />
        </PortfolioProvider>
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
</React.StrictMode>);
