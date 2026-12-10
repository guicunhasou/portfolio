import { useIdioma } from '../../idiomas/IdiomaContexto';
import type { Projeto } from '../../types/projeto';

type PropriedadesCardProjeto = {
  projeto: Projeto;
  aoAbrirDetalhes: (projeto: Projeto, acionador: HTMLButtonElement) => void;
};

function CardProjeto({
  projeto,
  aoAbrirDetalhes,
}: PropriedadesCardProjeto) {
  const { traducao } = useIdioma();
  const idTitulo = `titulo-card-${projeto.id}`;

  return (
    <article className="card-projeto" aria-labelledby={idTitulo}>
      <button
        className="acionador-card"
        type="button"
        aria-haspopup="dialog"
        onClick={(evento) => aoAbrirDetalhes(projeto, evento.currentTarget)}
      >
        <span className="somente-leitor">
          {traducao.projetos.verDetalhes} {projeto.nome}
        </span>
      </button>

      <div className="imagem-projeto">
        {projeto.imagem ? (
          <img
            src={projeto.imagem}
            srcSet={projeto.imagemSrcSet}
            sizes={projeto.imagemSrcSet
              ? '(min-width: 1025px) 400px, (min-width: 681px) 46vw, 92vw'
              : undefined}
            alt={projeto.textoAlternativo}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="imagem-projeto-indisponivel">
            <span className="simbolo-projeto" aria-hidden="true">
              ✦
            </span>
            <strong>{projeto.nome}</strong>
          </div>
        )}
      </div>

      <div className="conteudo-projeto">
        <div className="textos-projeto">
          <h3 id={idTitulo}>{projeto.nome}</h3>
          <p>{projeto.descricaoCurta}</p>
        </div>
      </div>
    </article>
  );
}

export default CardProjeto;
