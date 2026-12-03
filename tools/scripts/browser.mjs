import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BRAVE = process.env.BRAVE_PATH || '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser';

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function settle(pending, message) {
  const waiting = pending.get(message.id);
  pending.delete(message.id);
  if (!waiting) return;
  if (message.error) waiting.fail(new Error(`${waiting.method}: ${message.error.message}`));
  else waiting.ok(message.result);
}

async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((ok, fail) => {
    ws.onopen = ok;
    ws.onerror = () => fail(new Error(`no DevTools connection at ${url}`));
  });
  let next = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id !== undefined) settle(pending, message);
  };
  const send = (method, params = {}, sessionId = undefined) =>
    new Promise((ok, fail) => {
      next += 1;
      pending.set(next, { ok, fail, method });
      ws.send(JSON.stringify({ id: next, method, params, sessionId }));
    });
  return { send, close: () => ws.close() };
}

function devtoolsUrl(profile) {
  try {
    const [port, path] = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n');
    return port && path ? 'ws://127.0.0.1:' + port + path : '';
  } catch {
    return '';
  }
}

export async function launch(flags = []) {
  const profile = mkdtempSync(join(tmpdir(), 'site-browser-'));
  const args = ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run',
    '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', ...flags, 'about:blank'];
  const proc = spawn(BRAVE, args, { stdio: 'ignore' });
  const stop = () => {
    proc.kill('SIGKILL');
    rmSync(profile, { recursive: true, force: true });
  };
  process.once('SIGINT', () => {
    stop();
    process.exit(130);
  });
  for (let i = 0; i < 150; i += 1) {
    const url = devtoolsUrl(profile);
    if (url) return { cdp: await connect(url), stop };
    await sleep(100);
  }
  stop();
  throw new Error('Brave did not open its DevTools port');
}

export async function openTab(cdp, view) {
  const { browserContextId } = await cdp.send('Target.createBrowserContext');
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => cdp.send(method, params, sessionId);
  await send('Page.enable');
  await send('Runtime.enable');
  const metrics = { width: view.width, height: view.height, deviceScaleFactor: 1, mobile: view.width < 600 };
  await send('Emulation.setDeviceMetricsOverride', metrics);
  if (view.media) await send('Emulation.setEmulatedMedia', { features: view.media });
  if (view.script) await send('Page.addScriptToEvaluateOnNewDocument', { source: view.script });
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  const close = async () => {
    await cdp.send('Target.closeTarget', { targetId }).catch(() => null);
    await cdp.send('Target.disposeBrowserContext', { browserContextId }).catch(() => null);
  };
  return { send, evaluate, close };
}

export async function waitUntil(tab, expression, tries = 300) {
  for (let i = 0; i < tries; i += 1) {
    if (await tab.evaluate(expression).catch(() => false)) return true;
    await sleep(50);
  }
  return false;
}
