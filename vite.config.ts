import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/pagrys-studio/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'],
      workbox: {
        navigateFallback: '/pagrys-studio/index.html',
        globPatterns: ['**/*.{js,css,html,woff2,png,svg}'],
      },
      manifest: {
        name: 'PAGRYS Studio',
        short_name: 'PAGRYS',
        description:
          'Aplicación de estudio interactiva ESSEG – APECOSE para preparación del examen SBS (Perú).',
        display: 'standalone',
        start_url: '/pagrys-studio/',
        scope: '/pagrys-studio/',
        background_color: '#F8FAFC',
        theme_color: '#1E3A8A',
        icons: [
          {
            src: '/pagrys-studio/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pagrys-studio/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
  build: {
    target: 'es2020',
  },
});
