const LIMIT = 200;
const NOT_PROSE = ['#', '---', '>', '<', '![', '|'];
const SENTENCE_END = /[.?!…]["'’”)\]]*(?=\s|$)/g;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function written(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function opening(body: string): string {
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (line !== '' && !NOT_PROSE.some((mark) => line.startsWith(mark))) return line;
  }
  return '';
}

function plain(line: string): string {
  const linked = line.replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2');
  return linked.replaceAll('*', '').replaceAll('_', '').replaceAll('`', '').trim();
}

function wholeSentences(text: string): string {
  if (text.length <= LIMIT) return text;
  let end = 0;
  for (const match of text.matchAll(SENTENCE_END)) {
    const stop = match.index + match[0].length;
    if (stop > LIMIT) break;
    end = stop;
  }
  return text.slice(0, end);
}

export function rowSummary(blurb: unknown, description: unknown, body: string): string {
  return written(blurb) || written(description) || wholeSentences(plain(opening(body)));
}

export function shortDate(iso: string, year: string): string {
  const [y, m, d] = iso.split('-');
  const month = MONTHS[Number(m) - 1];
  if (month === undefined || d === undefined) return iso;
  return String(Number(d)) + ' ' + month + (y === year ? '' : ' ' + y);
}
