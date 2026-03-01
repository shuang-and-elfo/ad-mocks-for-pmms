import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/snap-ad-mock-generator/', // required for GitHub Pages project site
  plugins: [react()],
})
