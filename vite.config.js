import { defineConfig } from 'vite';

const publicContentPolicy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'none'",
  "form-action 'none'",
  "base-uri 'none'",
].join('; ');

// Local builds use /. GitHub Actions supplies /<repository>/ for project Pages.
export default defineConfig({
  base: process.env.DEPLOY_BASE_PATH || '/',
  plugins: [
    {
      name: 'public-content-policy',
      apply: 'build',
      transformIndexHtml() {
        // GitHub Pages serves static files. Put the policy before resource tags.
        return [
          {
            tag: 'meta',
            attrs: {
              'http-equiv': 'Content-Security-Policy',
              content: publicContentPolicy,
            },
            injectTo: 'head-prepend',
          },
        ];
      },
    },
  ],
});
