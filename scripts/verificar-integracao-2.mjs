import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright-core';

const production = 'https://guicunha.com.br';
const browser = await chromium.launch({ channel: 'chrome' });
const context = await browser.newContext({ locale: 'pt-BR', viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });

async function open(page, url) {
  const response = await page.goto(url, { waitUntil: 'load', timeout: 18000 });
  assert.equal(response?.status(), 200, url);
}

async function goLive() {
  const waitUntil = Date.now() + 90000;
  while (Date.now() < waitUntil) {
    const result = await Promise.all(['/notare/', '/iaragames/'].map(
      path => context.request.get(production + path, { timeout: 10000 })
    )).catch(() => []);
    if (result.length === 2 && result.every(x => x.status() === 200 && x.url().startsWith(production))) return;
    await delay(5000);
  }
  throw Error('As duas rotas ainda não responderam em produção');
}

async function portfolioLink(page, name, expectedPath) {
  const details = page.getByRole('button', { name: 'Ver detalhes de ' + name, exact: true });
  if (!await details.isVisible()) await page.getByRole('button', { name: 'Ver mais projetos', exact: true }).click({ timeout: 5000 });
  await details.click({ timeout: 5000 });
  const dialog = page.getByRole('dialog', { name, exact: true });
  const link = dialog.getByRole('link', { name: /Abrir demonstração/ });
  assert.equal(await link.getAttribute('href'), expectedPath, name);
  const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);
  await popup.waitForLoadState('domcontentloaded');
  assert.equal(new URL(popup.url()).origin, production);
  assert.equal(new URL(popup.url()).pathname, expectedPath);
  await popup.close();
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden', timeout: 5000 });
  console.log('OK botão ' + name + ' → ' + expectedPath);
}

try {
  await goLive();
  const portfolio = await context.newPage();
  await open(portfolio, production + '/');
  await portfolio.getByRole('heading', { name: 'Guilherme Cunha', exact: true }).waitFor();
  await portfolioLink(portfolio, 'Notare', '/notare/');
  await portfolioLink(portfolio, 'Iara Games', '/iaragames/');
  await portfolioLink(portfolio, 'SportsX', '/sportsx/');

  const notare = await context.newPage();
  await open(notare, production + '/notare?verificacao=publicacao');
  const entry = notare.getByRole('button', { name: 'Acessar visão geral' });
  await entry.click({ timeout: 8000 });
  let url = new URL(notare.url());
  assert.equal(url.pathname, '/notare/');
  assert.equal(url.searchParams.get('verificacao'), 'publicacao');
  assert.equal(url.hash, '#painel');
  const sidebar = notare.locator('#sidebar-toggle');
  const original = await sidebar.getAttribute('aria-expanded');
  await sidebar.click();
  const changed = await sidebar.getAttribute('aria-expanded');
  assert.notEqual(changed, original);
  await notare.reload();
  await notare.getByRole('heading', { name: /Camila/ }).waitFor();
  assert.equal(await sidebar.getAttribute('aria-expanded'), changed);
  await notare.setViewportSize({ width: 390, height: 844 });
  await open(notare, production + '/notare/#busca-ativa');
  await notare.locator('[data-view="busca-ativa"]').waitFor();
  assert.equal(await notare.locator('body').evaluate(body => body.scrollWidth <= innerWidth + 1), true);
  console.log('OK Notare em produção: painel, preferências, acesso direto e viewport de 390 px');

  const iara = await context.newPage();
  await open(iara, production + '/iaragames?verificacao=publicacao#top');
  url = new URL(iara.url());
  assert.equal(url.pathname, '/iaragames/');
  assert.equal(url.searchParams.get('verificacao'), 'publicacao');
  assert.equal(url.hash, '#top');
  await iara.getByRole('link', { name: 'Loja', exact: true }).first().click();
  assert.equal(new URL(iara.url()).pathname, '/iaragames/assets/pages/loja.html');
  const games = await iara.locator('a[href*="/jogos/"], a[href^="jogos/"]').evaluateAll(elements =>
    [...new Set(elements.map(link => link.pathname))]
  );
  assert.equal(games.length, 14);
  await iara.setViewportSize({ width: 390, height: 844 });
  for (const path of games) {
    await open(iara, production + path);
    assert.match(await iara.title(), /Iara Games:/);
    assert.equal(await iara.locator('img').evaluateAll(images => images.some(image => image.complete && !image.naturalWidth)), false, path);
  }
  await open(iara, production + '/iaragames/assets/pages/form.html');
  await iara.locator('#nome').fill('Pessoa Teste');
  await iara.locator('#email').fill('teste@example.invalid');
  await iara.locator('#simularCadastro').click();
  assert.match(await iara.locator('#mensagem-formulario').textContent(), /Simulação concluída/);
  assert.equal((await context.request.get(production + '/iaragames/assets/pages/iara-cadastro/index.html')).status(), 404);
  console.log('OK Iara Games em produção: catálogo, 14 jogos, imagens e cadastro simulado');

  await Promise.all([
    ['Notare original', 'https://notare-startup.vercel.app/', /Acesso.*Notare/],
    ['Iara Games original', 'https://guicunhasou.github.io/iara-games/', /Iara Games/],
    ['SportsX em produção', production + '/sportsx/', /Sports X/],
  ].map(async ([name, target, pageTitle]) => {
    const page = await context.newPage();
    await open(page, target);
    assert.equal(new URL(page.url()).origin, new URL(target).origin);
    assert.match(await page.title(), pageTitle);
    await page.close();
    console.log('OK ' + name + ' em ' + target);
  }));
} finally {
  await browser.close();
}
