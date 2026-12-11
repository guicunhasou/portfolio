import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const config = JSON.parse(await readFile('vercel.json', 'utf8'));
const preview = 'https://portfolio-git-testes-integracao-etapa-2-guicunhasous-projects.vercel.app';
const origins = {
  notare: 'https://notare-startup.vercel.app/',
  iara: 'https://guicunhasou.github.io/iara-games/',
  flui: 'https://flui-next.vercel.app/',
  reuse: 'https://reuse-lab.vercel.app/',
};

const server = createServer(async (request, response) => {
  const incoming = new URL(request.url, 'http://localhost');
  const redirect = config.redirects.find(value => value.source === incoming.pathname);
  if (redirect) {
    response.writeHead(307, { Location: redirect.destination + incoming.search }).end();
    return;
  }
  for (const route of config.routes) {
    const match = incoming.pathname.match(new RegExp(route.src));
    if (!match || (route.methods && !route.methods.includes(request.method))) continue;
    if (!route.dest) {
      response.writeHead(route.status ?? 404, route.headers ?? {}).end();
      return;
    }
    const target = new URL(route.dest.replace('$1', match[1] ?? ''));
    target.search = incoming.search;
    try {
      const result = await fetch(target, { method: request.method, redirect: 'manual', signal: AbortSignal.timeout(10000) });
      const omitted = new Set(['set-cookie', 'service-worker-allowed', 'content-encoding', 'content-length', 'transfer-encoding', 'connection']);
      const upstream = Object.fromEntries([...result.headers.entries()].filter(([key]) => !omitted.has(key)));
      for (const key of Object.keys(route.headers)) delete upstream[key.toLowerCase()];
      const body = Buffer.from(await result.arrayBuffer());
      response.writeHead(result.status, { ...upstream, ...route.headers }).end(body);
    } catch {
      response.writeHead(502).end();
    }
    return;
  }
  response.writeHead(404).end();
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const local = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({ channel: 'chrome' });

async function check(label, url) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = new Set();
  const failures = new Set();
  page.on('console', message => {
    if (message.type() === 'error') errors.add(message.text().slice(0, 320));
  });
  page.on('pageerror', error => errors.add(error.message.slice(0, 320)));
  page.on('response', response => {
    if (response.status() >= 400) failures.add(response.status() + ' ' + new URL(response.url()).origin + new URL(response.url()).pathname);
  });
  try {
    const response = await page.goto(url, { waitUntil: 'load', timeout: 15000 });
    await page.locator('body').waitFor({ timeout: 10000 });
    const observations = await page.evaluate(() => ({
      heading: document.querySelector('h1')?.textContent.trim(),
      styles: [...document.querySelectorAll('link[rel="stylesheet"]')].map(x => ({ href: x.getAttribute('href'), loaded: Boolean(x.sheet) })),
      fonts: document.fonts.status,
      scripts: [...document.scripts].map(x => x.getAttribute('src')).filter(Boolean).slice(0, 15),
      badImages: [...document.images].filter(x => x.complete && !x.naturalWidth).map(x => x.getAttribute('src')).slice(0, 15),
      localLinks: [...document.links].filter(x => x.origin === location.origin).map(x => x.pathname).filter(x => x !== location.pathname).slice(0, 18),
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      storageKeyNames: Object.keys(localStorage).filter(k => /^(notare[-:]|@flui:|portfolio:)/.test(k)),
      registration: Boolean(navigator.serviceWorker?.controller),
    }));
    const result = {
      label, status: response?.status(), url: page.url(), title: await page.title(), observations,
      previewCsp: (await response?.headerValue('content-security-policy')) !== null,
      errors: [...errors].slice(0, 8), failures: [...failures].slice(0, 8),
    };
    console.log(JSON.stringify(result));
    return result;
  } catch (error) {
    console.log(JSON.stringify({ label, error: String(error).slice(0, 240), url: page.url() }));
  } finally {
    await page.close();
  }
}


async function flows() {
  const notare = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const iara = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const flui = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await notare.goto(local + '/notare?homologacao=1', { waitUntil: 'load' });
    const homeUrl = new URL(notare.url());
    await notare.locator('#entry-dashboard').click({ timeout: 12000 });
    await notare.waitForURL('**/notare/?homologacao=1#painel', { timeout: 6000 });
    const sidebar = notare.locator('#sidebar-toggle');
    const before = await sidebar.getAttribute('aria-expanded');
    await sidebar.click({ timeout: 6000 });
    const after = await sidebar.getAttribute('aria-expanded');
    const preference = await notare.evaluate(() => localStorage.getItem('notare-sidebar-collapsed') !== null);
    await notare.reload({ waitUntil: 'load' });
    await notare.locator('[data-view="painel"]').waitFor({ state: 'visible', timeout: 6000 });
    const didPersist = after !== before && after === await sidebar.getAttribute('aria-expanded') && preference;
    await notare.goto(local + '/notare/#busca-ativa', { waitUntil: 'load' });
    await notare.locator('[data-view="busca-ativa"]').waitFor({ state: 'visible', timeout: 6000 });
    const result = { label: 'Fluxo Notare', slash: homeUrl.pathname === '/notare/', query: homeUrl.searchParams.get('homologacao') === '1', didPersist, deepPath: new URL(notare.url()).hash };
    console.log(JSON.stringify(result));
    if (!result.slash || !result.query || !result.didPersist || result.deepPath !== '#busca-ativa') process.exitCode = 1;
  } catch (error) {
    console.log(JSON.stringify({ label: 'Fluxo Notare', error: String(error).slice(0, 250), path: new URL(notare.url()).pathname }));
    process.exitCode = 1;
  }
  try {
    await iara.goto(local + '/iaragames?homologacao=1#top', { waitUntil: 'load' });
    const homeUrl = new URL(iara.url());
    await iara.getByRole('link', { name: 'Loja', exact: true }).first().click({ timeout: 6000 });
    await iara.waitForURL('**/iaragames/assets/pages/loja.html', { timeout: 6000 });
    await iara.locator('a[href*="01-dandara.html"]').first().click({ timeout: 6000 });
    await iara.waitForURL('**/iaragames/assets/pages/jogos/01-dandara.html', { timeout: 6000 });
    await iara.reload({ waitUntil: 'load' });
    const result = { label: 'Fluxo Iara Games', slash: homeUrl.pathname === '/iaragames/', query: homeUrl.searchParams.get('homologacao') === '1', hash: homeUrl.hash, loaded: (await iara.title()).includes('Dandara') };
    console.log(JSON.stringify(result));
    if (!result.slash || !result.query || result.hash !== '#top' || !result.loaded) process.exitCode = 1;
  } catch (error) {
    console.log(JSON.stringify({ label: 'Fluxo Iara Games', error: String(error).slice(0, 250), path: new URL(iara.url()).pathname }));
    process.exitCode = 1;
  }
  try {
    await flui.goto(origins.flui + 'map', { waitUntil: 'load' });
    await flui.locator('.gm-style, .leaflet-container').first().waitFor({ timeout: 10000 });
    await flui.reload({ waitUntil: 'load' });
    await flui.locator('.gm-style, .leaflet-container').first().waitFor({ timeout: 10000 });
    console.log(JSON.stringify({ label: 'Fluxo Flui na origem', path: new URL(flui.url()).pathname, ...await flui.evaluate(async () => ({
      map: document.querySelector('.gm-style') ? 'Google Maps' : 'Leaflet',
      serviceWorkers: (await navigator.serviceWorker.getRegistrations()).map(x => new URL(x.scope).pathname),
      storageKeys: Object.keys(localStorage).filter(x => x.startsWith('@flui:')),
    })) }));
    await flui.goto(origins.flui + 'search', { waitUntil: 'load' });
    console.log(JSON.stringify({ label: 'Busca Flui na origem', path: new URL(flui.url()).pathname, result: Boolean(await flui.getByText(/Buscar|Filtros/, { exact: false }).first().isVisible()) }));
  } catch (error) {
    console.log(JSON.stringify({ label: 'Fluxo Flui na origem', error: String(error).slice(0, 200), path: new URL(flui.url()).pathname }));
  }
  await Promise.all([notare.close(), iara.close(), flui.close()]);
}

