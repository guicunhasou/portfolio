import broto from '../../assets/imagens/editorial/jardimental-broto.webp';
import caderno from '../../assets/imagens/editorial/jardimental-caderno.webp';
import hibisco from '../../assets/imagens/editorial/jardimental-hibisco.webp';
import regador from '../../assets/imagens/editorial/jardimental-regador.webp';
import sementes from '../../assets/imagens/editorial/jardimental-sementes.webp';
import conexao from '../../assets/imagens/editorial/sportsx-conexao.webp';
import corrida from '../../assets/imagens/editorial/sportsx-corrida.webp';
import escalada from '../../assets/imagens/editorial/sportsx-escalada.webp';
import orientacao from '../../assets/imagens/editorial/sportsx-orientacao.webp';
import slackline from '../../assets/imagens/editorial/sportsx-slackline.webp';
import fluiRota from '../../assets/imagens/editorial/flui-rota.webp';
import fluiConectores from '../../assets/imagens/editorial/flui-conectores.webp';
import fluiRecarga from '../../assets/imagens/editorial/flui-recarga.webp';
import fluiOrbe from '../../assets/imagens/editorial/flui-orbe.webp';
import fluiEstacoes from '../../assets/imagens/editorial/flui-estacoes.webp';
import notareHistorico from '../../assets/imagens/editorial/notare-historico.webp';
import notareRegistros from '../../assets/imagens/editorial/notare-registros.webp';
import notarePrioridades from '../../assets/imagens/editorial/notare-prioridades.webp';
import notarePreferencias from '../../assets/imagens/editorial/notare-preferencias.webp';
import notareAcompanhamento from '../../assets/imagens/editorial/notare-acompanhamento.webp';
import estelarAstronauta from '../../assets/imagens/editorial/estelar-astronauta.webp';
import estelarDistancia from '../../assets/imagens/editorial/estelar-distancia.webp';
import estelarConstelacao from '../../assets/imagens/editorial/estelar-constelacao.webp';
import estelarComponentes from '../../assets/imagens/editorial/estelar-componentes.webp';
import estelarJornada from '../../assets/imagens/editorial/estelar-jornada.webp';
import reuseReuso from '../../assets/imagens/editorial/reuse-reuso.webp';
import reuseObjetos from '../../assets/imagens/editorial/reuse-objetos.webp';
import reuseVitrine from '../../assets/imagens/editorial/reuse-vitrine.webp';
import reuseIntegracao from '../../assets/imagens/editorial/reuse-integracao.webp';
import reuseDescoberta from '../../assets/imagens/editorial/reuse-descoberta.webp';
import iaraGamesVitrine from '../../assets/imagens/editorial/iara-games-vitrine.webp';
import iaraGamesDescoberta from '../../assets/imagens/editorial/iara-games-descoberta.webp';
import iaraGamesCatalogo from '../../assets/imagens/editorial/iara-games-catalogo.webp';
import iaraGamesTeclado from '../../assets/imagens/editorial/iara-games-teclado.webp';
import iaraGamesFichas from '../../assets/imagens/editorial/iara-games-fichas.webp';

export type ArteEditorial = {
  src: string;
  largura: number;
  altura: number;
  lado: 'esquerda' | 'direita';
};

export type IlustracoesDoEstudo = {
  problema: ArteEditorial;
  solucao: ArteEditorial;
  contribuicao: ArteEditorial;
  resultado: ArteEditorial;
} & (
  | { abertura: ArteEditorial; objetivo?: never }
  | { abertura?: never; objetivo: ArteEditorial }
);

export const ilustracoesEditoriais: Readonly<Record<string, IlustracoesDoEstudo | undefined>> = {
  jardimental: {
    problema: { src: hibisco, largura: 620, altura: 441, lado: 'direita' },
    objetivo: { src: sementes, largura: 457, altura: 500, lado: 'esquerda' },
    solucao: { src: regador, largura: 620, altura: 412, lado: 'esquerda' },
    contribuicao: { src: caderno, largura: 500, altura: 353, lado: 'direita' },
    resultado: { src: broto, largura: 439, altura: 500, lado: 'direita' },
  },
  sportsx: {
    problema: { src: escalada, largura: 620, altura: 576, lado: 'direita' },
    objetivo: { src: orientacao, largura: 495, altura: 500, lado: 'direita' },
    solucao: { src: slackline, largura: 341, altura: 500, lado: 'esquerda' },
    contribuicao: { src: conexao, largura: 500, altura: 339, lado: 'esquerda' },
    resultado: { src: corrida, largura: 535, altura: 620, lado: 'direita' },
  },
  flui: {
    abertura: { src: fluiRota, largura: 590, altura: 369, lado: 'direita' },
    problema: { src: fluiConectores, largura: 590, altura: 393, lado: 'esquerda' },
    solucao: { src: fluiRecarga, largura: 510, altura: 268, lado: 'direita' },
    contribuicao: { src: fluiOrbe, largura: 510, altura: 345, lado: 'direita' },
    resultado: { src: fluiEstacoes, largura: 510, altura: 325, lado: 'esquerda' },
  },
  notare: {
    abertura: { src: notareHistorico, largura: 590, altura: 427, lado: 'esquerda' },
    problema: { src: notareRegistros, largura: 590, altura: 398, lado: 'direita' },
    solucao: { src: notarePrioridades, largura: 510, altura: 332, lado: 'esquerda' },
    contribuicao: { src: notarePreferencias, largura: 510, altura: 369, lado: 'direita' },
    resultado: { src: notareAcompanhamento, largura: 510, altura: 372, lado: 'direita' },
  },
  estelar: {
    abertura: { src: estelarAstronauta, largura: 478, altura: 590, lado: 'direita' },
    problema: { src: estelarDistancia, largura: 590, altura: 374, lado: 'direita' },
    solucao: { src: estelarConstelacao, largura: 510, altura: 341, lado: 'esquerda' },
    contribuicao: { src: estelarComponentes, largura: 510, altura: 358, lado: 'esquerda' },
    resultado: { src: estelarJornada, largura: 510, altura: 401, lado: 'direita' },
  },
  reuse: {
    abertura: { src: reuseReuso, largura: 590, altura: 412, lado: 'direita' },
    problema: { src: reuseObjetos, largura: 590, altura: 397, lado: 'esquerda' },
    solucao: { src: reuseVitrine, largura: 510, altura: 347, lado: 'direita' },
    contribuicao: { src: reuseIntegracao, largura: 510, altura: 407, lado: 'direita' },
    resultado: { src: reuseDescoberta, largura: 398, altura: 510, lado: 'esquerda' },
  },
  'iara-games': {
    abertura: { src: iaraGamesVitrine, largura: 590, altura: 389, lado: 'esquerda' },
    problema: { src: iaraGamesDescoberta, largura: 590, altura: 412, lado: 'direita' },
    solucao: { src: iaraGamesCatalogo, largura: 510, altura: 324, lado: 'direita' },
    contribuicao: { src: iaraGamesTeclado, largura: 510, altura: 362, lado: 'esquerda' },
    resultado: { src: iaraGamesFichas, largura: 510, altura: 345, lado: 'direita' },
  },
};
