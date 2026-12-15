import type { Ref } from 'react';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import type { Projeto } from '../../types/projeto';
import IconeAcao from '../IconeAcao/IconeAcao';

type PropriedadesCabecalho = {
  projeto: Projeto;
  tituloId: string;
  areaId: string;
  urlPublica?: string;
  rotuloDemonstracao?: string;
  demonstrando: boolean;
  botaoDemonstracao: Ref<HTMLButtonElement>;
  botaoFechar: Ref<HTMLButtonElement>;
  aoAlternarDemonstracao: () => void;
  aoFechar: () => void;
};

function CabecalhoProjeto({
  projeto, tituloId, areaId, urlPublica, rotuloDemonstracao, demonstrando,
  botaoDemonstracao, botaoFechar, aoAlternarDemonstracao, aoFechar,
}: PropriedadesCabecalho) {
  const { traducao } = useIdioma();
  const { experiencia, projetoEmGrupo, conjuncaoColaboradores, linkedinDe, acoesProjeto, fechar } = traducao.projetos;
  const colaboradores = projeto.colaboradores ?? [];
  const links = projeto.links.filter(({ tipo }) => tipo !== 'site' && tipo !== 'video');
  const novaAba = ` (${traducao.geral.abreNovaAba})`;

  return (
    <header className="cabecalho-modal">
      <div className="titulo-e-fechar">
        <h2 id={tituloId}>{projeto.nome}</h2>
        <button className="botao-acao acao-modal botao-fechar" type="button" aria-label={fechar} ref={botaoFechar} onClick={aoFechar}>
          <IconeAcao tipo="fechar" />
        </button>
      </div>
      <div className="acoes-modal" role="group" aria-label={acoesProjeto}>
        {rotuloDemonstracao && (
          <button
            className="botao-acao acao-modal acao-demonstracao"
            type="button"
            ref={botaoDemonstracao}
            aria-controls={areaId}
            onClick={aoAlternarDemonstracao}
          >
            {demonstrando ? experiencia.voltar : rotuloDemonstracao}
          </button>
        )}
        {urlPublica && (
          <a className="botao-acao acao-modal" href={urlPublica} target="_blank" rel="noopener noreferrer" aria-label={experiencia.abrir} title={experiencia.abrir}>
            <IconeAcao tipo="outro" />
            <span className="rotulo-link-projeto">{experiencia.abrirCurto}</span>
          </a>
        )}
        {links.map((link) => link.url && (
          <a
            className="botao-acao acao-modal"
            key={`${link.tipo}-${link.url}`}
            href={link.url}
            title={link.rotulo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconeAcao tipo={link.tipo} />
            <span className="rotulo-link-projeto">{link.rotulo}</span>
            <span className="somente-leitor">{novaAba}</span>
          </a>
        ))}
      </div>
      {colaboradores.length > 0 && !demonstrando && (
        <p className="creditos-estudo">
          {projetoEmGrupo}{' '}
          {colaboradores.map((colaborador, indice) => (
            <span key={colaborador.nome}>
              {indice > 0 && (indice === colaboradores.length - 1 ? conjuncaoColaboradores : ', ')}
              {colaborador.url ? (
                <a
                  className="link-discreto"
                  href={colaborador.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${linkedinDe} ${colaborador.nome}${novaAba}`}
                >
                  {colaborador.nome}
                </a>
              ) : colaborador.nome}
            </span>
          ))}
        </p>
      )}
    </header>
  );
}

export default CabecalhoProjeto;
