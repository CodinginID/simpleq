import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'icon.svg'],
        manifest: {
          name: 'SIMPELQ - Sistem Manajemen Pendidikan',
          short_name: 'SIMPELQ',
          description: "Sistem Informasi Manajemen Pendidikan Lembaga Al-Qur'an",
          lang: 'id',
          dir: 'ltr',
          theme_color: '#1B6B3A',
          background_color: '#F5F5F0',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          scope: '/',
          categories: ['education', 'productivity'],
          icons: [
            // SVG vektor — crisp di semua ukuran, sekaligus maskable.
            {
              src: 'icon.svg',
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'any'
            },
            {
              src: 'icon.svg',
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'maskable'
            }
          ],
          shortcuts: [
            { name: 'Data Santri', short_name: 'Santri', url: '/#/santri' },
            { name: 'Keuangan', short_name: 'Keuangan', url: '/#/keuangan' },
            { name: 'Hafalan', short_name: 'Hafalan', url: '/#/hafalan' }
          ]
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
          // SPA fallback: semua navigasi yang tidak ditemukan di cache dilayani index.html
          navigateFallback: 'index.html',
          // Jangan intercept permintaan ke /api/* (untuk backend nanti)
          navigateFallbackDenylist: [/^\/api\//],
        }
      })
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
