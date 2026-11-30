import type { AstroIntegration } from 'astro';
import { organicGraphEnabled } from './flag';

export function organicGraphIntegration(): AstroIntegration {
  return {
    name: 'organic-graph',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        if (!organicGraphEnabled()) return;
        injectRoute({
          pattern: '/organic-graph',
          entrypoint: new URL('./page.astro', import.meta.url),
          prerender: true,
        });
      },
    },
  };
}

function pathname(page: string): string {
  if (!page.startsWith('http')) return page;
  return new URL(page).pathname;
}

export function includeInSitemap(page: string): boolean {
  const path = pathname(page);
  if (path === '/organic-graph' || path === '/organic-graph/') return false;
  if (path === '/organic-graph.json') return false;
  return true;
}
