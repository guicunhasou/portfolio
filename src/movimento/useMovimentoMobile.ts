import { useCallback, useEffect, useRef, useState } from 'react';
import { escreverCena, escreverRetrato, limitar, neutro, toqueNeutro, type ToqueRetrato, type Vetor } from './cenasMobile';

type EstadoInclinacao = 'desligada' | 'aguardando' | 'ativa' | 'indisponivel';
type PermissaoOrientacao = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> };
export type ControleInclinacao = {
  disponivel: boolean;
  estado: EstadoInclinacao;
  alternar: () => void;
  podeAtivar: boolean;
};

const seletorCenas = '.card-projeto .imagem-projeto, .foto-perfil';
const seletorToque = '.acionador-card, button, a[href]';
const consultaToque = '(pointer: coarse) and (hover: none)';
const consultaHibrida = '(any-pointer: coarse)';

export function movimentoMobileAtivo() {
  const { movimentoMobile, reduzirMovimento, pausarAnimacoes } = document.documentElement.dataset;
  return movimentoMobile === 'true' && reduzirMovimento !== 'true' && pausarAnimacoes !== 'true'
    && !matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function eixo(delta: number) {
  const angulo = ((delta + 540) % 360) - 180;
  const magnitude = limitar((Math.abs(angulo) - 0.8) / 16, 0, 1);
  return Math.sign(angulo) * magnitude;
}

export function useMovimentoMobile(permitido: boolean) {
  const [mobile, definirMobile] = useState(false);
  const [retrato, prepararRetrato] = useState(false);
  const [estado, definirEstado] = useState<EstadoInclinacao>('desligada');
  const [escutando, escutar] = useState(0);
  const solicitacao = useRef(0);
  const permissao = useRef<'granted' | 'denied' | null>(null);
  const toqueDoRetrato = useRef<ToqueRetrato>(toqueNeutro);
  const inclinacao = useRef<Vetor>(neutro);
  const reagendar = useRef<() => void>(() => {});
  const ativo = mobile && permitido;
  const api = window.DeviceOrientationEvent as PermissaoOrientacao | undefined;
  const disponivel = ativo && window.isSecureContext && Boolean(api);

  const atualizarRetrato = useCallback((toque: ToqueRetrato) => {
    toqueDoRetrato.current = toque;
    reagendar.current();
  }, []);

  useEffect(() => {
    const toque = matchMedia(consultaToque);
    const hibrido = matchMedia(consultaHibrida);
    let usandoToque = false;
    const atualizar = () => definirMobile(toque.matches || (hibrido.matches && usandoToque));
    const detectar = (evento: PointerEvent) => {
      if (evento.pointerType !== 'touch' && evento.pointerType !== 'mouse') return;
      const mudou = evento.pointerType === 'touch';
      if (mudou === usandoToque) return;
      usandoToque = mudou;
      atualizar();
    };
    atualizar();
    toque.addEventListener('change', atualizar);
    hibrido.addEventListener('change', atualizar);
    document.addEventListener('pointerdown', detectar, { passive: true, capture: true });
    document.addEventListener('pointermove', detectar, { passive: true });
    return () => {
      toque.removeEventListener('change', atualizar);
      hibrido.removeEventListener('change', atualizar);
      document.removeEventListener('pointerdown', detectar, true);
      document.removeEventListener('pointermove', detectar);
    };
  }, []);

  useEffect(() => {
    if (!mobile) return;
    const raiz = document.documentElement;
    raiz.dataset.entradaMobile = 'true';
    return () => { delete raiz.dataset.entradaMobile; };
  }, [mobile]);

  useEffect(() => {
    if (!ativo) return;

    const raiz = document.documentElement;
    raiz.dataset.movimentoMobile = 'true';
    const visiveis = new Set<HTMLElement>();
    const camadas = new Map<HTMLElement, HTMLElement[]>();
    const cenas = document.querySelectorAll<HTMLElement>(seletorCenas);
    for (const cena of cenas) camadas.set(cena, Array.from(cena.querySelectorAll<HTMLElement>('.camada-parallax')));
    const medidas = new Map<HTMLElement, { proporcao: number; largura: number }>();
    let atualizarMedidas = true;
    let quadro = 0;
    let suavizada = neutro;
    let retratoSuave = toqueNeutro;
    let inicioQuadro = 0;
    let pressionado: { id: number; x: number; y: number; alvo: HTMLElement; cena: HTMLElement | null; ponto: Vetor } | null = null;

    function rodar(agora: number) {
      quadro = 0;
      if (document.hidden || document.body.classList.contains('modal-aberto')) return;
      if (atualizarMedidas) {
        const altura = window.visualViewport?.height ?? window.innerHeight;
        const topo = window.visualViewport?.offsetTop ?? 0;
        for (const cena of visiveis) {
          const caixa = cena.getBoundingClientRect();
          const centro = caixa.top - topo + caixa.height / 2;
          const proporcao = limitar((altura * 0.53 - centro) / (altura * 0.47 + caixa.height * 0.17), -1, 1);
          medidas.set(cena, { proporcao, largura: caixa.width });
        }
        atualizarMedidas = false;
      }

      const alvo = inclinacao.current;
      const passo = 1 - Math.exp(-limitar(agora - inicioQuadro, 8, 40) / 86);
      inicioQuadro = agora;
      const faltam = Math.abs(alvo.x - suavizada.x) + Math.abs(alvo.y - suavizada.y) > 0.008;
      suavizada = faltam
        ? { x: suavizada.x + (alvo.x - suavizada.x) * passo, y: suavizada.y + (alvo.y - suavizada.y) * passo }
        : alvo;
      const gesto = toqueDoRetrato.current;
      const retoque = Math.abs(gesto.x - retratoSuave.x) + Math.abs(gesto.y - retratoSuave.y)
        + Math.abs(gesto.aproximacao - retratoSuave.aproximacao) > 0.009;
      retratoSuave = retoque ? {
        x: retratoSuave.x + (gesto.x - retratoSuave.x) * passo,
        y: retratoSuave.y + (gesto.y - retratoSuave.y) * passo,
        aproximacao: retratoSuave.aproximacao + (gesto.aproximacao - retratoSuave.aproximacao) * passo,
      } : gesto;
      for (const [cena, medida] of medidas) {
        if (cena.classList.contains('foto-perfil')) {
          escreverRetrato(cena, medida.proporcao, medida.largura, suavizada, retratoSuave);
        } else {
          escreverCena(cena, camadas.get(cena)!, medida.proporcao, medida.largura, suavizada,
            pressionado?.cena === cena ? pressionado.ponto : neutro);
        }
      }
      if (faltam || retoque) agendar();
    }

    function agendar() {
      if (!quadro && visiveis.size && !document.hidden && !document.body.classList.contains('modal-aberto')) {
        quadro = requestAnimationFrame(rodar);
      }
    }

    function medir() {
      atualizarMedidas = true;
      agendar();
    }

    function encerrarToque() {
      if (!pressionado) return;
      delete pressionado.alvo.dataset.pressaoMobile;
      pressionado = null;
      agendar();
    }

    function pressionar(evento: PointerEvent) {
      if (evento.pointerType !== 'touch' || !evento.isPrimary || !(evento.target instanceof Element)) return;
      const alvo = evento.target.closest<HTMLElement>(seletorToque);
      if (!alvo || alvo.matches(':disabled') || alvo.closest('.foto-perfil')) return;
      encerrarToque();
      const cena = alvo.closest('.card-projeto')?.querySelector<HTMLElement>('.imagem-projeto') ?? null;
      const caixa = cena?.getBoundingClientRect();
      const ponto = caixa?.width && caixa.height ? {
        x: limitar((evento.clientX - caixa.left) * 2 / caixa.width - 1, -1, 1),
        y: limitar((evento.clientY - caixa.top) * 2 / caixa.height - 1, -1, 1),
      } : neutro;
      if (cena) {
        cena.style.setProperty('--toque-giro-x', `${(-ponto.y * 4.5).toFixed(2)}deg`);
        cena.style.setProperty('--toque-giro-y', `${(ponto.x * 5.5).toFixed(2)}deg`);
      }
      alvo.dataset.pressaoMobile = 'true';
      pressionado = { id: evento.pointerId, x: evento.clientX, y: evento.clientY, alvo, cena, ponto };
      agendar();
    }

    function verificarDeslocamento(evento: PointerEvent) {
      if (pressionado?.id === evento.pointerId &&
        Math.hypot(evento.clientX - pressionado.x, evento.clientY - pressionado.y) > 10) encerrarToque();
    }

    function soltar(evento: PointerEvent) {
      if (pressionado?.id === evento.pointerId) encerrarToque();
    }

    function suspender() {
      if (document.hidden || document.body.classList.contains('modal-aberto')) {
        cancelAnimationFrame(quadro);
        quadro = 0;
        encerrarToque();
      } else {
        medir();
      }
    }

    const redimensionar = new ResizeObserver(medir);
    const observador = new IntersectionObserver((entradas) => {
      for (const { target, isIntersecting } of entradas) {
        const cena = target as HTMLElement;
        if (isIntersecting) {
          visiveis.add(cena);
          redimensionar.observe(cena);
          if (cena.matches('.foto-perfil')) prepararRetrato(true);
        } else {
          visiveis.delete(cena);
          medidas.delete(cena);
          redimensionar.unobserve(cena);
        }
      }
      medir();
    }, { rootMargin: '110px 0px' });
    const modal = new MutationObserver(suspender);
    modal.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    cenas.forEach((cena) => observador.observe(cena));
    reagendar.current = agendar;
    window.addEventListener('scroll', medir, { passive: true, capture: true });
    window.addEventListener('resize', medir);
    window.visualViewport?.addEventListener('resize', medir);
    document.addEventListener('visibilitychange', suspender);
    document.addEventListener('pointerdown', pressionar, { passive: true });
    document.addEventListener('pointermove', verificarDeslocamento, { passive: true });
    document.addEventListener('pointerup', soltar, { passive: true });
    document.addEventListener('pointercancel', soltar, { passive: true });

    return () => {
      delete raiz.dataset.movimentoMobile;
      observador.disconnect();
      redimensionar.disconnect();
      modal.disconnect();
      reagendar.current = () => {};
      window.removeEventListener('scroll', medir, true);
      window.removeEventListener('resize', medir);
      window.visualViewport?.removeEventListener('resize', medir);
      document.removeEventListener('visibilitychange', suspender);
      document.removeEventListener('pointerdown', pressionar);
      document.removeEventListener('pointermove', verificarDeslocamento);
      document.removeEventListener('pointerup', soltar);
      document.removeEventListener('pointercancel', soltar);
      encerrarToque();
      cancelAnimationFrame(quadro);
    };
  }, [ativo]);

  useEffect(() => {
    if (disponivel) return;
    solicitacao.current++;
    escutar(0);
    definirEstado('desligada');
  }, [disponivel]);

  useEffect(() => {
    if (!disponivel || !escutando) return;
    let referencia: Vetor | null = null;
    let temporizador = 0;

    const receber = ({ beta, gamma }: DeviceOrientationEvent) => {
      if (beta === null || gamma === null || !Number.isFinite(beta) || !Number.isFinite(gamma)) return;
      if (!referencia) {
        referencia = { x: gamma, y: beta };
        clearTimeout(temporizador);
        definirEstado('ativa');
      }
      const x = eixo(gamma - referencia.x);
      const y = eixo(beta - referencia.y);
      const rotacao = (screen.orientation?.angle ?? window.orientation ?? 0) * Math.PI / 180;
      inclinacao.current = { x: x * Math.cos(rotacao) - y * Math.sin(rotacao), y: x * Math.sin(rotacao) + y * Math.cos(rotacao) };
      reagendar.current();
    };

    const recalibrar = () => {
      referencia = null;
      inclinacao.current = neutro;
      reagendar.current();
    };

    const visibilidade = () => {
      window.removeEventListener('deviceorientation', receber);
      clearTimeout(temporizador);
      recalibrar();
      if (!document.hidden) {
        window.addEventListener('deviceorientation', receber, { passive: true });
        temporizador = window.setTimeout(() => {
          if (!referencia) definirEstado('indisponivel');
        }, 2500);
      }
    };

    visibilidade();
    document.addEventListener('visibilitychange', visibilidade);
    window.addEventListener('orientationchange', recalibrar);
    screen.orientation?.addEventListener('change', recalibrar);
    return () => {
      clearTimeout(temporizador);
      window.removeEventListener('deviceorientation', receber);
      document.removeEventListener('visibilitychange', visibilidade);
      window.removeEventListener('orientationchange', recalibrar);
      screen.orientation?.removeEventListener('change', recalibrar);
      recalibrar();
    };
  }, [disponivel, escutando]);

  async function alternar() {
    const atual = ++solicitacao.current;
    if (!disponivel || !api || permissao.current === 'denied') return;
    if (estado === 'ativa' || estado === 'aguardando') {
      escutar(0);
      definirEstado('desligada');
      return;
    }
    definirEstado('aguardando');
    if (api.requestPermission && permissao.current === null) {
      try {
        permissao.current = await api.requestPermission() === 'granted' ? 'granted' : 'denied';
      } catch {
        permissao.current = 'denied';
      }
    }
    const autorizada = permissao.current !== 'denied';
    if (solicitacao.current !== atual) return;
    escutar(autorizada ? atual : 0);
    if (!autorizada) definirEstado('indisponivel');
  }

  const controle: ControleInclinacao = {
    disponivel, estado, alternar,
    podeAtivar: disponivel && estado === 'desligada' && permissao.current !== 'denied',
  };
  return { controle, retrato, mobile, ativo, atualizarRetrato };
}
