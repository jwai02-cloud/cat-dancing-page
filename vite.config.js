import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/cat-dancing-page/' : '/',
  server: {
    host: true,
    port: 5173,
  },
}))
