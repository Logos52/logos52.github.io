const REPO = 'https://github.com/Logos52/logos52.github.io';
const NOTES_ROOT = 'src/content/notes/';
const SITE_SUFFIX = ' — Logos52';

export function sourceOf(filePath: string | undefined): string {
  if (filePath === undefined) return '';
  return filePath.startsWith(NOTES_ROOT) ? filePath.slice(NOTES_ROOT.length) : filePath;
}

function pageName(title: string): string {
  return title.endsWith(SITE_SUFFIX) ? title.slice(0, -SITE_SUFFIX.length) : title;
}

function repoPath(source: string): string {
  return source
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/');
}

function issueHref(name: string, source: string): string {
  const title = encodeURIComponent(`${name}: `);
  const body = encodeURIComponent(`Page: ${source || name}\n\nWhat is wrong:\n`);
  return `${REPO}/issues/new?title=${title}&body=${body}`;
}

export function sourceLinks(title: string, source: string) {
  const path = repoPath(source);
  const view = source.endsWith('.md') ? 'blob' : 'tree';
  return {
    page: `${REPO}/${view}/main/${path}`,
    history: `${REPO}/commits/main/${path}`,
    issue: issueHref(pageName(title), source),
  };
}
