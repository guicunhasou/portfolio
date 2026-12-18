import painelNotare from '../assets/imagens/modais/notare-painel.webp';

export type IncorporacaoProjeto = {
  url: string;
  geolocalizacao?: boolean;
};

type ExperienciaProjeto = {
  caminhoPublico: string;
  dispositivo: 'iphone' | 'macbook';
  incorporacao?: IncorporacaoProjeto;
  imagemPrevia?: string;
};

// As origens independentes mantêm o armazenamento e a execução separados do portfólio.
const experiencias: Record<string, ExperienciaProjeto> = {
  flui: {
    caminhoPublico: '/flui/',
    dispositivo: 'iphone',
    incorporacao: { url: 'https://flui-next.vercel.app/flui/map', geolocalizacao: true },
  },
  notare: {
    caminhoPublico: '/notare/',
    dispositivo: 'macbook',
    imagemPrevia: painelNotare,
  },
  jardimental: {
    caminhoPublico: '/jardimental/',
    dispositivo: 'iphone',
    incorporacao: { url: 'https://guicunha-jardimental.vercel.app/app.html' },
  },
  estelar: {
    caminhoPublico: '/estelar/',
    dispositivo: 'iphone',
    incorporacao: { url: 'https://guicunha-estelar.vercel.app/' },
  },
  sportsx: {
    caminhoPublico: '/sportsx/',
    dispositivo: 'macbook',
    incorporacao: { url: 'https://fiap-webdesign.github.io/enterprise-challenge-sportsx/' },
  },
  reuse: {
    caminhoPublico: '/reuse/',
    dispositivo: 'macbook',
    incorporacao: { url: 'https://reuse-portfolio-demo.vercel.app/reuse/' },
  },
  'iara-games': {
    caminhoPublico: '/iaragames/',
    dispositivo: 'macbook',
    incorporacao: { url: 'https://guicunhasou.github.io/iara-games/' },
  },
};

export default experiencias;
