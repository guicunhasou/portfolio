import { lazy } from 'react';

type ModuloDetalhes = typeof import('./DetalhesProjeto');
let carregado: ModuloDetalhes | undefined;
let pendente: Promise<ModuloDetalhes> | undefined;

export function prepararDetalhes() {
  return pendente ??= import('./DetalhesProjeto').then(modulo => {
    carregado = modulo;
    return modulo;
  }).catch(erro => {
    pendente = undefined;
    throw erro;
  });
}

const sobDemanda = lazy(prepararDetalhes);

export function obterDetalhes() {
  return carregado?.default ?? sobDemanda;
}