try {
  await flows();
  await Promise.all([
    check('prévia Vercel /notare', preview + '/notare'),
    check('prévia Vercel /iaragames', preview + '/iaragames'),
    check('origem Flui', origins.flui),
    check('Flui /map', origins.flui + 'map'),
    check('origem ReUse', origins.reuse),
  ]);
  const results = await Promise.all([
    check('origem Notare', origins.notare),
    check('Notare via regras em ambiente isolado', local + '/notare'),
    check('origem Iara Games', origins.iara),
    check('Iara Games via regras em ambiente isolado', local + '/iaragames'),
  ]);
  const catalog = await check('Catálogo Iara Games', local + '/iaragames/assets/pages/loja.html');
  const games = [...new Set(catalog?.observations?.localLinks?.filter(path => path.includes('/jogos/')) ?? [])];
  for (let i = 0; i < games.length; i += 4) {
    await Promise.all(games.slice(i, i + 4).map(path => check('Jogo ' + path.split('/').at(-1), local + path)));
  }
  await check('Cadastro demonstrativo Iara', local + '/iaragames/assets/pages/form.html');
  await check('Módulo experimental Iara fora da rota', local + '/iaragames/assets/pages/iara-cadastro/index.html');
  if (results[1]?.status !== 200 || results[3]?.status !== 200 || games.length !== 14) process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
