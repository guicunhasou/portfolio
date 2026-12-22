import { useEffect, useRef, type PointerEvent } from 'react';
import { limitar, toqueNeutro, type ToqueRetrato } from './cenasMobile';

type Gesto = {
  id: number;
  x: number;
  y: number;
  caixa: DOMRect;
  temporizador: number;
  longo: boolean;
};

export function useGestoRetrato(ativo: boolean, atualizar: (toque: ToqueRetrato) => void) {
  const figura = useRef<HTMLElement>(null);
  const gesto = useRef<Gesto | null>(null);
  const consumiu = useRef(false);

  function encerrar() {
    const atual = gesto.current;
    if (!atual) return;
    clearTimeout(atual.temporizador);
    gesto.current = null;
    atualizar(toqueNeutro);
    const alvo = figura.current;
    if (alvo?.hasPointerCapture(atual.id)) alvo.releasePointerCapture(atual.id);
  }

  function apontar(atual: Gesto, x: number, y: number, aproximacao: number) {
    atualizar({
      x: limitar((x - atual.caixa.left) * 2 / atual.caixa.width - 1, -1, 1),
      y: limitar((y - atual.caixa.top) * 2 / atual.caixa.height - 1, -1, 1),
      aproximacao,
    });
  }

  function iniciar(evento: PointerEvent<HTMLElement>) {
    if (evento.pointerType !== 'touch' || !evento.isPrimary) return;
    encerrar();
    consumiu.current = false;
    if (!ativo) return;
    const alvo = evento.currentTarget;
    const atual: Gesto = {
      id: evento.pointerId, x: evento.clientX, y: evento.clientY,
      caixa: alvo.getBoundingClientRect(), temporizador: 0, longo: false,
    };
    gesto.current = atual;
    apontar(atual, atual.x, atual.y, 0.2);
    atual.temporizador = window.setTimeout(() => {
      if (gesto.current !== atual) return;
      atual.longo = true;
      consumiu.current = true;
      apontar(atual, atual.x, atual.y, 1);
      try {
        alvo.setPointerCapture(atual.id);
      } catch { /* O navegador pode já ter encerrado o contato. */ }
    }, 320);
  }

  function arrastar(evento: PointerEvent<HTMLElement>) {
    const atual = gesto.current;
    if (!atual || evento.pointerId !== atual.id) return;
    if (atual.longo) {
      apontar(atual, evento.clientX, evento.clientY, 1);
    } else if (Math.hypot(evento.clientX - atual.x, evento.clientY - atual.y) > 10) {
      consumiu.current = true;
      encerrar();
    }
  }

  function soltar(evento: PointerEvent<HTMLElement>) {
    if (gesto.current?.id !== evento.pointerId) return;
    if (evento.type === 'pointercancel') consumiu.current = true;
    encerrar();
  }

  useEffect(() => {
    const alvo = figura.current;
    if (!ativo || !alvo) return;
    const reterToqueLongo = (evento: TouchEvent) => {
      if (gesto.current?.longo && evento.touches.length === 1 && evento.cancelable) evento.preventDefault();
    };
    const interromper = () => {
      if (gesto.current) consumiu.current = true;
      encerrar();
    };
    alvo.addEventListener('touchmove', reterToqueLongo, { passive: false });
    document.addEventListener('visibilitychange', interromper);
    window.addEventListener('blur', interromper);
    return () => {
      alvo.removeEventListener('touchmove', reterToqueLongo);
      document.removeEventListener('visibilitychange', interromper);
      window.removeEventListener('blur', interromper);
      interromper();
    };
  }, [ativo, atualizar]);

  return { figura, consumiu, iniciar, arrastar, soltar };
}
