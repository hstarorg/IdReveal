import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'id-reveal',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './src/worker/index.ts',
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: 'single-page-application',
    },
    env: {
      Google_OAuth: bindings.secret(),
      X_OAuth: bindings.secret(),
      Discord_OAuth: bindings.secret(),
    },
  },
});
