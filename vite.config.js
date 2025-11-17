import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/shoppy-globe-ecommerce/',  // <-- REQUIRED FOR GITHUB PAGES
  plugins: [
    react(),
    tailwindcss()
  ],
})

