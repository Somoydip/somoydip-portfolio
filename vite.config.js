import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' lets the built site run from GitHub Pages, Vercel, Netlify or a local folder.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
