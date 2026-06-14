/// <reference types="vite-plugin-pwa/client" />
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerSW } from 'virtual:pwa-register';

// SW dikonfigurasi skipWaiting + clientsClaim di workbox:
// versi baru otomatis aktif dan langsung kendalikan semua tab tanpa intervensi user.
registerSW({
  immediate: true,
  onOfflineReady() {
    console.log('[SW] App siap digunakan offline.');
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
