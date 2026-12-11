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
    if (message.type() === 'error') {
      const match = message.text().match(/violat\w*.*?([a-z-]+-src(?:-elem)?)/i);
      const host = message.text().match(/https?:\/\/([a-z0-9.-]+)/i)?.[1];
      errors.add(match ? 'CSP ' + match[1] + ' ' + (host ?? '') : 'Erro de console ' + (host ?? ''));
    }
  });
  page.on('pageerror', error => errors.add('Erro JS ' + error.name));
  page.on('response', response => {
    if (response.status() >= 400) failures.add(response.status() + ' ' + new URL(response.url()).origin + new URL(response.url()).pathname);
  });
  try {
    const response = await page.goto(url, { waitUntil: 'load', timeout: 15000 });
    await page.locator('body').waitFor({ timeout: 10000 });
    const observations = await page.evaluate(() => ({
      heading: document.querySelector('h1')?.textContent.trim(),
      styles: [...document.querySelectorAll('link[rel="stylesheet"]')].map(x => ({ href: x.getAttribute('href')?.split('?')[0], loaded: Boolean(x.sheet) })),
      fonts: document.fonts.status,
      scripts: [...document.scripts].map(x => x.getAttribute('src')?.split('?')[0]).filter(Boolean).slice(0, 15),
      badImages: [...document.images].filter(x => x.complete && !x.naturalWidth).map(x => x.getAttribute('src')).slice(0, 15),
      localLinks: [...document.links].filter(x => x.origin === location.origin).map(x => x.pathname).filter(x => x !== location.pathname),
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      storageKeyNames: Object.keys(localStorage).filter(k => /^(notare[-:]|@flui:|portfolio:)/.test(k)),
      registration: Boolean(navigator.serviceWorker?.controller),
    }));
    let formPassed = null;
    const submit = page.locator('#simularCadastro');
    if (label === 'Cadastro demonstrativo Iara' && await submit.isVisible() && await submit.isEnabled()) {
      await page.locator('#nome').fill('Pessoa Teste');
      await page.locator('#email').fill('teste@example.invalid');
      await submit.click();
      formPassed = (await page.locator('#mensagem-formulario').textContent()).includes('Simulação concluída');
    }
    const result = {
      label, status: response?.status(), url: page.url().split('?')[0], title: await page.title(), observations, formPassed,
      previewCsp: (await response?.headerValue('content-security-policy')) !== null,
      errors: [...errors].slice(0, 8), failures: [...failures].slice(0, 8),
    };
    console.log(JSON.stringify(result));
    return result;
  } catch (error) {
    console.log(JSON.stringify({ label, error: String(error).slice(0, 240), url: page.url().split('?')[0] }));
  } finally {
    await page.close();
  }
}

try {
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
