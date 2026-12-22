import { Suspense, useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import experiencias from '../../data/experiencias';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import { movimentoMobileAtivo } from '../../movimento/useMovimentoMobile';
import { capturarCard, transicaoModalMobile, type TransicaoMobile } from '../../movimento/transicaoModalMobile';
import type { Projeto } from '../../types/projeto';
import CabecalhoProjeto from './CabecalhoProjeto';
import ExperienciaIncorporada from './ExperienciaIncorporada';
import GaleriaProjeto from './GaleriaProjeto';
import type { ComposicoesSelecionadas } from './composicoesNarrativas';

type PropriedadesModalProjeto = {
  projeto: Projeto;
  origem: HTMLElement | null;
  composicoes?: ComposicoesSelecionadas;
  aoFechar: () => void;
  aoDefinirDestinoControles: (elemento: HTMLElement | null) => void;
};

type EstadoDemonstracao = 'inicial' | 'aberta' | 'recolhida';

import { obterDetalhes } from './prepararDetalhes';

function ModalProjeto({ projeto, composicoes, origem, aoFechar, aoDefinirDestinoControles }: PropriedadesModalProjeto) {
  const { traducao } = useIdioma();
  const rotulos = traducao.projetos.experiencia;
  const experiencia = experiencias[projeto.id];
  const incorporacao = experiencia?.incorporacao;
  const urlPublica = experiencia
    ? `https://guicunha.com.br${experiencia.caminhoPublico}`
    : projeto.links.find(({ tipo }) => tipo === 'site')?.url;
  const dialogoRef = useRef<HTMLDialogElement>(null);
  const transicao = useRef<TransicaoMobile | undefined>(undefined);
  const trocandoPainel = useRef(false);
  const fechando = useRef(false);
  const liberarRolagem = useRef<(() => void) | null>(null);
  const rolagemDaNarrativa = useRef(0);
  const narrativaRef = useRef<HTMLElement>(null);
  const experienciaRef = useRef<HTMLElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);
  const demonstracaoRef = useRef<HTMLButtonElement>(null);
  const [demonstracao, setDemonstracao] = useState<EstadoDemonstracao>('inicial');
  const [falhou, setFalhou] = useState(false);
  const demonstrando = demonstracao === 'aberta';
  const imagemPrevia = experiencia?.imagemPrevia;
  const temPrevia = Boolean(incorporacao || imagemPrevia || projeto.imagensModal?.length);
  const DetalhesProjeto = obterDetalhes();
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
    const aberturaMobile = movimentoMobileAtivo();
    const ponte = aberturaMobile ? capturarCard(origem) : undefined;
    if (document.documentElement.dataset.entradaMobile === 'true') {
      const corpo = document.body;
      const x = window.scrollX;
      const y = window.scrollY;
      // O diálogo nativo pode zerar o scroll do documento. A posição visual do card fica ancorada.
      corpo.style.setProperty('--modal-rolagem-x', `${-x}px`);
      corpo.style.setProperty('--modal-rolagem-y', `${-y}px`);
      corpo.dataset.rolagemModal = '';
      liberarRolagem.current = () => {
        delete corpo.dataset.rolagemModal;
        corpo.style.removeProperty('--modal-rolagem-x');
        corpo.style.removeProperty('--modal-rolagem-y');
        corpo.classList.remove('modal-aberto', 'modal-saindo-mobile');
        if (window.scrollX !== x || window.scrollY !== y) {
          window.scrollTo({ left: x, top: y, behavior: 'instant' });
        }
        liberarRolagem.current = null;
      };
    }
    if (aberturaMobile) dialogo.dataset.transicaoMobile = '';
    document.body.classList.add('modal-aberto');
    if (!dialogo.open) {
      dialogo.showModal();
    }
    fecharRef.current?.focus({ preventScroll: true });
    if (aberturaMobile) {
      transicao.current = transicaoModalMobile(dialogo, ponte, false);
      const entrada = transicao.current;
      void entrada?.termino.then(() => {
        if (transicao.current === entrada) transicao.current = undefined;
      }, () => {});
    }
    const preferencias = new MutationObserver(() => {
      if (!movimentoMobileAtivo()) transicao.current?.concluir();
    });
    preferencias.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-movimento-mobile', 'data-reduzir-movimento', 'data-pausar-animacoes'],
    });
    const finalizarEmSegundoPlano = () => {
      if (document.hidden) transicao.current?.concluir();
    };
    document.addEventListener('visibilitychange', finalizarEmSegundoPlano);
    return () => {
      window.removeEventListener('resize', ajustarViewport);
      viewport?.removeEventListener('resize', ajustarViewport);
      viewport?.removeEventListener('scroll', ajustarViewport);
      preferencias.disconnect();
      document.removeEventListener('visibilitychange', finalizarEmSegundoPlano);
      transicao.current?.cancelar();
      transicao.current = undefined;
      delete dialogo.dataset.transicaoMobile;
      delete dialogo.dataset.saindoMobile;
      liberarRolagem.current?.();
      document.body.classList.remove('modal-aberto', 'modal-saindo-mobile');
    };
  }, [origem]);

  useLayoutEffect(() => {
    if (!trocandoPainel.current) return;
    trocandoPainel.current = false;
    const painel = demonstrando ? experienciaRef.current : narrativaRef.current;
    if (!painel) return;
    if (!demonstrando) painel.scrollTop = rolagemDaNarrativa.current;
    if (!movimentoMobileAtivo() || !painel.animate) return;
    const efeito = painel.animate(
      [{ opacity: 0.55, transform: `translateY(${demonstrando ? 9 : -7}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 190, easing: 'ease-out' },
    );
    return () => efeito.cancel();
  }, [demonstrando]);

  const fechar = () => {
    if (fechando.current) return;
    const dialogo = dialogoRef.current;
    const concluir = () => {
      dialogo?.close();
      liberarRolagem.current?.();
      aoFechar();
    };
    if (!dialogo) return concluir();
    transicao.current?.cancelar();
    const saida = transicaoModalMobile(dialogo, capturarCard(origem), true);
    if (!saida) return concluir();
    fechando.current = true;
    transicao.current = saida;
    dialogo.dataset.saindoMobile = '';
    document.body.classList.add('modal-saindo-mobile');
    void saida.termino.then(concluir, () => {});
  };

  const alternarDemonstracao = () => {
    if (fechando.current) return;
    if (liberarRolagem.current || movimentoMobileAtivo()) {
      trocandoPainel.current = true;
      if (!demonstrando) rolagemDaNarrativa.current = narrativaRef.current?.scrollTop ?? 0;
    }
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
          <section ref={narrativaRef} className="painel-texto-modal" aria-label={traducao.projetos.conteudoProjeto} tabIndex={0} hidden={demonstrando}>
            <Suspense fallback={<p role="status">{rotulos.carregandoSobre}</p>}>
              <DetalhesProjeto projeto={projeto} composicoes={composicoes} />
            </Suspense>
          </section>

          {demonstracao !== 'inicial' && (
            <section ref={experienciaRef} className="painel-experiencia" aria-label={rotulos.verPrevia} hidden={!demonstrando}>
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
