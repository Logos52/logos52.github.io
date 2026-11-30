export function organicGraphEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  const value = env.ORGANIC_GRAPH ?? '';
  return value === '1' || value === 'true';
}
