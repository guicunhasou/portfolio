import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import fotoPerfil from '../../assets/imagens/perfil.webp';
import fotoPerfil480 from '../../assets/imagens/perfil-480.webp';
import fotoPerfil800 from '../../assets/imagens/perfil-800.webp';
import fundoPerfil from '../../assets/imagens/retrato-fundo-2286.webp';
import mascaraPerfil from '../../assets/imagens/retrato-mascara-2286.png';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import './FotoPerfil.css';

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

function FotoPerfil() {
  const { traducao } = useIdioma();
  const quadro = useRef<number | null>(null);
  const ponto = useRef({ x: 0, y: 0 });
  const preparacao = useRef(false);
  const [planosProntos, definirPlanosProntos] = useState(false);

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

    if (!preparacao.current) {
      preparacao.current = true;
      void Promise.all([decodificar(fundoPerfil), decodificar(mascaraPerfil)])
        .then(() => definirPlanosProntos(true))
        .catch(() => { /* O retrato original continua disponível se algum plano falhar. */ });
    }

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
    <figure className="foto-perfil" onPointerMove={mover} onPointerLeave={repousar} onPointerCancel={repousar}>
      <img {...fontesRetrato} alt={traducao.perfil.fotoAlt} />
      {planosProntos && (
        <div className="retrato-planos" aria-hidden="true" style={{ '--retrato-mascara': `url("${mascaraPerfil}")` } as CSSProperties}>
          <img src={fundoPerfil} className="retrato-fundo" alt="" width="800" height="800" />
          <img {...fontesRetrato} className="retrato-pessoa" alt="" />
        </div>
      )}
    </figure>
  );
}

export default FotoPerfil;
