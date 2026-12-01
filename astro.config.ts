import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';
import { remarkWikilinks } from './src/lib/wikilinks';
import { remarkArticleExtras } from './src/lib/article-extras';
import { rehypeFoldRelated } from './src/lib/fold-related';
import { loadAllRedirects } from './src/redirects/load-redirects.mjs';
import { includeInSitemap, organicGraphIntegration } from './src/organic-graph/integration';

// Logos52 knowledge base — re-platformed from Quartz to Astro.
// - GitHub Pages user site → site root is https://logos52.github.io/, no base path.
// - Folder-based URLs (`build.format: 'directory'`) so slugs stay 1:1 with the old Quartz paths.
// - Pagefind builds a full-body search index from the rendered HTML at build time.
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
  integrations: [sitemap({ filter: includeInSitemap, customPages: designedProjectPages() }), pagefind(), organicGraphIntegration()],
  vite: {
    plugins: [
      {
        name: 'external-pagefind',
        enforce: 'pre',
        resolveId(id) {
          if (id === '/pagefind/pagefind.js' || id.startsWith('/pagefind/')) {
            return { id, external: true };
          }
        },
      },
    ],
  },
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
  const names = ['builders-logs-2026', 'tsumugu-ed', 'wnac'];
  return names.map((name) => 'https://logos52.github.io/projects/' + name + '/');
}
