export type ColaboradorProjeto = {
  nome: string;
  url?: string;
};

export type ImagemModalProjeto = {
  src: string;
  srcMobile?: string;
  srcSet?: string;
  textoAlternativo: string;
};

export type LinkProjeto = {
  rotulo: string;
  url?: string;
  tipo: 'site' | 'repositorio' | 'figma' | 'medium' | 'behance' | 'video' | 'outro';
};

export type Projeto = {
  id: string;
  nome: string;
  descricaoCurta: string;
  descricaoCompleta: string;
  contribuicao?: string[];
  colaboradores?: ColaboradorProjeto[];
  reconhecimento?: { rotulo: string; url: string };
  imagem?: string;
  imagemSrcSet?: string;
  textoAlternativo: string;
  imagensModal?: ImagemModalProjeto[];
  tags: string[];
  links: LinkProjeto[];
};
