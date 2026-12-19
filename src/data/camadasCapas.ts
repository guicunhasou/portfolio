import fluiRotaMenor from '../assets/imagens/capas-2282/flui-rota-256.webp';
import fluiRotaMaior from '../assets/imagens/capas-2282/flui-rota-544.webp';
import fluiEstacoesMenor from '../assets/imagens/capas-2282/flui-estacoes-256.webp';
import fluiEstacoesMaior from '../assets/imagens/capas-2282/flui-estacoes-510.webp';
import fluiRecargaMenor from '../assets/imagens/capas-2282/flui-recarga-256.webp';
import fluiRecargaMaior from '../assets/imagens/capas-2282/flui-recarga-510.webp';
import notareHistoricoMenor from '../assets/imagens/capas-2282/notare-historico-256.webp';
import notareHistoricoMaior from '../assets/imagens/capas-2282/notare-historico-544.webp';
import notareAcompanhamentoMenor from '../assets/imagens/capas-2282/notare-acompanhamento-256.webp';
import notareAcompanhamentoMaior from '../assets/imagens/capas-2282/notare-acompanhamento-510.webp';
import notarePrioridadesMenor from '../assets/imagens/capas-2282/notare-prioridades-256.webp';
import notarePrioridadesMaior from '../assets/imagens/capas-2282/notare-prioridades-510.webp';
import jardimentalRegadorMenor from '../assets/imagens/capas-2282/jardimental-regador-256.webp';
import jardimentalRegadorMaior from '../assets/imagens/capas-2282/jardimental-regador-544.webp';
import jardimentalHibiscoMenor from '../assets/imagens/capas-2282/jardimental-hibisco-256.webp';
import jardimentalHibiscoMaior from '../assets/imagens/capas-2282/jardimental-hibisco-544.webp';
import jardimentalBrotoMenor from '../assets/imagens/capas-2282/jardimental-broto-256.webp';
import jardimentalBrotoMaior from '../assets/imagens/capas-2282/jardimental-broto-439.webp';
import estelarConstelacaoMenor from '../assets/imagens/capas-2282/estelar-constelacao-256.webp';
import estelarConstelacaoMaior from '../assets/imagens/capas-2282/estelar-constelacao-510.webp';
import estelarJornadaMenor from '../assets/imagens/capas-2282/estelar-jornada-256.webp';
import estelarJornadaMaior from '../assets/imagens/capas-2282/estelar-jornada-510.webp';
import estelarAstronautaMenor from '../assets/imagens/capas-2282/estelar-astronauta-256.webp';
import estelarAstronautaMaior from '../assets/imagens/capas-2282/estelar-astronauta-478.webp';
import sportsxPercursoMenor from '../assets/imagens/capas-2282/sportsx-percurso-256.webp';
import sportsxPercursoMaior from '../assets/imagens/capas-2282/sportsx-percurso-544.webp';
import sportsxEscaladaMenor from '../assets/imagens/capas-2282/sportsx-escalada-256.webp';
import sportsxEscaladaMaior from '../assets/imagens/capas-2282/sportsx-escalada-544.webp';
import sportsxConexaoMenor from '../assets/imagens/capas-2282/sportsx-conexao-256.webp';
import sportsxConexaoMaior from '../assets/imagens/capas-2282/sportsx-conexao-500.webp';
import reuseReusoMenor from '../assets/imagens/capas-2282/reuse-reuso-256.webp';
import reuseReusoMaior from '../assets/imagens/capas-2282/reuse-reuso-544.webp';
import reuseDescobertaMenor from '../assets/imagens/capas-2282/reuse-descoberta-256.webp';
import reuseDescobertaMaior from '../assets/imagens/capas-2282/reuse-descoberta-398.webp';
import reuseObjetosMenor from '../assets/imagens/capas-2282/reuse-objetos-256.webp';
import reuseObjetosMaior from '../assets/imagens/capas-2282/reuse-objetos-544.webp';
import iaraGamesVitrineMenor from '../assets/imagens/capas-2282/iara-games-vitrine-256.webp';
import iaraGamesVitrineMaior from '../assets/imagens/capas-2282/iara-games-vitrine-544.webp';
import iaraGamesFichasMenor from '../assets/imagens/capas-2282/iara-games-fichas-256.webp';
import iaraGamesFichasMaior from '../assets/imagens/capas-2282/iara-games-fichas-510.webp';
import iaraGamesDescobertaMenor from '../assets/imagens/capas-2282/iara-games-descoberta-256.webp';
import iaraGamesDescobertaMaior from '../assets/imagens/capas-2282/iara-games-descoberta-544.webp';

type Posicao = readonly [esquerda: number, topo: number, largura: number];

export type CamadaCapa = {
  src: string;
  fontes: string;
  dimensoes: readonly [largura: number, altura: number];
  papel: 'fundo' | 'principal' | 'frente';
  desktop: Posicao;
  amplo: Posicao;
  forca: number;
};

