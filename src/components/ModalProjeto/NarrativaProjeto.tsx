import { Fragment, type CSSProperties } from 'react';
import { arquivosNarrativa } from './arquivosNarrativa';
import { artesNarrativas, type IlustracaoNarrativa } from './artesNarrativas';
import type { ComposicoesSelecionadas, FormatoComposicao } from './composicoesNarrativas';
import './NarrativaProjeto.css';

function ImagemNarrativa({ arte, formato }: { arte: IlustracaoNarrativa; formato: FormatoComposicao }) {
  const arquivo = arquivosNarrativa[arte.arquivo];
  const estilo = {
    '--largura-arte': arte.largura,
    '--respiro-arte': arte.respiro,
    '--forma-arte': arte.lado === 'centro' ? undefined : arquivo[arte.lado],
    '--liberar-arte': arte.liberar,
  } as CSSProperties;

  return (
    <img
      className="arte-narrativa"
      data-formato={formato}
      data-lado={arte.lado}
      src={arquivo.src}
      width={arquivo.largura}
      height={arquivo.altura}
      alt=""
      loading="lazy"
      decoding="async"
      style={estilo}
    />
  );
}

function NarrativaProjeto({
  projeto, paragrafos, composicoes,
}: {
  projeto: string;
  paragrafos: readonly string[];
  composicoes?: ComposicoesSelecionadas;
}) {
  const artes = artesNarrativas[projeto];
  const mobile = artes?.mobile[composicoes?.mobile ?? 1];
  const desktop = artes?.desktop[composicoes?.desktop ?? 1];
  return (
    <div
      className="narrativa-projeto"
      data-composicao-mobile={composicoes?.mobile}
      data-composicao-desktop={composicoes?.desktop}
    >
      {paragrafos.map((paragrafo, indice) => {
        const arteMobile = mobile?.find((arte) => arte.paragrafo === indice);
        const arteDesktop = desktop?.find((arte) => arte.paragrafo === indice);
        return (
          <Fragment key={indice}>
            {arteMobile && <ImagemNarrativa arte={arteMobile} formato="mobile" />}
            {arteDesktop && <ImagemNarrativa arte={arteDesktop} formato="desktop" />}
            <p className={indice === 0 ? 'inicio-narrativa' : undefined}>{paragrafo}</p>
          </Fragment>
        );
      })}
    </div>
  );
}

export default NarrativaProjeto;
