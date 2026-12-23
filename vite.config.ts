import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  // Local development only: send chat requests to the server from `npm run server`
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})