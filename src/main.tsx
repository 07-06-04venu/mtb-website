import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

// GitHub Pages single-page-app support: a deep link on GitHub Pages is served
// by 404.html, which forwards to /#/path. Restore the clean URL so the router
// sees /path and the canonical /path URLs work across hosts.
if (window.location.hash.startsWith('#/')) {
  const target = window.location.hash.slice(1) + window.location.search;
  window.history.replaceState(null, '', target);
}

const root = document.getElementById('root');
if (!root) throw new Error('Root element #root not found');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
