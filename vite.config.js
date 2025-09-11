import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSourceLocator } from "@metagptx/vite-plugin-source-locator";
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [viteSourceLocator({
    prefix: "mgx",
  }), react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'tasket-back-production.up.railway.app',
        changeOrigin: true,
        secure: false,
        // Handle case where backend is not running locally
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.log('Backend proxy error:', err.message);
            res.writeHead(503, {
              'Content-Type': 'application/json',
            });
            res.end(JSON.stringify({
              message: 'Backend service unavailable. Please ensure the backend is running on port 5002 or update the API URL in your environment variables.',
              error: 'SERVICE_UNAVAILABLE'
            }));
          });
        },
      },
      '/uploads': {
        target: 'http://localhost:5002',
        changeOrigin: true,
        secure: false,
        // Handle case where backend is not running locally
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.log('Uploads proxy error:', err.message);
            res.writeHead(503, {
              'Content-Type': 'application/json',
            });
            res.end(JSON.stringify({
              message: 'Backend service unavailable for file uploads. Please ensure the backend is running on port 5002 or update the API URL in your environment variables.',
              error: 'SERVICE_UNAVAILABLE'
            }));
          });
        },
      }
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.test.{js,jsx}',
        '**/*.spec.{js,jsx}',
      ],
    },
  },
  preview: {
    host: true,
    port: 8080,
    strictPort: true,
    allowedHosts: ['.railway.app'],
  },
})