import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './styles/index.css';
import { initVideoPreloader } from './utils/videoPreloader';
import { initGlobalFullscreenEnforcer } from './utils/fullscreenHelper';

// Initialize global background preloading for all 29 videos
initVideoPreloader();

// Initialize automatic 100% full screen mode on first user click/interaction
initGlobalFullscreenEnforcer();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
