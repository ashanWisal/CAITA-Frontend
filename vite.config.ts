import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@api': path.resolve(__dirname, './src/api'),
      "@layouts": path.resolve(__dirname, "src/layouts"),
      "@components": path.resolve(__dirname, "src/components"),
      "@routes": path.resolve(__dirname, "src/routes"),
      "@utils": path.resolve(__dirname, "src/shared/utils"),
      "@pages": path.resolve(__dirname, "src/pages"),
      "@assets": path.resolve(__dirname, "src/assets"),
      "@features": path.resolve(__dirname, "src/features"),
      "@redux": path.resolve(__dirname, "src/redux"),
      '@svg': path.resolve(__dirname, './src/svg'),
      '@data': path.resolve(__dirname, './src/data'),
      '@dto': path.resolve(__dirname, './src/dto'),
    },
  },
});