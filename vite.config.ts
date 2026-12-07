import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves this project from /prana-shopping/, not the domain root.
  base: process.env.GITHUB_ACTIONS ? '/prana-shopping/' : '/',
  plugins: [react()],
})