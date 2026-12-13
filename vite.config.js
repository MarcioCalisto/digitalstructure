import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const pagina = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: { input: { inicio: pagina('index.html'), repositorios: pagina('repositorios/index.html') } },
  },
});
