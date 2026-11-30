export const ORGANIC_GRAPH_FLAG = 'ORGANIC_GRAPH';

export function organicGraphEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  const value = env[ORGANIC_GRAPH_FLAG] ?? '';
  return value === '1' || value === 'true';
}
