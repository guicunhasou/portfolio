import { artesNarrativas } from './artesNarrativas';

const numerosComposicao = [1, 2, 3] as const;
export type NumeroComposicao = typeof numerosComposicao[number];
export type FormatoComposicao = 'desktop' | 'mobile';
export type ComposicoesSelecionadas = Record<FormatoComposicao, NumeroComposicao>;

export function escolherComposicaoDaPrevia(projeto: string, valor: string | null) {
  if (!Object.hasOwn(artesNarrativas, projeto)) return undefined;
  const artes = artesNarrativas[projeto];
  return numerosComposicao.find((numero) => String(numero) === valor && artes?.desktop[numero] && artes.mobile[numero]);
}

export function sortearComposicoes(projeto: string, anterior?: ComposicoesSelecionadas): ComposicoesSelecionadas | undefined {
  const artes = artesNarrativas[projeto];
  if (!artes) return undefined;

  const sortear = (formato: FormatoComposicao) => {
    const alternativas = numerosComposicao.filter((numero) => artes[formato][numero] && numero !== anterior?.[formato]);
    return alternativas[Math.floor(Math.random() * alternativas.length)];
  };
  return { desktop: sortear('desktop'), mobile: sortear('mobile') };
}
