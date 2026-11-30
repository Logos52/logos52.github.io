import type { AstroIntegration } from 'astro';
import { organicGraphEnabled } from './flag';

function injected(file: string, pattern: string) {
  return { pattern, entrypoint: new URL(file, import.meta.url), prerender: true };
}

export function organicGraphIntegration(): AstroIntegration {
  return {
    name: 'organic-graph',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        if (!organicGraphEnabled()) return;
        injectRoute(injected('./page.astro', '/organic-graph'));
        injectRoute(injected('./data.ts', '/organic-graph.json'));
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
