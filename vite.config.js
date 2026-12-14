import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      // Pages independantes : le site vitrine a la racine, les pages d'offre, et l'intranet
      // locataires. Vite ecrit intranet/index.html, que GitHub Pages sert
      // directement sur /intranet — pas besoin de routeur ni de 404.html.
      input: {
        main: resolve(__dirname, 'index.html'),
        intranet: resolve(__dirname, 'intranet/index.html'),
        // Pages d'offre, prérendues par scripts/prerender.mjs
        'bureau-privatif': resolve(__dirname, 'bureau-privatif-villeurbanne/index.html'),
        'salle-reunion': resolve(__dirname, 'salle-de-reunion-villeurbanne/index.html'),
        'coworking-lyon': resolve(__dirname, 'coworking-lyon/index.html'),
        // Articles (src/articles.js), prérendus eux aussi
        articles: resolve(__dirname, 'articles/index.html'),
        'article-appartement-trop-petit': resolve(__dirname, 'articles/teletravail-appartement-trop-petit/index.html'),
        'article-coworking-cooperatif': resolve(__dirname, 'articles/coworking-cooperatif/index.html'),
        'article-freelance-isolement': resolve(__dirname, 'articles/freelance-villeurbanne-isolement/index.html'),
      },
    },
  },
})
