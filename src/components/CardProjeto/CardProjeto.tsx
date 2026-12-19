import type { CSSProperties } from 'react';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import { camadasCapas, type CamadaCapa } from '../../data/camadasCapas';
import { descricoesCards } from '../../data/descricoesCards';
import type { Projeto } from '../../types/projeto';
import { useParallaxCapa } from './useParallaxCapa';

type PropriedadesCardProjeto = {
  projeto: Projeto;
  aoAbrirDetalhes: (projeto: Projeto, acionador: HTMLButtonElement) => void;
};

function RecorteCapa({ camada }: { camada: CamadaCapa }) {
  const { desktop, amplo, forca, papel, dimensoes } = camada;
  const posicao = {
    '--arte-x': `${desktop[0]}%`,
    '--arte-y': `${desktop[1]}%`,
    '--arte-largura': `${desktop[2]}%`,
    '--arte-x-amplo': `${amplo[0]}%`,
    '--arte-y-amplo': `${amplo[1]}%`,
    '--arte-largura-ampla': `${amplo[2]}%`,
    '--arte-forca': `${forca}px`,
  } as CSSProperties;

  return (
    <div className="camada-parallax" data-papel={papel} style={posicao}>
      <img
        className="recorte-capa"
        src={camada.src}
        srcSet={camada.fontes}
        sizes={`(min-width: 1025px) ${Math.ceil(292 * desktop[2] / 100)}px, (min-width: 681px) ${amplo[2] * 0.46}vw, ${amplo[2] * 0.92}vw`}
        width={dimensoes[0]}
        height={dimensoes[1]}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function CardProjeto({ projeto, aoAbrirDetalhes }: PropriedadesCardProjeto) {
  const { idioma, traducao } = useIdioma();
  const descricao = descricoesCards[projeto.id]?.[idioma];
  const idTitulo = `titulo-card-${projeto.id}`;
  const idDescricao = `descricao-card-${projeto.id}`;
  const camadas = camadasCapas[projeto.id];
  const { mover, repousar, cenaRef } = useParallaxCapa();

  return (
    <article
      className="card-projeto"
      data-projeto={projeto.id}
      aria-labelledby={idTitulo}
      onPointerMove={camadas ? mover : undefined}
      onPointerLeave={camadas ? repousar : undefined}
      onPointerCancel={camadas ? repousar : undefined}
    >
      <button
        className="acionador-card"
        type="button"
        aria-haspopup="dialog"
        aria-describedby={idDescricao}
        onClick={(evento) => aoAbrirDetalhes(projeto, evento.currentTarget)}
      >
        <span className="somente-leitor">
          {traducao.projetos.verDetalhes} {projeto.nome}
        </span>
      </button>

      <div ref={cenaRef} className="imagem-projeto" aria-hidden={camadas ? true : undefined}>
        {camadas ? (
          <>
            <div className="grafismo-capa" />
            {camadas.map((camada) => <RecorteCapa key={camada.src} camada={camada} />)}
          </>
        ) : projeto.imagem ? (
          <img
            className="capa-unica"
            src={projeto.imagem}
            srcSet={projeto.imagemSrcSet}
            sizes={projeto.imagemSrcSet
              ? '(min-width: 1025px) 400px, (min-width: 681px) 46vw, 92vw'
              : undefined}
            alt={projeto.textoAlternativo}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>

      <div className="conteudo-projeto">
        <div className="textos-projeto">
          <h3 id={idTitulo}>{projeto.nome}</h3>
          <p id={idDescricao}>
            {descricao?.compacta ? (
              <>
                <span className="descricao-principal">{descricao.principal}</span>
                <span className="descricao-compacta">{descricao.compacta}</span>
              </>
            ) : descricao?.principal ?? projeto.descricaoCurta}
          </p>
        </div>
      </div>
    </article>
  );
}

export default CardProjeto;
