import { lazy, Suspense, useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import experiencias from '../../data/experiencias';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import type { Projeto } from '../../types/projeto';
import CabecalhoProjeto from './CabecalhoProjeto';
import ExperienciaIncorporada from './ExperienciaIncorporada';
import GaleriaProjeto from './GaleriaProjeto';
import type { ComposicoesSelecionadas } from './composicoesNarrativas';

type PropriedadesModalProjeto = {
  projeto: Projeto;
  composicoes?: ComposicoesSelecionadas;
  aoFechar: () => void;
  aoDefinirDestinoControles: (elemento: HTMLElement | null) => void;
};

type EstadoDemonstracao = 'inicial' | 'aberta' | 'recolhida';

const DetalhesProjeto = lazy(() => import('./DetalhesProjeto'));

function ModalProjeto({ projeto, composicoes, aoFechar, aoDefinirDestinoControles }: PropriedadesModalProjeto) {
  const { traducao } = useIdioma();
  const rotulos = traducao.projetos.experiencia;
  const experiencia = experiencias[projeto.id];
  const incorporacao = experiencia?.incorporacao;
  const urlPublica = experiencia
    ? `https://guicunha.com.br${experiencia.caminhoPublico}`
    : projeto.links.find(({ tipo }) => tipo === 'site')?.url;
  const dialogoRef = useRef<HTMLDialogElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);
  const demonstracaoRef = useRef<HTMLButtonElement>(null);
  const [demonstracao, setDemonstracao] = useState<EstadoDemonstracao>('inicial');
  const [falhou, setFalhou] = useState(false);
  const demonstrando = demonstracao === 'aberta';
  const imagemPrevia = experiencia?.imagemPrevia;
  const temPrevia = Boolean(incorporacao || imagemPrevia || projeto.imagensModal?.length);
  const areaId = `area-${projeto.id}`;
  const tituloId = `titulo-modal-${projeto.id}`;

  useLayoutEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) {
      return;
    }

    const viewport = window.visualViewport;
    const ajustarViewport = () => {
      const viewportSemZoom = viewport && viewport.height > 0 && viewport.scale === 1 ? viewport : null;
      dialogo.style.setProperty('--altura-visual-modal', viewportSemZoom ? `${viewportSemZoom.height}px` : '100dvh');
      dialogo.style.setProperty('--topo-visual-modal', `${viewportSemZoom?.offsetTop ?? 0}px`);
    };

    ajustarViewport();
    window.addEventListener('resize', ajustarViewport);
    viewport?.addEventListener('resize', ajustarViewport);
    viewport?.addEventListener('scroll', ajustarViewport);
    document.body.classList.add('modal-aberto');
    if (!dialogo.open) {
      dialogo.showModal();
    }
    fecharRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener('resize', ajustarViewport);
      viewport?.removeEventListener('resize', ajustarViewport);
      viewport?.removeEventListener('scroll', ajustarViewport);
      document.body.classList.remove('modal-aberto');
    };
  }, []);

  const fechar = () => {
    dialogoRef.current?.close();
    aoFechar();
  };

  const alternarDemonstracao = () => {
    setDemonstracao(demonstrando ? 'recolhida' : 'aberta');
    demonstracaoRef.current?.focus({ preventScroll: true });
  };

  const tratarFalha = useCallback(() => {
    const iframe = dialogoRef.current?.querySelector('iframe');
    if (iframe && document.activeElement === iframe) {
      demonstracaoRef.current?.focus({ preventScroll: true });
    }
    setFalhou(true);
  }, []);

  const tentarNovamente = () => {
    demonstracaoRef.current?.focus({ preventScroll: true });
    setFalhou(false);
  };

  const conterFoco = (evento: KeyboardEvent<HTMLDialogElement>) => {
    if (evento.key !== 'Tab' || evento.defaultPrevented) {
      return;
    }

    const focaveis = Array.from(evento.currentTarget.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], iframe, [tabindex="0"]',
    )).filter((elemento) =>
      elemento.tabIndex >= 0 && elemento.getClientRects().length > 0 &&
      getComputedStyle(elemento).visibility === 'visible',
    );

    const primeiro = focaveis[0];
    const ultimo = focaveis.at(-1);
    const atual = document.activeElement;
    if (evento.shiftKey && atual === primeiro && ultimo) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && atual === ultimo && primeiro) {
      evento.preventDefault();
      primeiro.focus();
    }
  };

  return (
    <dialog
      className="modal-projeto"
      ref={dialogoRef}
      aria-labelledby={tituloId}
      data-demonstrando={demonstrando}
      onCancel={(evento) => {
        evento.preventDefault();
        fechar();
      }}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) {
          fechar();
        }
      }}
      onKeyDown={conterFoco}
    >
      <div className="conteudo-modal">
        <CabecalhoProjeto
          projeto={projeto}
          tituloId={tituloId}
          areaId={areaId}
          urlPublica={urlPublica}
          rotuloDemonstracao={temPrevia ? (incorporacao ? rotulos.experimentar : rotulos.verPrevia) : undefined}
          demonstrando={demonstrando}
          botaoDemonstracao={demonstracaoRef}
          botaoFechar={fecharRef}
          aoAlternarDemonstracao={alternarDemonstracao}
          aoFechar={fechar}
        />

        <div className="area-modal" id={areaId}>
          <section className="painel-texto-modal" aria-label={traducao.projetos.conteudoProjeto} tabIndex={0} hidden={demonstrando}>
            <Suspense fallback={<p role="status">{rotulos.carregandoSobre}</p>}>
              <DetalhesProjeto projeto={projeto} composicoes={composicoes} />
            </Suspense>
          </section>

          {demonstracao !== 'inicial' && (
            <section className="painel-experiencia" aria-label={rotulos.verPrevia} hidden={!demonstrando}>
              <div className="palco-experiencia">
                <div className="moldura-dispositivo" data-dispositivo={experiencia?.dispositivo ?? 'macbook'}>
                  <div className="tela-dispositivo">
                    {incorporacao && !falhou
                      ? <ExperienciaIncorporada incorporacao={incorporacao} nome={projeto.nome} aoFalhar={tratarFalha} />
                      : imagemPrevia ? (
                        <img
                          className="captura-dispositivo"
                          src={imagemPrevia}
                          alt={rotulos.capturaProjeto.replace('{projeto}', projeto.nome)}
                          decoding="async"
                        />
                      ) : <GaleriaProjeto projeto={projeto} />}
                  </div>
                </div>
                {incorporacao && !falhou && (
                  <button type="button" className="botao-acao acao-modal saida-experiencia" onClick={alternarDemonstracao}>
                    {rotulos.voltar}
                  </button>
                )}
              </div>
              {falhou && (
                <div className="aviso-experiencia">
                  <p role="status">{rotulos.indisponivel}</p>
                  <button type="button" className="botao-acao acao-modal" onClick={tentarNovamente}>
                    {rotulos.tentarNovamente}
                  </button>
                </div>
              )}
              {!incorporacao && urlPublica && <p className="aviso-experiencia">{rotulos.somenteExterno.replace('{projeto}', projeto.nome)}</p>}
            </section>
          )}
        </div>
      </div>
      <div className="destino-controles-modal" ref={aoDefinirDestinoControles} />
    </dialog>
  );
}

export default ModalProjeto;
