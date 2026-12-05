import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const isGitHubPages = process.env.GITHUB_PAGES === 'true'

export default defineConfig({
  plugins: [vue()],
  base: isGitHubPages ? '/portfolio/' : '/',
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
})
