import { useRef, useState } from 'react';
import { projetos } from '../../data/projetos';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import { traduzirProjeto } from '../../idiomas/traducoes';
import type { Projeto } from '../../types/projeto';
import CardProjeto from '../CardProjeto/CardProjeto';
import ModalProjeto from '../ModalProjeto/ModalProjeto';

type PropriedadesSecaoProjetos = {
  aoDefinirDestinoControles: (elemento: HTMLElement | null) => void;
};

function SecaoProjetos({
  aoDefinirDestinoControles,
}: PropriedadesSecaoProjetos) {
  const { idioma, traducao } = useIdioma();
  const [idProjetoSelecionado, setIdProjetoSelecionado] =
    useState<string | null>(null);
  const [projetosExpandidos, setProjetosExpandidos] = useState(false);
  const acionadorModalRef = useRef<HTMLButtonElement | null>(null);
  // Emojis! permanece cadastrado para uma versão futura.
  const projetosTraduzidos = projetos
    .filter((projeto) => projeto.id !== "emojis")
    .map((projeto) => traduzirProjeto(projeto, idioma));
  const projetoSelecionado =
    projetosTraduzidos.find(({ id }) => id === idProjetoSelecionado) ?? null;

  const abrirModal = (projeto: Projeto, acionador: HTMLButtonElement) => {
    acionadorModalRef.current = acionador;
    setIdProjetoSelecionado(projeto.id);
  };

  const fecharModal = () => {
    acionadorModalRef.current?.focus({ preventScroll: true });
    acionadorModalRef.current = null;
    setIdProjetoSelecionado(null);
  };

  const renderizarLista = (lista: Projeto[]) => (
    <ul className="lista-cards-projetos" role="list">
      {lista.map((projeto) => (
        <li className="item-projeto" key={projeto.id}>
          <CardProjeto projeto={projeto} aoAbrirDetalhes={abrirModal} />
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <section
        id="projetos"
        className="secao-projetos"
        aria-labelledby="titulo-projetos"
      >
        <header className="cabecalho-projetos">
          <h2 id="titulo-projetos">{traducao.projetos.tituloSecao}</h2>
        </header>

        <div className="rolagem-projetos">
          {renderizarLista(projetosTraduzidos.slice(0, 4))}
          <button
            type="button"
            className="botao-acao botao-completo alternar-projetos"
            aria-controls="projetos-adicionais"
            aria-expanded={projetosExpandidos}
            onClick={() => setProjetosExpandidos((expandido) => !expandido)}
          >
            {projetosExpandidos
              ? traducao.projetos.verMenosProjetos
              : traducao.projetos.verMaisProjetos}
          </button>
          <div
            id="projetos-adicionais"
            className="projetos-adicionais"
            data-expandido={projetosExpandidos}
          >
            <div className="recorte-projetos-adicionais">
              {renderizarLista(projetosTraduzidos.slice(4))}
            </div>
          </div>
        </div>
      </section>

      {projetoSelecionado && (
        <ModalProjeto
          projeto={projetoSelecionado}
          aoFechar={fecharModal}
          aoDefinirDestinoControles={aoDefinirDestinoControles}
        />
      )}
    </>
  );
}

export default SecaoProjetos;
