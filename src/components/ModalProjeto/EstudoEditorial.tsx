import { useState, type CSSProperties } from 'react';
import type { EstudoProjeto } from '../../data/estudosProjetos';
import { titulosEstudo } from '../../data/estudosProjetos';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import type { Idioma } from '../../idiomas/tipos';
import type { ArteEditorial, IlustracoesDoEstudo } from './ilustracoesEditoriais';
import './EstudoEditorial.css';

type PropriedadesEstudoEditorial = {
  artes: IlustracoesDoEstudo;
  descricaoCurta: string;
  estudo: EstudoProjeto;
  temEquipe: boolean;
};

const titulosObjetivo: Record<Idioma, string> = {
  pt: 'Objetivo',
  en: 'Objective',
  es: 'Objetivo',
  fr: 'Objectif',
  de: 'Ziel',
};

function IlustracaoEditorial({ arte, prioridade }: { arte: ArteEditorial; prioridade: boolean }) {
  const [estado, definirEstado] = useState<'pendente' | 'carregada' | 'indisponivel'>('pendente');
  const silhueta = { '--silhueta-editorial': `url("${arte.src}")` } as CSSProperties;

  return (
    <img
      className="ilustracao-editorial"
      src={arte.src}
      width={arte.largura}
      height={arte.altura}
      data-lado={arte.lado}
      data-carregada={estado === 'carregada'}
      style={silhueta}
      alt=""
      loading={prioridade ? 'eager' : 'lazy'}
      decoding="async"
      hidden={estado === 'indisponivel'}
      onLoad={() => definirEstado('carregada')}
      onError={() => definirEstado('indisponivel')}
    />
  );
}

function EstudoEditorial({ artes, descricaoCurta, estudo, temEquipe }: PropriedadesEstudoEditorial) {
  const { idioma, traducao } = useIdioma();
  const titulos = titulosEstudo[idioma];
  const topicos = [
    { id: 'problema', titulo: titulos.problema, texto: estudo.problema, arte: artes.problema },
    ...(artes.objetivo
      ? [{ id: 'objetivo', titulo: titulosObjetivo[idioma], texto: estudo.contexto, arte: artes.objetivo }]
      : []),
    { id: 'solucao', titulo: titulos.solucao, texto: estudo.solucao, arte: artes.solucao },
    {
      id: 'contribuicao',
      titulo: temEquipe ? titulos.contribuicao : traducao.projetos.desenvolvimentoAutoral,
      texto: estudo.contribuicao,
      arte: artes.contribuicao,
    },
    { id: 'resultado', titulo: titulos.resultado, texto: estudo.resultado, arte: artes.resultado },
  ];

  return (
    <div className="estudo-editorial">
      {artes.abertura ? (
        <div className="abertura-ilustrada">
          <IlustracaoEditorial arte={artes.abertura} prioridade />
          <p className="abertura-editorial">{estudo.contexto}</p>
        </div>
      ) : <p className="abertura-editorial">{descricaoCurta}</p>}
      {topicos.map(({ id, titulo, texto, arte }) => (
        <section className="topico-editorial" data-topico={id} key={id}>
          <h3>{titulo}</h3>
          <IlustracaoEditorial arte={arte} prioridade={!artes.abertura && id === 'problema'} />
          <p>{texto}</p>
        </section>
      ))}
    </div>
  );
}

export default EstudoEditorial;
