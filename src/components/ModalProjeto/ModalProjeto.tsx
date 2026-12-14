import { lazy, Suspense, useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import experiencias from '../../data/experiencias';
import { useIdioma } from '../../idiomas/IdiomaContexto';
import type { Projeto } from '../../types/projeto';
import IconeAcao from '../IconeAcao/IconeAcao';
import ExperienciaIncorporada from './ExperienciaIncorporada';
import GaleriaProjeto from './GaleriaProjeto';

type PropriedadesModalProjeto = {
  projeto: Projeto;
  aoFechar: () => void;
  aoDefinirDestinoControles: (elemento: HTMLElement | null) => void;
};

type Vista = 'conteudo' | 'sobre';

const DetalhesProjeto = lazy(() => import('./DetalhesProjeto'));

function ModalProjeto({ projeto, aoFechar, aoDefinirDestinoControles }: PropriedadesModalProjeto) {
  const { traducao } = useIdioma();
  const rotulos = traducao.projetos.experiencia;
  const { caminhoPublico, incorporacao } = experiencias[projeto.id] ?? {};
  const urlPublica = caminhoPublico
    ? `https://guicunha.com.br${caminhoPublico}`
    : projeto.links.find(({ tipo }) => tipo === 'site')?.url;
  const dialogoRef = useRef<HTMLDialogElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);
  const vistaPrincipalRef = useRef<HTMLButtonElement>(null);
  const expandirRef = useRef<HTMLButtonElement>(null);
  const [vista, setVista] = useState<Vista>('conteudo');
  const [falhou, setFalhou] = useState(false);
  const [expandida, setExpandida] = useState(false);
  const experienciaDisponivel = Boolean(incorporacao) && !falhou;
  const tituloVistaPrincipal = experienciaDisponivel ? rotulos.interativa : rotulos.galeria;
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

  const mostrarVista = (destino: Vista) => {
    setVista(destino);
    if (destino === 'sobre') {
      setExpandida(false);
    }
  };

  const tratarFalha = useCallback(() => {
    if (document.activeElement === expandirRef.current ||
        document.activeElement === dialogoRef.current?.querySelector('iframe')) {
      fecharRef.current?.focus({ preventScroll: true });
    }
    setFalhou(true);
    setExpandida(false);
  }, []);

  const tentarNovamente = () => {
    vistaPrincipalRef.current?.focus({ preventScroll: true });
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
      data-expandida={expandida}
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
        <header className="cabecalho-modal">
          <h2 id={tituloId}>{projeto.nome}</h2>
          <div className="acoes-modal">
            {vista === 'conteudo' && experienciaDisponivel && (
              <button
                className="botao-acao acao-modal"
                type="button"
                aria-label={expandida ? rotulos.recolher : rotulos.expandir}
                aria-controls={areaId}
                ref={expandirRef}
                onClick={() => setExpandida(!expandida)}
              >
                <IconeAcao tipo={expandida ? 'recolher' : 'expandir'} />
              </button>
            )}
            {urlPublica && (
              <a
                className="botao-acao acao-modal abrir-projeto"
                href={urlPublica}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={rotulos.abrir}
              >
                <IconeAcao tipo="outro" />
                <span>{rotulos.abrirCurto}</span>
              </a>
            )}
            <button className="botao-acao acao-modal botao-fechar" type="button" aria-label={traducao.projetos.fechar} ref={fecharRef} onClick={fechar}>
              <IconeAcao tipo="fechar" />
            </button>
          </div>
          <div className="vistas-modal" role="group" aria-label={traducao.projetos.conteudoProjeto} hidden={expandida}>
            <button
              className="botao-acao acao-modal"
              ref={vistaPrincipalRef}
              type="button"
              aria-pressed={vista === 'conteudo'}
              aria-controls={areaId}
              onClick={() => mostrarVista('conteudo')}
            >
              {tituloVistaPrincipal}
            </button>
            <button
              className="botao-acao acao-modal"
              type="button"
              aria-pressed={vista === 'sobre'}
              aria-controls={areaId}
              onClick={() => mostrarVista('sobre')}
            >
              {rotulos.sobre}
            </button>
          </div>
        </header>

        <div className="area-modal" id={areaId}>
          {incorporacao && !falhou && (
            <div className="painel-experiencia" hidden={vista !== 'conteudo'}>
              <ExperienciaIncorporada incorporacao={incorporacao} nome={projeto.nome} aoFalhar={tratarFalha} />
              <button type="button" className="botao-acao acao-modal saida-experiencia" onClick={fechar}>
                {traducao.projetos.fechar}
              </button>
            </div>
          )}

          {vista === 'conteudo' && !experienciaDisponivel && (
            <section className="painel-texto-modal painel-galeria" aria-label={rotulos.galeria} tabIndex={0}>
              {!incorporacao && <p className="aviso-experiencia">{rotulos.somenteExterno}</p>}
              {falhou && (
                <div className="aviso-experiencia">
                  <p role="status">{rotulos.indisponivel}</p>
                  <button type="button" className="botao-acao acao-modal" onClick={tentarNovamente}>
                    {rotulos.tentarNovamente}
                  </button>
                </div>
              )}
              <GaleriaProjeto projeto={projeto} />
            </section>
          )}

          {vista === 'sobre' && (
            <section className="painel-texto-modal" aria-label={rotulos.sobre} tabIndex={0}>
              <Suspense fallback={<p role="status">{rotulos.carregandoSobre}</p>}>
                <DetalhesProjeto projeto={projeto} />
              </Suspense>
            </section>
          )}
        </div>
      </div>
      <div className="destino-controles-modal" hidden={expandida} ref={aoDefinirDestinoControles} />
    </dialog>
  );
}

export default ModalProjeto;
