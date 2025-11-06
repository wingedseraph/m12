import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import stylelint from 'vite-plugin-stylelint';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [stylelint()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});
