import { estudosProjetos, titulosEstudo, topicosEstudo } from '../../data/estudosProjetos';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import type { Projeto } from '../../types/projeto';
import IconeAcao from '../IconeAcao/IconeAcao';

function DetalhesProjeto({ projeto }: { projeto: Projeto }) {
  const { idioma, traducao } = useIdioma();
  const estudo = estudosProjetos[projeto.id]?.[idioma];
  const titulos = titulosEstudo[idioma];
  const colaboradores = projeto.colaboradores ?? [];
  const links = projeto.links.filter((link) => link.tipo !== 'site');
  const novaAba = ` (${traducao.geral.abreNovaAba})`;

  return (
    <div className="detalhes-projeto-modal">
      {estudo ? (
        <div className="estudo-projeto">
          {topicosEstudo.map((topico) => (
            <section className="topico-estudo" data-topico={topico} key={topico}>
              <h3>{titulos[topico]}</h3>
              <p>{estudo[topico]}</p>
              {topico === 'resultado' && projeto.reconhecimento && (
                <a
                  className="link-discreto reconhecimento-estudo"
                  href={projeto.reconhecimento.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {projeto.reconhecimento.rotulo}
                  <span className="somente-leitor">{novaAba}</span>
                </a>
              )}
            </section>
          ))}
        </div>
      ) : (
        <>
          <p>{projeto.descricaoCompleta}</p>
          {projeto.contribuicao?.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
          {projeto.reconhecimento && (
            <a className="link-discreto" href={projeto.reconhecimento.url} target="_blank" rel="noopener noreferrer">
              {projeto.reconhecimento.rotulo}
              <span className="somente-leitor">{novaAba}</span>
            </a>
          )}
        </>
      )}
      {colaboradores.length > 0 && (
        <p className="creditos-estudo">
          {traducao.projetos.colaboracaoCom}{' '}
          {colaboradores.map((colaborador, indice) => (
            <span key={colaborador.nome}>
              {indice > 0 && (indice === colaboradores.length - 1
                ? traducao.projetos.conjuncaoColaboradores
                : ', ')}
              {colaborador.url ? (
                <a
                  className="link-discreto"
                  href={colaborador.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${traducao.projetos.linkedinDe} ${colaborador.nome}${novaAba}`}
                >
                  {colaborador.nome}
                </a>
              ) : colaborador.nome}
            </span>
          ))}
          {'.'}
        </p>
      )}
      {projeto.tags.length > 0 && (
        <ul className="tags-modal" role="list" aria-label={traducao.projetos.tecnologiasCompetencias}>
          {projeto.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}
      {links.length > 0 && (
        <ul className="links-modal" role="list" aria-label={traducao.projetos.linksProjeto}>
          {links.map((link) => (
            <li key={`${link.tipo}-${link.rotulo}`}>
              {link.url ? (
                <a className="botao-acao botao-completo" href={link.url} target="_blank" rel="noopener noreferrer">
                  <IconeAcao tipo={link.tipo} />
                  {link.rotulo}
                  <span className="somente-leitor">{novaAba}</span>
                </a>
              ) : (
                <span>
                  {link.rotulo} ({traducao.geral.linkEmBreve})
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DetalhesProjeto;
