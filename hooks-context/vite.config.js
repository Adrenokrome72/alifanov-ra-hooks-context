import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/data': 'http://localhost:7171',
      '/error': 'http://localhost:7171',
      '/loading': 'http://localhost:7171'
    }
  }
});