import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  output: 'static',
  site: 'https://eruo.pages.dev',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
})
