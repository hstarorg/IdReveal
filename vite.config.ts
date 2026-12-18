import { defineConfig } from 'vite';
import { resolve } from 'path';
import react from '@vitejs/plugin-react';
import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
  server: {
    port: 5174,
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src'),
    },
  },
  environments: {
    client: {
      build: {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: 'react-vendor',
                  test: /node_modules[\\/](react|react-dom|react-router|scheduler)/,
                  priority: 20,
                },
                {
                  name: 'icons',
                  test: /node_modules[\\/]@fortawesome/,
                  priority: 15,
                },
                {
                  name: 'ui-vendor',
                  test: /node_modules[\\/]@radix-ui/,
                  priority: 10,
                },
              ],
            },
          },
        },
      },
    },
  },
});
