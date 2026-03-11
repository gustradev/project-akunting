import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Aplikasi Akuntansi Sederhana',
        short_name: 'Akun Desa',
        description: 'Aplikasi akuntansi sederhana untuk usaha desa.',
        theme_color: '#F44336',
        background_color: '#FFF8E1',
        display: 'standalone',
        icons: [
          { src: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
});
