import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    // Split heavy third-party libs out of the app entry. Browsers can then
    // cache the vendor chunks separately across deploys (deploys typically
    // change app code, not deps), and the parser can hand off chunks to
    // separate compile tasks instead of one giant blob.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('framer-motion')) return 'vendor-motion'
          if (id.includes('react-helmet-async')) return 'vendor-helmet'
          if (id.includes('react-router')) return 'vendor-router'
          if (id.includes('react-dom') || id.includes('/react/')) return 'vendor-react'
          // Lenis is dynamically imported in App.tsx and code-splits naturally;
          // fall through so Rollup keeps it in its own async chunk.
          return undefined
        },
      },
    },
  },
})
