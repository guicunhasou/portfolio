export type IncorporacaoProjeto = {
  url: string;
  formato?: 'retrato';
  geolocalizacao?: boolean;
};

type ExperienciaProjeto = {
  caminhoPublico: string;
  incorporacao?: IncorporacaoProjeto;
};

// As origens independentes mantêm o armazenamento e a execução separados do portfólio.
const experiencias: Record<string, ExperienciaProjeto> = {
  flui: {
    caminhoPublico: '/flui/',
    incorporacao: { url: 'https://flui-next.vercel.app/flui/map', geolocalizacao: true },
  },
  notare: { caminhoPublico: '/notare/' },
  jardimental: {
    caminhoPublico: '/jardimental/',
    incorporacao: { url: 'https://guicunha-jardimental.vercel.app/app.html', formato: 'retrato' },
  },
  estelar: {
    caminhoPublico: '/estelar/',
    incorporacao: { url: 'https://guicunha-estelar.vercel.app/' },
  },
  sportsx: {
    caminhoPublico: '/sportsx/',
    incorporacao: { url: 'https://fiap-webdesign.github.io/enterprise-challenge-sportsx/' },
  },
  reuse: {
    caminhoPublico: '/reuse/',
    incorporacao: { url: 'https://reuse-portfolio-demo.vercel.app/reuse/' },
  },
  'iara-games': {
    caminhoPublico: '/iaragames/',
    incorporacao: { url: 'https://guicunhasou.github.io/iara-games/' },
  },
};

export default experiencias;
