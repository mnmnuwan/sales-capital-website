import {defineConfig} from 'astro/config';import videos from './videos.mjs';import hide from './hide.mjs';import fast from './fast.mjs';
export default defineConfig({site:'https://digital.salescapital.net',build:{inlineStylesheets:'always'},devToolbar:{enabled:false},vite:{build:{// the headline font travels inside the page, so names never appear in another font first
assetsInlineLimit:f=>/gemunu-libre-latin-700-normal\.woff2$/.test(f)||undefined}},integrations:[videos(),fast(),hide()]});