export const camadasCapas: Readonly<Record<string, readonly CamadaCapa[] | undefined>> = {
  'flui': [
    { src: fluiRotaMaior, fontes: `${fluiRotaMenor} 256w, ${fluiRotaMaior} 544w`, dimensoes: [590, 369], papel: 'fundo', desktop: [1, 22, 83], amplo: [-14, 38, 101], forca: 2 },
    { src: fluiEstacoesMaior, fontes: `${fluiEstacoesMenor} 256w, ${fluiEstacoesMaior} 510w`, dimensoes: [510, 325], papel: 'frente', desktop: [67, 5, 34], amplo: [67, 15, 34], forca: 5 },
    { src: fluiRecargaMaior, fontes: `${fluiRecargaMenor} 256w, ${fluiRecargaMaior} 510w`, dimensoes: [510, 268], papel: 'principal', desktop: [16, 7, 61], amplo: [14, 8, 66], forca: 8 },
  ],
  'notare': [
    { src: notareHistoricoMaior, fontes: `${notareHistoricoMenor} 256w, ${notareHistoricoMaior} 544w`, dimensoes: [590, 427], papel: 'fundo', desktop: [3, 5, 51], amplo: [-4, 8, 57], forca: 2 },
    { src: notareAcompanhamentoMaior, fontes: `${notareAcompanhamentoMenor} 256w, ${notareAcompanhamentoMaior} 510w`, dimensoes: [510, 372], papel: 'principal', desktop: [31, 6, 65], amplo: [26, 7, 69], forca: 7 },
    { src: notarePrioridadesMaior, fontes: `${notarePrioridadesMenor} 256w, ${notarePrioridadesMaior} 510w`, dimensoes: [510, 332], papel: 'frente', desktop: [5, 27, 30], amplo: [7, 42, 34], forca: 9 },
  ],
  'jardimental': [
    { src: jardimentalRegadorMaior, fontes: `${jardimentalRegadorMenor} 256w, ${jardimentalRegadorMaior} 544w`, dimensoes: [620, 412], papel: 'fundo', desktop: [61, 17, 37], amplo: [60, 29, 40], forca: 3 },
    { src: jardimentalHibiscoMaior, fontes: `${jardimentalHibiscoMenor} 256w, ${jardimentalHibiscoMaior} 544w`, dimensoes: [620, 441], papel: 'principal', desktop: [20, 10, 63], amplo: [12, 7, 73], forca: 7 },
    { src: jardimentalBrotoMaior, fontes: `${jardimentalBrotoMenor} 256w, ${jardimentalBrotoMaior} 439w`, dimensoes: [439, 500], papel: 'frente', desktop: [3, 27, 23], amplo: [5, 39, 22], forca: 9 },
  ],
  'estelar': [
    { src: estelarConstelacaoMaior, fontes: `${estelarConstelacaoMenor} 256w, ${estelarConstelacaoMaior} 510w`, dimensoes: [510, 341], papel: 'fundo', desktop: [1, 8, 81], amplo: [2, 21, 87], forca: 3 },
    { src: estelarJornadaMaior, fontes: `${estelarJornadaMenor} 256w, ${estelarJornadaMaior} 510w`, dimensoes: [510, 401], papel: 'frente', desktop: [69, 14, 28], amplo: [69, 28, 28], forca: 5 },
    { src: estelarAstronautaMaior, fontes: `${estelarAstronautaMenor} 256w, ${estelarAstronautaMaior} 478w`, dimensoes: [478, 590], papel: 'principal', desktop: [22, 14, 39], amplo: [22, 9, 43], forca: 9 },
  ],
  'sportsx': [
    { src: sportsxPercursoMaior, fontes: `${sportsxPercursoMenor} 256w, ${sportsxPercursoMaior} 544w`, dimensoes: [680, 339], papel: 'fundo', desktop: [-3, 19, 74], amplo: [-6, 38, 82], forca: 3 },
    { src: sportsxEscaladaMaior, fontes: `${sportsxEscaladaMenor} 256w, ${sportsxEscaladaMaior} 544w`, dimensoes: [620, 576], papel: 'principal', desktop: [50, 13, 45], amplo: [47, 9, 48], forca: 9 },
    { src: sportsxConexaoMaior, fontes: `${sportsxConexaoMenor} 256w, ${sportsxConexaoMaior} 500w`, dimensoes: [500, 339], papel: 'frente', desktop: [8, 24, 32], amplo: [6, 28, 38], forca: 6 },
  ],
  'reuse': [
    { src: reuseReusoMaior, fontes: `${reuseReusoMenor} 256w, ${reuseReusoMaior} 544w`, dimensoes: [590, 412], papel: 'fundo', desktop: [-1, 5, 49], amplo: [1, 15, 52], forca: 3 },
    { src: reuseDescobertaMaior, fontes: `${reuseDescobertaMenor} 256w, ${reuseDescobertaMaior} 398w`, dimensoes: [398, 510], papel: 'frente', desktop: [68, 6, 29], amplo: [72, 5, 28], forca: 7 },
    { src: reuseObjetosMaior, fontes: `${reuseObjetosMenor} 256w, ${reuseObjetosMaior} 544w`, dimensoes: [590, 397], papel: 'principal', desktop: [28, 14, 59], amplo: [25, 28, 65], forca: 9 },
  ],
  'iara-games': [
    { src: iaraGamesVitrineMaior, fontes: `${iaraGamesVitrineMenor} 256w, ${iaraGamesVitrineMaior} 544w`, dimensoes: [590, 389], papel: 'fundo', desktop: [-3, 9, 70], amplo: [-4, 19, 78], forca: 3 },
    { src: iaraGamesFichasMaior, fontes: `${iaraGamesFichasMenor} 256w, ${iaraGamesFichasMaior} 510w`, dimensoes: [510, 345], papel: 'principal', desktop: [25, 8, 61], amplo: [23, 13, 70], forca: 8 },
    { src: iaraGamesDescobertaMaior, fontes: `${iaraGamesDescobertaMenor} 256w, ${iaraGamesDescobertaMaior} 544w`, dimensoes: [590, 412], papel: 'frente', desktop: [69, 15, 31], amplo: [70, 12, 34], forca: 10 },
  ],
};
