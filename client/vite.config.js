import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    // compresses images in public/ and imported assets at build time (paths/formats unchanged)
    ViteImageOptimizer({
      jpg: { quality: 75, mozjpeg: true },
      jpeg: { quality: 75, mozjpeg: true },
      png: { quality: 80, compressionLevel: 9, palette: true },
      webp: { quality: 75 },
      avif: { quality: 60 },
    }),
  ],
  server: {
    host: true, // Exposes the server to your local network IP
  },
})
