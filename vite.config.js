import { defineConfig, loadEnv } from 'vite';

// Defina SITE_URL (ex.: https://seudominio.com) nas variáveis de ambiente do Vercel.
// Ele é usado em canonical, Open Graph, sitemap.xml e robots.txt.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const site = (env.SITE_URL || 'https://rafaelolimpiomaia.vercel.app').replace(/\/$/, '');
  return {
    plugins: [{
      name: 'seo-files',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', site),
      generateBundle() {
        const today = new Date().toISOString().slice(0, 10);
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` });
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n` });
      },
    }],
  };
});
