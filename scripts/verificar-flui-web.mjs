import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';

const output = resolve(process.argv[2]);
const contentTypes = new Map([
  ['.html', 'text/html'], ['.js', 'text/javascript'], ['.css', 'text/css'],
  ['.json', 'application/json'], ['.wasm', 'application/wasm'],
  ['.svg', 'image/svg+xml'], ['.webp', 'image/webp'], ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'], ['.woff2', 'font/woff2'],
]);
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let file = resolve(output, '.' + pathname);
    assert(file === output || file.startsWith(output + sep));
    const metadata = await stat(file).catch(() => null);
    if (metadata?.isDirectory()) file = resolve(file, 'index.html');
    else if (!metadata && !extname(file)) file += '.html';
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': contentTypes.get(extname(file)) || 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const host = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({ channel: 'chrome' });

async function verify(base, viewport) {
  const context = await browser.newContext({ viewport, locale: 'pt-BR' });
  try {
    const page = await context.newPage();
    const errors = [];
    const scripts = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      const url = new URL(response.url());
      if (url.origin !== host) return;
      if (response.status() >= 400) errors.push(response.status() + ' ' + url.pathname);
      if (url.pathname.includes('/_expo/')) scripts.push(url.pathname);
    });
    for (const suffix of base ? ['', '/'] : ['/']) {
      assert.equal((await context.request.get(host + base + suffix + '?origem=teste')).status(), 200);
    }
    const response = await page.goto(host + base + '/');
    assert.equal(response.status(), 200);
    await page.getByRole('button', { name: 'Pular apresentação' }).click();
    await page.getByRole('textbox', { name: 'Buscar no mapa' }).waitFor({ timeout: 30000 });
    assert.equal(new URL(page.url()).pathname, base + '/map');
    await page.getByRole('button', { name: 'Abrir busca e filtros' }).click();
    await page.waitForURL(url => url.origin === host && url.pathname === base + '/search', { timeout: 15000 });
    assert.equal((await page.reload()).status(), 200);
    assert.equal((await page.goto(host + base + '/map?origem=teste')).status(), 200);
    await page.getByRole('textbox', { name: 'Buscar no mapa' }).waitFor({ timeout: 30000 });
    assert.equal(new URL(page.url()).searchParams.get('origem'), 'teste');
    await page.waitForFunction(() => navigator.serviceWorker.controller, undefined, { timeout: 30000 });
    const worker = await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration(location.href);
      return { active: navigator.serviceWorker.controller.scriptURL, scope: registration.scope };
    });
    assert.deepEqual(worker, { active: host + base + '/offline-worker.js', scope: host + base + '/' });
    assert.ok(scripts.length && scripts.every(path => path.startsWith(base + '/_expo/')));
    assert.deepEqual(errors, []);
    console.log('OK ' + (base || '/') + ' em ' + viewport.width + ' px, navegação, acesso direto, recursos locais e service worker');
  } finally {
    await context.close();
  }
}

try {
  await verify('', { width: 1440, height: 900 });
  await verify('/flui', { width: 390, height: 844 });
} finally {
  await browser.close();
  server.close();
}
