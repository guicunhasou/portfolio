import { limitar } from './cenasMobile';
import { movimentoMobileAtivo } from './useMovimentoMobile';

type Ponte = {
  elemento: HTMLElement;
  caixa: DOMRect;
};

export type TransicaoMobile = {
  termino: Promise<void>;
  cancelar: () => void;
  concluir: () => void;
};

export function capturarCard(origem: HTMLElement | null): Ponte | undefined {
  const card = origem?.closest<HTMLElement>('.card-projeto');
  if (!card || !movimentoMobileAtivo() || document.hidden || !card.animate) return;
  const caixa = card.getBoundingClientRect();
  if (!caixa.width || !caixa.height || caixa.bottom <= 0 || caixa.top >= innerHeight) return;
  const elemento = card.cloneNode(true) as HTMLElement;
  elemento.classList.add('ponte-card-modal');
  elemento.setAttribute('aria-hidden', 'true');
  elemento.removeAttribute('aria-labelledby');
  elemento.inert = true;
  elemento.querySelector('button')?.remove();
  elemento.querySelectorAll('[id]').forEach(no => no.removeAttribute('id'));
  const fontes = card.querySelectorAll('img');
  elemento.querySelectorAll('img').forEach((imagem, indice) => {
    imagem.removeAttribute('srcset');
    imagem.removeAttribute('sizes');
    imagem.src = fontes[indice].currentSrc || fontes[indice].src;
    imagem.loading = 'eager';
  });
  const estilos = getComputedStyle(card);
  elemento.style.width = `${caixa.width}px`;
  elemento.style.height = `${caixa.height}px`;
  elemento.style.borderRadius = estilos.borderRadius;
  return { elemento, caixa };
}

export function transicaoModalMobile(dialogo: HTMLDialogElement, ponte: Ponte | undefined, saindo: boolean): TransicaoMobile | undefined {
  const painel = dialogo.querySelector<HTMLElement>('.conteudo-modal');
  if (!painel?.animate || !movimentoMobileAtivo() || document.hidden) return;

  const duracao = saindo ? 235 : 280;
  dialogo.dataset.ponteMobile = saindo ? 'saida' : 'entrada';
  const efeitos: Animation[] = [];
  const aparecer = ponte
    ? [{ opacity: 0 }, { opacity: 0, offset: 0.32 }, { opacity: 1, offset: 0.82 }, { opacity: 1 }]
    : [{ opacity: 0 }, { opacity: 1 }];
  const recolher = ponte
    ? [{ opacity: 1 }, { opacity: 0.75, offset: 0.19 }, { opacity: 0, offset: 0.62 }, { opacity: 0 }]
    : [{ opacity: 1 }, { opacity: 0 }];
  efeitos.push(painel.animate(saindo ? recolher : aparecer, { duration: duracao, fill: 'both' }));

  let quadro = 0;
  if (ponte) {
    const { elemento, caixa } = ponte;
    const janela = dialogo.getBoundingClientRect();
    elemento.style.left = `${caixa.left - janela.left}px`;
    elemento.style.top = `${caixa.top - janela.top}px`;
    if (saindo) elemento.style.opacity = '0';
    dialogo.append(elemento);
    // O slot dos controles recebe o portal antes de medirmos a posição final.
    function moverCard() {
      quadro = 0;
      const destino = painel!.getBoundingClientRect();
      const deltaX = destino.left - caixa.left;
      const deltaY = destino.top - caixa.top;
      const escalaX = destino.width / caixa.width;
      const escalaY = destino.height / caixa.height;
      const tempo = { duration: duracao, fill: 'both' } as const;

      // As duas trilhas partilham as escalas por quadro para preservar a proporção da arte.
      const etapas = Array.from({ length: 11 }, (_, indice) => {
        const offset = indice / 10;
        const curso = saindo ? 1 - offset ** 2 : 1 - (1 - offset) ** 3;
        return {
          offset, curso,
          x: 1 + (escalaX - 1) * curso,
          y: 1 + (escalaY - 1) * curso,
        };
      });
      efeitos.push(elemento.animate(etapas.map(({ offset, curso, x, y }) => ({
        offset,
        transform: `translate3d(${deltaX * curso}px, ${deltaY * curso}px, 0) scale(${x}, ${y})`,
        opacity: saindo
          ? limitar((offset - 0.19) / 0.46, 0, 1)
          : 1 - limitar((offset - 0.33) / 0.46, 0, 1),
      })), tempo));

      const imagem = elemento.querySelector<HTMLElement>('.imagem-projeto');
      const legenda = elemento.querySelector<HTMLElement>('.conteudo-projeto');
      if (imagem) {
        efeitos.push(imagem.animate(etapas.map(({ offset, x, y }) => ({
          offset, transform: `scaleY(${x / y})`,
        })), tempo));
      }
      if (legenda) {
        efeitos.push(legenda.animate(saindo
          ? [{ opacity: 0 }, { opacity: 0, offset: 0.75 }, { opacity: 1 }]
          : [{ opacity: 1 }, { opacity: 0, offset: 0.27 }, { opacity: 0 }], tempo));
      }
    }
    if (saindo) moverCard();
    else quadro = requestAnimationFrame(moverCard);
  }

  function limpar() {
    cancelAnimationFrame(quadro);
    for (const efeito of efeitos) efeito.cancel();
    ponte?.elemento.remove();
    delete dialogo.dataset.ponteMobile;
  }

  // Na entrada, o primeiro quadro da cópia começa depois da preparação do diálogo.
  const termino = efeitos[0].finished.then(() => { if (!saindo) limpar(); });
  return { termino, cancelar: limpar, concluir: () => {
    cancelAnimationFrame(quadro);
    for (const efeito of efeitos) if (efeito.playState !== 'idle') efeito.finish();
  } };
}
