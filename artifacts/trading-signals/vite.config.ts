import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // Redirect the broken monorepo package to a local mock file we are about to create
      '@workspace/api-client-react': path.resolve(
        __dirname,
        './src/mock-api.ts'
      ),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
});
