import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Lazy2Learn4Me---Skills-Developement/',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
