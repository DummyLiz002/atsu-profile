import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const requiredEnv = ['VITE_FIREBASE_API_KEY', 'VITE_FIREBASE_AUTH_DOMAIN', 'VITE_FIREBASE_PROJECT_ID', 'VITE_FIREBASE_APP_ID']

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const missing = requiredEnv.filter((name) => !env[name])

  // Without Firebase the app falls back to sample data. That is handy while
  // developing, but it must never reach the live site by accident.
  if (command === 'build' && mode === 'production' && missing.length > 0) {
    throw new Error(`Isi dulu .env.local sebelum build. Yang belum ada: ${missing.join(', ')}`)
  }

  return {
    plugins: [react(), tailwindcss()],
    build: {
      // Small pictures of the skin picker would otherwise be packed into the
      // script of the public page, which never shows them.
      assetsInlineLimit: (file) => (file.endsWith('.webp') ? false : undefined),
    },
  }
})
