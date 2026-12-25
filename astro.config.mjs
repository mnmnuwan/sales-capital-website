import {defineConfig} from 'astro/config';import videos from './videos.mjs';import hide from './hide.mjs';
export default defineConfig({site:'https://digital.salescapital.net',build:{inlineStylesheets:'always'},devToolbar:{enabled:false},integrations:[videos(),hide()]});
