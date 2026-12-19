import type { arquivosNarrativa } from './arquivosNarrativa';
import type { FormatoComposicao, NumeroComposicao } from './composicoesNarrativas';

export type IlustracaoNarrativa = {
  arquivo: keyof typeof arquivosNarrativa;
  paragrafo: number;
  lado: 'esquerda' | 'direita' | 'centro';
  largura: string;
  respiro?: string;
  liberar?: 'left' | 'right';
};

type Composicao = readonly IlustracaoNarrativa[];
type Formatos = Record<FormatoComposicao, Record<1 | 2, Composicao> & Partial<Record<NumeroComposicao, Composicao>>>;

export const artesNarrativas: Readonly<Record<string, Formatos | undefined>> = {
  jardimental: {
    desktop: {
      1: [
        { arquivo: 'jardimentalCaderno', paragrafo: 0, lado: 'esquerda', largura: '36%', respiro: '0.9rem' },
        { arquivo: 'jardimentalEvolucao', paragrafo: 1, lado: 'direita', largura: '49%', respiro: '0.7rem' },
      ],
      2: [
        { arquivo: 'jardimentalHibisco', paragrafo: 0, lado: 'direita', largura: '42%', respiro: '0.85rem' },
        { arquivo: 'jardimentalRegador', paragrafo: 2, lado: 'esquerda', largura: '28%', respiro: '0.65rem' },
      ],
      3: [
        { arquivo: 'jardimentalSementes', paragrafo: 1, lado: 'esquerda', largura: '28%', respiro: '1rem' },
      ],
    },
    mobile: {
      1: [
        { arquivo: 'jardimentalRegistros', paragrafo: 0, lado: 'direita', largura: '43%', respiro: '0.48rem' },
        { arquivo: 'jardimentalEvolucao', paragrafo: 2, lado: 'centro', largura: '94%' },
      ],
      2: [
        { arquivo: 'jardimentalCultivo', paragrafo: 0, lado: 'esquerda', largura: '37%', respiro: '0.46rem' },
        { arquivo: 'jardimentalCaderno', paragrafo: 2, lado: 'direita', largura: '46%', respiro: '0.44rem' },
      ],
      3: [
        { arquivo: 'jardimentalHibisco', paragrafo: 0, lado: 'centro', largura: '88%' },
        { arquivo: 'jardimentalBroto', paragrafo: 2, lado: 'direita', largura: '44%', respiro: '0.43rem' },
      ],
    },
  },
  sportsx: {
    desktop: {
      1: [
        { arquivo: 'sportsxPercurso', paragrafo: 0, lado: 'direita', largura: '46%', respiro: '0.75rem' },
        { arquivo: 'sportsxComunidade', paragrafo: 2, lado: 'esquerda', largura: '36%', respiro: '0.85rem' },
      ],
      2: [
        { arquivo: 'sportsxEscalada', paragrafo: 0, lado: 'esquerda', largura: '36%', respiro: '0.87rem' },
        { arquivo: 'sportsxOrientacao', paragrafo: 2, lado: 'direita', largura: '23%', respiro: '0.7rem' },
      ],
      3: [
        { arquivo: 'sportsxSlackline', paragrafo: 0, lado: 'direita', largura: '23%', respiro: '0.75rem' },
        { arquivo: 'sportsxConexao', paragrafo: 1, lado: 'esquerda', largura: '22%', respiro: '0.55rem', liberar: 'left' },
        { arquivo: 'sportsxCorrida', paragrafo: 2, lado: 'direita', largura: '16%', respiro: '0.62rem' },
      ],
    },
    mobile: {
      1: [
        { arquivo: 'sportsxSlackline', paragrafo: 0, lado: 'direita', largura: '44%', respiro: '0.47rem' },
        { arquivo: 'sportsxMapa', paragrafo: 1, lado: 'esquerda', largura: '36%', respiro: '0.43rem' },
      ],
      2: [
        { arquivo: 'sportsxPercurso', paragrafo: 0, lado: 'centro', largura: '97%' },
        { arquivo: 'sportsxConexao', paragrafo: 2, lado: 'esquerda', largura: '46%', respiro: '0.44rem' },
      ],
      3: [
        { arquivo: 'sportsxEscalada', paragrafo: 0, lado: 'esquerda', largura: '46%', respiro: '0.44rem' },
        { arquivo: 'sportsxComunidade', paragrafo: 2, lado: 'direita', largura: '48%', respiro: '0.42rem' },
      ],
    },
  },
  flui: {
    desktop: {
      1: [
        { arquivo: 'fluiRota', paragrafo: 0, lado: 'direita', largura: '45%', respiro: '0.75rem' },
        { arquivo: 'fluiRecarga', paragrafo: 2, lado: 'esquerda', largura: '31%', respiro: '0.7rem' },
      ],
      2: [
        { arquivo: 'fluiConectores', paragrafo: 0, lado: 'esquerda', largura: '31%', respiro: '0.72rem' },
        { arquivo: 'fluiEstacoes', paragrafo: 1, lado: 'direita', largura: '40%', respiro: '0.68rem', liberar: 'right' },
      ],
    },
    mobile: {
      1: [
        { arquivo: 'fluiRota', paragrafo: 0, lado: 'centro', largura: '96%' },
        { arquivo: 'fluiEstacoes', paragrafo: 2, lado: 'esquerda', largura: '47%', respiro: '0.45rem' },
      ],
      2: [
        { arquivo: 'fluiConectores', paragrafo: 0, lado: 'direita', largura: '43%', respiro: '0.5rem' },
        { arquivo: 'fluiRecarga', paragrafo: 1, lado: 'esquerda', largura: '48%', respiro: '0.45rem' },
      ],
    },
  },
  notare: {
    desktop: {
      1: [
        { arquivo: 'notareHistorico', paragrafo: 0, lado: 'esquerda', largura: '34%', respiro: '0.85rem' },
        { arquivo: 'notarePrioridades', paragrafo: 1, lado: 'direita', largura: '37%', respiro: '0.7rem' },
      ],
      2: [
        { arquivo: 'notareAcompanhamento', paragrafo: 1, lado: 'esquerda', largura: '46%', respiro: '0.9rem' },
      ],
    },
    mobile: {
      1: [
        { arquivo: 'notareHistorico', paragrafo: 0, lado: 'direita', largura: '39%', respiro: '0.49rem' },
        { arquivo: 'notarePreferencias', paragrafo: 1, lado: 'esquerda', largura: '45%', respiro: '0.43rem' },
      ],
      2: [
        { arquivo: 'notareAcompanhamento', paragrafo: 0, lado: 'esquerda', largura: '39%', respiro: '0.45rem' },
        { arquivo: 'notarePrioridades', paragrafo: 2, lado: 'centro', largura: '87%' },
      ],
    },
  },
  estelar: {
    desktop: {
      1: [
        { arquivo: 'estelarAstronauta', paragrafo: 0, lado: 'direita', largura: '24%', respiro: '0.85rem' },
        { arquivo: 'estelarConstelacao', paragrafo: 1, lado: 'esquerda', largura: '36%', respiro: '0.72rem', liberar: 'left' },
      ],
      2: [
        { arquivo: 'estelarDistancia', paragrafo: 0, lado: 'esquerda', largura: '44%', respiro: '0.78rem' },
        { arquivo: 'estelarComponentes', paragrafo: 2, lado: 'direita', largura: '31%', respiro: '0.68rem' },
      ],
    },
    mobile: {
      1: [
        { arquivo: 'estelarAstronauta', paragrafo: 0, lado: 'esquerda', largura: '40%', respiro: '0.47rem' },
        { arquivo: 'estelarConstelacao', paragrafo: 1, lado: 'centro', largura: '90%' },
      ],
      2: [
        { arquivo: 'estelarJornada', paragrafo: 0, lado: 'direita', largura: '41%', respiro: '0.48rem' },
        { arquivo: 'estelarComponentes', paragrafo: 1, lado: 'esquerda', largura: '47%', respiro: '0.43rem' },
      ],
    },
  },
  reuse: {
    desktop: {
      1: [
        { arquivo: 'reuseReuso', paragrafo: 0, lado: 'esquerda', largura: '36%', respiro: '0.8rem' },
        { arquivo: 'reuseObjetos', paragrafo: 1, lado: 'direita', largura: '32%', respiro: '0.67rem' },
      ],
      2: [
        { arquivo: 'reuseDescoberta', paragrafo: 0, lado: 'direita', largura: '23%', respiro: '0.77rem' },
        { arquivo: 'reuseVitrine', paragrafo: 1, lado: 'esquerda', largura: '32%', respiro: '0.72rem', liberar: 'left' },
      ],
    },
    mobile: {
      1: [
        { arquivo: 'reuseReuso', paragrafo: 0, lado: 'centro', largura: '85%' },
        { arquivo: 'reuseObjetos', paragrafo: 1, lado: 'direita', largura: '46%', respiro: '0.48rem' },
      ],
      2: [
        { arquivo: 'reuseDescoberta', paragrafo: 0, lado: 'esquerda', largura: '42%', respiro: '0.53rem' },
        { arquivo: 'reuseVitrine', paragrafo: 1, lado: 'direita', largura: '46%', respiro: '0.43rem' },
      ],
    },
  },
  'iara-games': {
    desktop: {
      1: [
        { arquivo: 'iaraGamesVitrine', paragrafo: 0, lado: 'direita', largura: '48%', respiro: '0.8rem' },
        { arquivo: 'iaraGamesFichas', paragrafo: 1, lado: 'esquerda', largura: '31%', respiro: '0.72rem' },
      ],
      2: [
        { arquivo: 'iaraGamesDescoberta', paragrafo: 0, lado: 'esquerda', largura: '32%', respiro: '0.74rem' },
        { arquivo: 'iaraGamesTeclado', paragrafo: 2, lado: 'direita', largura: '26%', respiro: '0.67rem' },
      ],
    },
    mobile: {
      1: [
        { arquivo: 'iaraGamesDescoberta', paragrafo: 0, lado: 'esquerda', largura: '44%', respiro: '0.45rem' },
        { arquivo: 'iaraGamesFichas', paragrafo: 2, lado: 'centro', largura: '92%' },
      ],
      2: [
        { arquivo: 'iaraGamesVitrine', paragrafo: 0, lado: 'centro', largura: '94%' },
        { arquivo: 'iaraGamesTeclado', paragrafo: 2, lado: 'direita', largura: '48%', respiro: '0.45rem' },
      ],
    },
  },
};
