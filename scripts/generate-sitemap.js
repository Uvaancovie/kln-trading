import { writeFileSync, mkdirSync } from 'fs';

const routes = ['/', '/products', '/services', '/about', '/gallery', '/reviews', '/contact'];
const hostname = 'https://yourdomain.com';

const urls = routes.map(path => `  <url><loc>${hostname}${path}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`).join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

mkdirSync('dist', { recursive: true });
writeFileSync('dist/sitemap.xml', sitemap);
console.log('Sitemap written to dist/sitemap.xml');
