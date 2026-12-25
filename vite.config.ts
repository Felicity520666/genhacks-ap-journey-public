import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => {
  const pages = mode === 'pages';
  const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '');
  const base = pages && basePath ? `/${basePath}/` : '/';
  return {
    base,
    plugins: [{
      name: 'ap-journey-public-assets',
      apply: 'build',
      enforce: 'pre',
      transform(source, id) {
        if (base === '/' || !/\/src\/.*\.[jt]sx?$/.test(id)) return;
        // Public assets referenced by data and JSX are outside Vite's import graph.
        return source.replace(/(['"`])\/assets\//g, `$1${base}assets/`);
      },
    }],
    server: { proxy: { '/api': { target: 'http://127.0.0.1:5175', changeOrigin: false } } },
  };
});
