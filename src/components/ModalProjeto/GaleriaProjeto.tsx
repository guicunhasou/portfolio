import { useState } from 'react';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import type { Projeto } from '../../types/projeto';

function GaleriaProjeto({ projeto }: { projeto: Projeto }) {
  const { traducao } = useIdioma();
  const [indiceImagem, setIndiceImagem] = useState(0);
  const imagens = projeto.imagensModal ?? [];
  const imagem = imagens[indiceImagem];
  const posicao = traducao.projetos.posicaoImagem
    .replace('{atual}', String(indiceImagem + 1))
    .replace('{total}', String(imagens.length));

  const navegar = (passo: number) => {
    setIndiceImagem((atual) => (atual + passo + imagens.length) % imagens.length);
  };

  return (
    <div className="galeria-modal" role="group" aria-label={`${traducao.projetos.imagensProjeto} ${projeto.nome}`}>
      {imagem ? (
        <picture className="imagem-modal">
          {imagem.srcMobile && (
            <source media="(max-width: 42.5rem)" srcSet={imagem.srcMobile} />
          )}
          <img
            src={imagem.src}
            srcSet={imagem.srcSet}
            sizes={imagem.srcSet ? '(min-width: 1025px) min(84vw, 68rem), 92vw' : undefined}
            alt={imagem.textoAlternativo}
            decoding="async"
          />
        </picture>
      ) : projeto.imagem ? (
        <div className="imagem-modal">
          <img src={projeto.imagem} alt={projeto.textoAlternativo} decoding="async" />
        </div>
      ) : (
        <p>{traducao.projetos.previaAtualizacao}</p>
      )}
      {imagens.length > 1 && (
        <div className="controles-galeria">
          <button
            className="botao-acao botao-galeria"
            type="button"
            aria-label={traducao.projetos.imagemAnterior}
            onClick={() => navegar(-1)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span aria-live="polite" aria-atomic="true">{posicao}</span>
          <button
            className="botao-acao botao-galeria"
            type="button"
            aria-label={traducao.projetos.proximaImagem}
            onClick={() => navegar(1)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default GaleriaProjeto;
