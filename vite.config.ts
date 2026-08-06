import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    allowedHosts: true,
    hmr: process.env.VITE_HMR_DISABLE === "true" ? false : {
      port: parseInt(process.env.WS_PORT || process.env.VITE_HMR_PORT || "4007")
    },
    port: parseInt(process.env.PORT || "3000", 10)
  },
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' || warning.message.includes('use client')) {
          return;
        }
        warn(warning);
      }
    }
  }
})
