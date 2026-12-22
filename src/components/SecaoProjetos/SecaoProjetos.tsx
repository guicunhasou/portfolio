import { useEffect, useRef, useState } from 'react';
import { projetos } from '../../data/projetos';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import { traduzirProjeto } from '../../idiomas/traducoes';
import type { Projeto } from '../../types/projeto';
import CardProjeto from '../CardProjeto/CardProjeto';
import { prepararDetalhes } from '../ModalProjeto/prepararDetalhes';
import { movimentoMobileAtivo } from '../../movimento/useMovimentoMobile';
import ModalProjeto from '../ModalProjeto/ModalProjeto';
import { escolherComposicaoDaPrevia, sortearComposicoes, type ComposicoesSelecionadas } from '../ModalProjeto/composicoesNarrativas';

type PropriedadesSecaoProjetos = {
  aoDefinirDestinoControles: (elemento: HTMLElement | null) => void;
};

type Abertura = { projeto: string; composicoes?: ComposicoesSelecionadas };

function abrirHomologacao(): Abertura | null {
  if (import.meta.env.MODE !== 'homologacao') return null;
  const consulta = new URLSearchParams(window.location.search);
  const projeto = consulta.get('projeto');
  const numero = projeto && escolherComposicaoDaPrevia(projeto, consulta.get('composicao'));
  return projeto && numero
    ? { projeto, composicoes: { desktop: numero, mobile: numero } }
    : null;
}

function SecaoProjetos({
  aoDefinirDestinoControles,
}: PropriedadesSecaoProjetos) {
  const { idioma, traducao } = useIdioma();
  const [abertura, definirAbertura] = useState(abrirHomologacao);
  const ultimasComposicoes = useRef<Record<string, ComposicoesSelecionadas | undefined>>(
    abertura?.composicoes ? { [abertura.projeto]: abertura.composicoes } : {},
  );
  useEffect(() => {
    if (!matchMedia('(any-pointer: coarse)').matches) return;
    const preparar = () => { if (!document.hidden) void prepararDetalhes().catch(() => {}); };
    const iniciar = () => window.requestIdleCallback
      ? window.requestIdleCallback(preparar, { timeout: 400 })
      : window.setTimeout(preparar, 260);
    const tarefa = iniciar();
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(tarefa);
      else clearTimeout(tarefa);
    };
  }, []);
  const acionadorModalRef = useRef<HTMLButtonElement | null>(null);
  // Emojis! permanece cadastrado para uma versão futura.
  const projetosTraduzidos = projetos
    .filter((projeto) => projeto.id !== "emojis")
    .map((projeto) => traduzirProjeto(projeto, idioma));
  const projetoSelecionado =
    projetosTraduzidos.find(({ id }) => id === abertura?.projeto) ?? null;

  const abrirModal = (projeto: Projeto, acionador: HTMLButtonElement) => {
    acionadorModalRef.current = acionador;
    const composicoes = sortearComposicoes(projeto.id, ultimasComposicoes.current[projeto.id]);
    ultimasComposicoes.current[projeto.id] = composicoes;
    definirAbertura({ projeto: projeto.id, composicoes });
  };

  const fecharModal = () => {
    acionadorModalRef.current?.focus({ preventScroll: true });
    if (import.meta.env.MODE === 'homologacao' && !acionadorModalRef.current && abertura) {
      document.getElementById(`titulo-card-${abertura.projeto}`)?.closest('article')
        ?.querySelector('button')?.focus();
    }
    acionadorModalRef.current = null;
    definirAbertura(null);
  };

  return (
    <>
      <section
        id="projetos"
        className="secao-projetos"
        aria-labelledby="titulo-projetos"
        onPointerDown={(evento) => {
          if (evento.pointerType === 'touch' && movimentoMobileAtivo()) void prepararDetalhes().catch(() => {});
        }}
      >
        <header className="cabecalho-projetos">
          <h2 id="titulo-projetos">{traducao.projetos.tituloSecao}</h2>
        </header>

        <div className="rolagem-projetos">
          <ul className="lista-cards-projetos" role="list">
            {projetosTraduzidos.map((projeto) => (
              <li className="item-projeto" key={projeto.id}>
                <CardProjeto projeto={projeto} aoAbrirDetalhes={abrirModal} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {projetoSelecionado && (
        <ModalProjeto
          projeto={projetoSelecionado}
          composicoes={abertura?.composicoes}
          origem={acionadorModalRef.current}
          aoFechar={fecharModal}
          aoDefinirDestinoControles={aoDefinirDestinoControles}
        />
      )}
    </>
  );
}

export default SecaoProjetos;
