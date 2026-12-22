import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Injects content.js → real HTML into index.html (dev + build).
 * Tokens like <!--SECTIONS--> are defined in src/render.js.
 */
function contentHtml() {
  let server;
  let root = process.cwd();
  return {
    name: 'rvn-content-html',
    configResolved(c) {
      root = c.root;
    },
    configureServer(s) {
      server = s;
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const mod = server
          ? await server.ssrLoadModule('/src/render.js')
          : await import(pathToFileURL(resolve(root, 'src/render.js')).href);
        let out = html;
        for (const [token, fn] of Object.entries(mod.renderTokens)) out = out.split(token).join(fn());
        return out;
      },
    },
    handleHotUpdate({ file, server: s }) {
      if (/src[\\/](content|render)\.js$/.test(file)) {
        s.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  };
}

export default defineConfig({
  plugins: [contentHtml()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
        },
      },
    },
  },
  server: { port: 5173, open: false },
});
