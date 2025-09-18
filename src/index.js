import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

// Configuration de l'application
const root = ReactDOM.createRoot(document.getElementById('root'));

// Rendu de l'application avec gestion d'erreur
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Service Worker pour les performances (optionnel)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}