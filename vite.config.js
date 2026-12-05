import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { renderAboutHtml, renderFaqJsonLd } from './src/content/guide.js'

function crawlContent() {
  return {
    name: 'crawl-content',
    transformIndexHtml(html) {
      return html
        .replace('<!--FAQ_JSON_LD-->', renderFaqJsonLd())
        .replace('<!--CRAWL_CONTENT-->', renderAboutHtml())
    },
  }
}

export default defineConfig({
  plugins: [react(), crawlContent()],
})
