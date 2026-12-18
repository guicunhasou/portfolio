import { estudosProjetos, titulosEstudo, topicosEstudo } from '../../data/estudosProjetos';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import type { Projeto } from '../../types/projeto';
import EstudoEditorial from './EstudoEditorial';
import { ilustracoesEditoriais } from './ilustracoesEditoriais';

function DetalhesProjeto({ projeto }: { projeto: Projeto }) {
  const { idioma, traducao } = useIdioma();
  const estudo = estudosProjetos[projeto.id]?.[idioma];
  const titulos = titulosEstudo[idioma];
  const temEquipe = Boolean(projeto.colaboradores?.length);
  const artes = ilustracoesEditoriais[projeto.id];
  const editorial = estudo && artes;

  return (
    <div className="detalhes-projeto-modal" data-estudo-editorial={editorial ? projeto.id : undefined}>
      {editorial ? (
        <EstudoEditorial artes={editorial} descricaoCurta={projeto.descricaoCurta} estudo={estudo} temEquipe={temEquipe} />
      ) : (
        <>
          <p className="contexto-estudo">{estudo?.contexto ?? projeto.descricaoCompleta}</p>
          {estudo ? (
            <div className="estudo-projeto">
              {topicosEstudo.filter((topico) => topico !== 'contexto').map((topico) => (
                <section className="topico-estudo" key={topico}>
                  <h3>
                    {topico === 'contribuicao' && !temEquipe
                      ? traducao.projetos.desenvolvimentoAutoral
                      : titulos[topico]}
                  </h3>
                  <p>{estudo[topico]}</p>
                </section>
              ))}
            </div>
          ) : projeto.contribuicao?.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
        </>
      )}
      {projeto.tags.length > 0 && (
        <ul className="tags-modal" role="list" aria-label={traducao.projetos.tecnologiasCompetencias}>
          {projeto.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}
    </div>
  );
}

export default DetalhesProjeto;
