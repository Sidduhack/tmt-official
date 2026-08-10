import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap', 'gsap/ScrollTrigger'],
          lenis: ['@studio-freight/lenis'],
        },
      },
    },
  },
  optimizeDeps: {
    include: ['gsap', '@studio-freight/lenis'],
  },
  server: {
    port: 3000,
    host: true,
  },
})
