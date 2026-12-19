import { useEffect, useRef, type PointerEvent } from 'react';

const consultaMovimento = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function movimentoPermitido(tipo: string) {
  const preferencias = document.documentElement.dataset;
  return tipo === 'mouse'
    && window.matchMedia(consultaMovimento).matches
    && preferencias.pausarAnimacoes !== 'true'
    && preferencias.reduzirMovimento !== 'true';
}

export function useParallaxCapa() {
  const cenaRef = useRef<HTMLDivElement>(null);
  const quadro = useRef<number | null>(null);
  const ponto = useRef({ x: 0, y: 0 });

  function cancelarQuadro() {
    if (quadro.current === null) return;
    window.cancelAnimationFrame(quadro.current);
    quadro.current = null;
  }

  useEffect(() => cancelarQuadro, []);

  const mover = (evento: PointerEvent<HTMLElement>) => {
    const cena = cenaRef.current;
    if (!cena || !movimentoPermitido(evento.pointerType)) return;
    const card = evento.currentTarget;
    ponto.current = { x: evento.clientX, y: evento.clientY };
    if (!card.dataset.capaAtiva) card.dataset.capaAtiva = 'true';
    if (quadro.current !== null) return;

    quadro.current = window.requestAnimationFrame(() => {
      quadro.current = null;
      const { left, top, width, height } = card.getBoundingClientRect();
      const noLimite = (valor: number) => Math.max(-1, Math.min(1, valor));
      cena.style.setProperty('--capa-x', String(noLimite(2 * (ponto.current.x - left) / width - 1)));
      cena.style.setProperty('--capa-y', String(noLimite(2 * (ponto.current.y - top) / height - 1)));
    });
  };

  const repousar = (evento: PointerEvent<HTMLElement>) => {
    cancelarQuadro();
    const card = evento.currentTarget;
    delete card.dataset.capaAtiva;
    cenaRef.current?.style.removeProperty('--capa-x');
    cenaRef.current?.style.removeProperty('--capa-y');
  };

  return { mover, repousar, cenaRef };
}
