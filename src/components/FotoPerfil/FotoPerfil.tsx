import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import fotoPerfil from '../../assets/imagens/perfil.webp';
import fotoPerfil480 from '../../assets/imagens/perfil-480.webp';
import fotoPerfil800 from '../../assets/imagens/perfil-800.webp';
import fundoPerfil from '../../assets/imagens/retrato-fundo-2286.webp';
import mascaraPerfil from '../../assets/imagens/retrato-mascara-2286.png';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import { rotulosInclinacao } from '../../movimento/rotulosInclinacao';
import type { ToqueRetrato } from '../../movimento/cenasMobile';
import type { ControleInclinacao } from '../../movimento/useMovimentoMobile';
import { useGestoRetrato } from '../../movimento/useGestoRetrato';
import './FotoPerfil.css';

export type RetratoMobile = {
  preparar: boolean;
  toque: boolean;
  ativo: boolean;
  inclinacao: ControleInclinacao;
  atualizar: (toque: ToqueRetrato) => void;
};

const fontesRetrato = {
  src: fotoPerfil,
  srcSet: `${fotoPerfil480} 480w, ${fotoPerfil800} 800w, ${fotoPerfil} 1254w`,
  sizes: '(min-width: 1025px) 360px, (min-width: 681px) 460px, 345px',
  width: 1254,
  height: 1254,
};

const consultaParallax = '(min-width: 1025px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function decodificar(src: string) {
  const recurso = new Image();
  recurso.src = src;
  return recurso.decode();
}

function FotoPerfil({ mobile }: { mobile: RetratoMobile }) {
  const { idioma, traducao } = useIdioma();
  const rotulos = rotulosInclinacao[idioma];
  const gesto = useGestoRetrato(mobile.ativo, mobile.atualizar);
  const quadro = useRef<number | null>(null);
  const ponto = useRef({ x: 0, y: 0 });
  const preparacao = useRef(false);
  const [planosProntos, definirPlanosProntos] = useState(false);

  const prepararPlanos = useCallback(() => {
    if (preparacao.current) return;
    preparacao.current = true;
    void Promise.all([decodificar(fundoPerfil), decodificar(mascaraPerfil)])
      .then(() => definirPlanosProntos(true))
      .catch(() => { /* O retrato original continua disponível se algum plano falhar. */ });
  }, []);

  useEffect(() => {
    if (mobile.preparar) prepararPlanos();
  }, [mobile.preparar, prepararPlanos]);

  function cancelarQuadro() {
    if (quadro.current === null) return;
    cancelAnimationFrame(quadro.current);
    quadro.current = null;
  }

  useEffect(() => cancelarQuadro, []);

  function mover(evento: PointerEvent<HTMLElement>) {
    const { pausarAnimacoes, reduzirMovimento } = document.documentElement.dataset;
    if (evento.pointerType !== 'mouse' || pausarAnimacoes === 'true' || reduzirMovimento === 'true'
      || !window.matchMedia(consultaParallax).matches) return;

    const figura = evento.currentTarget;
    ponto.current = { x: evento.clientX, y: evento.clientY };
    if (!figura.dataset.retratoAtivo) figura.dataset.retratoAtivo = 'true';

    prepararPlanos();

    if (quadro.current !== null) return;
    quadro.current = requestAnimationFrame(() => {
      quadro.current = null;
      const { left, top, width, height } = figura.getBoundingClientRect();
      const limitar = (valor: number) => Math.max(-1, Math.min(1, valor));
      figura.style.setProperty('--retrato-x', String(limitar(2 * (ponto.current.x - left) / width - 1)));
      figura.style.setProperty('--retrato-y', String(limitar(2 * (ponto.current.y - top) / height - 1)));
    });
  }

  function repousar(evento: PointerEvent<HTMLElement>) {
    cancelarQuadro();
    const figura = evento.currentTarget;
    delete figura.dataset.retratoAtivo;
    figura.style.removeProperty('--retrato-x');
    figura.style.removeProperty('--retrato-y');
  }

  return (
    <figure
      ref={gesto.figura}
      className="foto-perfil"
      data-retrato-toque={mobile.toque ? '' : undefined}
      onPointerDown={gesto.iniciar}
      onPointerMove={(evento) => {
        if (evento.pointerType === 'touch') gesto.arrastar(evento);
        else mover(evento);
      }}
      onPointerUp={gesto.soltar}
      onPointerLeave={repousar}
      onPointerCancel={(evento) => {
        gesto.soltar(evento);
        repousar(evento);
      }}
      onLostPointerCapture={gesto.soltar}
      onContextMenu={(evento) => { if (mobile.toque) evento.preventDefault(); }}
      onDragStart={(evento) => { if (mobile.toque) evento.preventDefault(); }}
    >
      <img {...fontesRetrato} alt={traducao.perfil.fotoAlt} draggable={mobile.toque ? false : undefined} />
      {planosProntos && (
        <div className="retrato-planos" aria-hidden="true" style={{ '--retrato-mascara': `url("${mascaraPerfil}")` } as CSSProperties}>
          <img src={fundoPerfil} className="retrato-fundo" alt="" width="800" height="800" draggable={mobile.toque ? false : undefined} />
          <img {...fontesRetrato} className="retrato-pessoa" alt="" draggable={mobile.toque ? false : undefined} />
        </div>
      )}
      {mobile.inclinacao.disponivel && (
        <button
          type="button"
          className="acionador-retrato"
          aria-label={rotulos.retrato}
          aria-disabled={!mobile.inclinacao.podeAtivar}
          tabIndex={mobile.inclinacao.podeAtivar ? 0 : -1}
          onClick={(evento) => {
            if ((!gesto.consumiu.current || evento.detail === 0) && mobile.inclinacao.podeAtivar) {
              mobile.inclinacao.alternar();
            }
          }}
        />
      )}
    </figure>
  );
}

export default FotoPerfil;
