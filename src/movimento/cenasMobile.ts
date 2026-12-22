type Movimento = readonly [x: number, y: number, giro: number, arco?: number];
export type Papel = 'fundo' | 'principal' | 'frente';

const capas: Record<string, Record<Papel, Movimento>> = {
  flui: { fundo: [-13, 5, 0], principal: [28, 5, 0], frente: [-9, 14, -2] },
  notare: { fundo: [4, 11, -2], principal: [-9, -14, 2], frente: [12, 24, -5] },
  jardimental: { fundo: [-6, 9, 0], principal: [8, -12, 4, 9], frente: [-10, 18, -3, -5] },
  estelar: { fundo: [-9, -6, -3], principal: [14, 15, 3, 11], frente: [-16, -14, 4, -7] },
  sportsx: { fundo: [15, 6, 0], principal: [-17, 19, -1], frente: [12, -19, 4] },
  reuse: { fundo: [-10, -8, -1], principal: [7, 16, -3], frente: [9, -23, 3] },
  'iara-games': { fundo: [-10, 8, 2], principal: [11, -13, -3, -8], frente: [-14, 19, 5, 6] },
};

export type Vetor = { x: number; y: number };
export type ToqueRetrato = Vetor & { aproximacao: number };
export const toqueNeutro: ToqueRetrato = { x: 0, y: 0, aproximacao: 0 };
export const neutro: Vetor = { x: 0, y: 0 };
export const limitar = (valor: number, minimo: number, maximo: number) =>
  Math.min(maximo, Math.max(minimo, valor));

export function escreverRetrato(cena: HTMLElement, proporcao: number, largura: number, inclinacao: Vetor, toque: ToqueRetrato) {
  const curso = Math.sin(proporcao * Math.PI / 2);
  const sensor = 1 - toque.aproximacao * 0.42;
  const x = limitar(inclinacao.x * sensor + toque.x * 0.87, -1.18, 1.18);
  const y = limitar(inclinacao.y * sensor + toque.y * 0.8 + curso * 0.46, -1.22, 1.22);
  const px = (fracao: number) => `${(largura * fracao).toFixed(2)}px`;
  cena.style.setProperty('--mobile-retrato-x', px(x * 0.071));
  cena.style.setProperty('--mobile-retrato-y', px(y * 0.06));
  cena.style.setProperty('--mobile-retrato-fundo-x', px(-x * 0.044));
  cena.style.setProperty('--mobile-retrato-fundo-y', px(-y * 0.039));
  cena.style.setProperty('--mobile-retrato-horizonte', `${(x * 4.1).toFixed(2)}deg`);
  cena.style.setProperty('--mobile-retrato-inclinacao', `${(-y * 3.5).toFixed(2)}deg`);
  cena.style.setProperty('--mobile-retrato-zoom', (1.047 + Math.abs(curso) * 0.018 + toque.aproximacao * 0.125).toFixed(3));
}

export function escreverCena(cena: HTMLElement, camadas: readonly HTMLElement[], proporcao: number, largura: number, inclinacao: Vetor, toque: Vetor) {
  const curso = Math.sin(proporcao * Math.PI / 2);
  const intensidade = limitar(largura / 365, 0.69, 1.22);
  const propriedades = cena.style;
  const horizontal = inclinacao.x + toque.x * 0.55;
  const vertical = inclinacao.y + toque.y * 0.55;
  const px = (valor: number) => `${valor.toFixed(2)}px`;

  const projeto = cena.parentElement?.dataset.projeto;
  const movimentos = projeto && capas[projeto];
  if (!movimentos) return;

  propriedades.setProperty('--mobile-grafismo-x', px((-curso * 8 - horizontal * 3) * intensidade));
  propriedades.setProperty('--mobile-grafismo-y', px((curso * 9 - vertical * 3) * intensidade));
  for (const camada of camadas) {
    const papel = camada.dataset.papel as Papel;
    const [dx, dy, giro, arco = 0] = movimentos[papel];
    const profundidade = papel === 'fundo' ? -3.5 : papel === 'principal' ? 5 : 8;
    let x = (curso * dx + arco * curso * curso + horizontal * profundidade) * intensidade;
    let y = (curso * dy + vertical * profundidade) * intensidade;
    let rotacao = (curso * giro + horizontal * profundidade * 0.25) * intensidade;
    if (papel === 'principal') {
      // Os tetos protegem a folga superior e lateral já aprovada, incluindo o rosto da astronauta.
      const margemX = projeto === 'sportsx' || projeto === 'notare' ? 13 : 29;
      x = limitar(x, -margemX * intensidade, margemX * intensidade);
      y = limitar(y, -12 * intensidade, 18 * intensidade);
      rotacao = limitar(rotacao, -3, 3);
    }
    camada.style.setProperty('--mobile-x', px(x));
    camada.style.setProperty('--mobile-y', px(y));
    camada.style.setProperty('--mobile-giro', `${rotacao.toFixed(2)}deg`);
  }
}
