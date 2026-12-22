import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { remarkWikilinks } from './src/lib/wikilinks';
import { remarkArticleExtras } from './src/lib/article-extras';
import { rehypeFoldRelated } from './src/lib/fold-related';
import { loadAllRedirects } from './src/redirects/load-redirects.mjs';
import { redirectLinks } from './src/redirects/redirect-links.mjs';
import { includeInSitemap, organicGraphIntegration } from './src/organic-graph/integration';

// Logos52 knowledge base — re-platformed from Quartz to Astro.
// - GitHub Pages user site → site root is https://logos52.github.io/, no base path.
// - Folder-based URLs (`build.format: 'directory'`) so slugs stay 1:1 with the old Quartz paths.
export default defineConfig({
  site: 'https://logos52.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects: {
    ...loadAllRedirects(),
    '/map': '/explainers/',
    '/notes': '/explainers/',
    '/graph': '/explainers/',
    '/archive': '/projects/',
  },
  integrations: [sitemap({ filter: includeInSitemap, customPages: designedProjectPages() }), organicGraphIntegration(), redirectLinks()],
  markdown: {
    remarkPlugins: [remarkWikilinks, remarkArticleExtras],
    rehypePlugins: [rehypeFoldRelated],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});

function designedProjectPages(): string[] {
  const names = ['builders-logs-2026', 'tsumugu-ed', 'tsumugu-webapplets', 'wnac'];
  return names.map((name) => 'https://logos52.github.io/projects/' + name + '/');
}
