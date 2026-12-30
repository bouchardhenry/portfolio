import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel answers with 404.html when an address doesn't exist, and with the status 404, so that Google understands it too.
// It is the same page as the others: React sees the address and shows NotFound.
const notFoundPage = {
  name: 'not-found-page',
  apply: 'build',
  writeBundle: ({ dir }) => copyFileSync(`${dir}/index.html`, `${dir}/404.html`),
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), notFoundPage],
})
