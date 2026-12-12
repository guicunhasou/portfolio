import flui1 from '../assets/imagens/modais/flui-galeria-1.webp';
import flui1Media from '../assets/imagens/modais/flui-galeria-1-900.webp';
import flui2 from '../assets/imagens/modais/flui-galeria-2.webp';
import flui2Media from '../assets/imagens/modais/flui-galeria-2-900.webp';
import flui3 from '../assets/imagens/modais/flui-galeria-3.webp';
import flui3Media from '../assets/imagens/modais/flui-galeria-3-900.webp';
import notare1 from '../assets/imagens/modais/notare-galeria-1.webp';
import notare1Media from '../assets/imagens/modais/notare-galeria-1-900.webp';
import notare2 from '../assets/imagens/modais/notare-galeria-2.webp';
import notare2Media from '../assets/imagens/modais/notare-galeria-2-900.webp';
import notare3 from '../assets/imagens/modais/notare-galeria-3.webp';
import notare3Media from '../assets/imagens/modais/notare-galeria-3-900.webp';
import capaJardimental from '../assets/imagens/capa-jardimental.webp';
import jardimental1 from '../assets/imagens/modais/jardimental-1.webp';
import jardimental2 from '../assets/imagens/modais/jardimental-2.webp';
import jardimental3 from '../assets/imagens/modais/jardimental-3.webp';
import capaEstelar from '../assets/imagens/capa-estelar.webp';
import estelar1 from '../assets/imagens/modais/estelar-1.webp';
import estelar2 from '../assets/imagens/modais/estelar-2.webp';
import estelar3 from '../assets/imagens/modais/estelar-3.webp';
import capaSportsx from '../assets/imagens/capa-sportsx.webp';
import sportsx1 from '../assets/imagens/modais/sportsx-1.webp';
import sportsx2 from '../assets/imagens/modais/sportsx-2.webp';
import sportsx3 from '../assets/imagens/modais/sportsx-3.webp';
import capaEmojis from '../assets/imagens/capa-emojis.png';
import emojis1 from '../assets/imagens/modais/emojis-galeria-1.jpg';
import emojis2 from '../assets/imagens/modais/emojis-galeria-2.png';
import emojis3 from '../assets/imagens/modais/emojis-galeria-3.png';
import reuse1 from '../assets/imagens/modais/reuse-galeria-1.webp';
import reuse1Media from '../assets/imagens/modais/reuse-galeria-1-900.webp';
import reuse2 from '../assets/imagens/modais/reuse-galeria-2.webp';
import reuse2Media from '../assets/imagens/modais/reuse-galeria-2-900.webp';
import reuse3 from '../assets/imagens/modais/reuse-galeria-3.webp';
import reuse3Media from '../assets/imagens/modais/reuse-galeria-3-900.webp';
import capaIaragames from '../assets/imagens/capa-iara.webp';
import iaragames1 from '../assets/imagens/modais/iara-1.webp';
import iaragames2 from '../assets/imagens/modais/iara-2.webp';
import iaragames3 from '../assets/imagens/modais/iara-3.webp';
import type { ColaboradorProjeto, Projeto } from '../types/projeto';

const colaboradores = {
  isa: { nome: "Isa Alves", url: "https://www.linkedin.com/in/isalvesb/" },
  kauane: { nome: "Kauane Cavalcante", url: "https://www.linkedin.com/in/kauanecavalcante" },
  mirna: { nome: "Mirna Marinho", url: "https://www.linkedin.com/in/amimarinho/" },
  matheus: { nome: "Matheus Dias Gomes Silva" },
} satisfies Record<string, ColaboradorProjeto>;

function fontesGaleria(original: string, media: string) {
  return `${media} 900w, ${original} 1774w`;
}

const fontesCapaFlui = fontesGaleria(flui1, flui1Media);
const fontesCapaNotare = fontesGaleria(notare1, notare1Media);
const fontesCapaReuse = fontesGaleria(reuse1, reuse1Media);

const publicadoNaVercel =
  import.meta.env.VITE_VERCEL_ENV === "preview" ||
  import.meta.env.VITE_VERCEL_ENV === "production";

export const projetos: Projeto[] = [
  {
    id: "flui",
    nome: "Flui",
    descricaoCurta: "Mapa e planejador de recarga para veículos elétricos.",
    descricaoCompleta: "Projeto em equipe para ajudar motoristas a explorar pontos de recarga, comparar conectores e potência e planejar paradas. Contribuí para o planejador de viagem, a lógica da FluIA e a integração Web. A demonstração usa estações e disponibilidade simuladas.",
    reconhecimento: {
      rotulo: "2º lugar no EV Mobility Challenge do NEXT FIAP 2026",
      url: "https://www.fiap.com.br/2026/11/03/vencedores-next-2026-anunciados-no-palco-principal-lista-completa/",
    },
    colaboradores: [colaboradores.isa, colaboradores.kauane, colaboradores.mirna],
    imagem: flui1,
    imagemSrcSet: fontesCapaFlui,
    textoAlternativo: "Marca Flui, motorista, carro elétrico em recarga e tela do mapa.",
    imagensModal: [
      { src: flui1, srcSet: fontesCapaFlui, textoAlternativo: "Marca Flui, motorista, carro elétrico em recarga e tela do mapa." },
      { src: flui2, srcSet: fontesGaleria(flui2, flui2Media), textoAlternativo: "Busca e filtros, detalhes de uma estação e planejador de viagens." },
      { src: flui3, srcSet: fontesGaleria(flui3, flui3Media), textoAlternativo: "Duas telas da FluIA com recomendação de recarga e sua explicação." },
    ],
    tags: ["React Native", "Expo", "TypeScript", "Google Maps", "Leaflet", "AsyncStorage"],
    links: [
      {
        rotulo: "Abrir demonstração",
        url: publicadoNaVercel ? "/flui/" : "https://flui-next.vercel.app/",
        tipo: 'site',
      },
      {
        rotulo: "Ver código",
        url: "https://github.com/guicunhasou/flui",
        tipo: 'repositorio',
      },
    ],
  },
  {
    id: "notare",
    nome: "Notare",
    descricaoCurta: "MVP de acompanhamento e organização de ações escolares.",
    descricaoCompleta: "Desenvolvemos o Notare na Startup One da FIAP para reunir registros, prioridades e planos de acompanhamento escolar. Contribuí para o MVP, incluindo as preferências de sugestões por perfil. A demonstração funciona no navegador com perfis e dados fictícios.",
    colaboradores: [colaboradores.isa, colaboradores.kauane, colaboradores.mirna],
    imagem: notare1,
    imagemSrcSet: fontesCapaNotare,
    textoAlternativo: "Marca Notare, profissional em ambiente escolar e notebook com painel de acompanhamento.",
    imagensModal: [
      { src: notare1, srcSet: fontesCapaNotare, textoAlternativo: "Marca Notare, profissional em ambiente escolar e notebook com painel de acompanhamento." },
      { src: notare2, srcSet: fontesGaleria(notare2, notare2Media), textoAlternativo: "Dois notebooks com lista de estudantes e ficha de acompanhamento." },
      { src: notare3, srcSet: fontesGaleria(notare3, notare3Media), textoAlternativo: "Três notebooks com telas de acompanhamento e organização escolar." },
    ],
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    links: [
      {
        rotulo: "Abrir demonstração",
        url: publicadoNaVercel ? "/notare/" : "https://notare-startup.vercel.app/",
        tipo: 'site',
      },
      {
        rotulo: "Ver código",
        url: "https://github.com/guicunhasou/Notare",
        tipo: 'repositorio',
      },
    ],
  },
  {
    id: "jardimental",
    nome: "Jardimental",
    descricaoCurta: "Estudo de caso de um diário de hábitos com jardim virtual.",
    descricaoCompleta: "Criei o Jardimental como estudo de caso de UX/UI para explorar uma forma acolhedora de acompanhar humor e hábitos de bem-estar. O protótipo relaciona check-ins e histórico a um jardim virtual que evolui com a rotina.",
    imagem: capaJardimental,
    textoAlternativo: "Telas do Jardimental com um jardim virtual e histórico emocional.",
    imagensModal: [
      { src: jardimental1, textoAlternativo: "Telas do Jardimental com registro de humor, jardim virtual e histórico emocional." },
      { src: jardimental2, textoAlternativo: "Telas de evolução emocional, check-in diário e resumo do humor." },
      { src: jardimental3, textoAlternativo: "Telas de jardim virtual, comunidade e conteúdo de relaxamento." },
    ],
    tags: ["Figma", "Adobe Photoshop"],
    links: [
      {
        rotulo: "Abrir demonstração",
        url: publicadoNaVercel ? "/jardimental/" : "https://guicunha-jardimental.vercel.app/",
        tipo: 'site',
      },
      {
        rotulo: "Ver estudo de caso",
        url: "https://www.behance.net/gallery/186602883/Jardimental-Estudo-de-Caso-UXUI",
        tipo: 'behance',
      },
    ],
  },
  {
    id: "estelar",
    nome: "Estelar",
    descricaoCurta: "Experiência mobile de bem-estar para astronautas em missões prolongadas.",
    descricaoCompleta: "Desenvolvemos o Estelar em equipe para a Global Solution Space Connect da FIAP, em 2026. Colaborei na concepção, na identidade visual e na prototipação em Figma, além de contribuir para o check-in emocional, a jornada em forma de constelação e os componentes de interface reutilizáveis.",
    colaboradores: [colaboradores.isa, colaboradores.kauane, colaboradores.mirna],
    imagem: capaEstelar,
    textoAlternativo: "Astronauta segurando um coração luminoso ao lado de uma constelação.",
    imagensModal: [
      { src: estelar1, textoAlternativo: "Astronauta ao lado da constelação da jornada emocional e de indicadores de bem-estar." },
      { src: estelar2, textoAlternativo: "Telas de cuidado imediato, jornada, eventos e acompanhamento da missão." },
      { src: estelar3, textoAlternativo: "Telas de radar de suporte, painel da missão e conexão com a Terra." },
    ],
    tags: ["Figma", "React Native", "Expo Router", "TypeScript", "NativeWind", "Lottie", "AsyncStorage"],
    links: [
      {
        rotulo: "Abrir demonstração",
        url: publicadoNaVercel ? "/estelar/" : "https://guicunha-estelar.vercel.app/",
        tipo: 'site',
      },
      {
        rotulo: "Assistir ao pitch",
        url: "https://www.youtube.com/watch?v=V8ryc3rPgbU",
        tipo: 'outro',
      },
      {
        rotulo: "Ver código",
        url: "https://github.com/amimarinho/Estelar",
        tipo: 'repositorio',
      },
    ],
  },
  {
    id: "sportsx",
    nome: "SportsX",
    descricaoCurta: "Plataforma web para descobrir esportes pouco divulgados.",
    descricaoCompleta: "Criamos o SportsX em equipe no Enterprise Challenge da FIAP com Concentrix e Google. O protótipo conecta modalidades a locais de prática e apresenta a proposta de comunidade. Contribuí com JavaScript e documentação, incluindo o carrossel circular de depoimentos e melhorias na navegação e na busca. O projeto conquistou o 2º lugar no FIAP NEXT 2025.",
    colaboradores: [colaboradores.isa, colaboradores.kauane, colaboradores.matheus, colaboradores.mirna],
    imagem: capaSportsx,
    textoAlternativo: "Atleta praticando escalada ao lado de cards de modalidades esportivas.",
    imagensModal: [
      { src: sportsx1, textoAlternativo: "Apresentação visual do SportsX com escalada e cards de modalidades." },
      { src: sportsx2, textoAlternativo: "Telas do SportsX com modalidades esportivas, página inicial e perfil de praticante" },
      { src: sportsx3, textoAlternativo: "Telas do SportsX com detalhes de modalidade, área para patrocinadores e formulário de contato" },
    ],
    tags: ["HTML", "CSS", "JavaScript", "Leaflet", "OpenStreetMap", "Figma"],
    links: [
      {
        rotulo: "Abrir demonstração",
        url: publicadoNaVercel ? "/sportsx/" : "https://fiap-webdesign.github.io/enterprise-challenge-sportsx/",
        tipo: 'site',
      },
      {
        rotulo: "Ver código",
        url: "https://github.com/fiap-webdesign/enterprise-challenge-sportsx",
        tipo: 'repositorio',
      },
    ],
  },
  {
    id: "emojis",
    nome: "Emojis!",
    descricaoCurta: "Editor autoral de expressões ilustradas, apresentado em galeria.",
    descricaoCompleta: "Desenhei um catálogo de olhos e bocas combináveis e implementei um editor com prévia imediata, seleção pelas setas e sorteio. A galeria mostra como a composição visual muda com cada escolha na versão 1.3.0.",
    imagem: capaEmojis,
    textoAlternativo: "Marca Emojis! sobre um padrão de expressões ilustradas.",
    imagensModal: [
      { src: emojis1, textoAlternativo: "Editor Emojis! com um rosto sorridente, setas para trocar olhos e boca e botão de sorteio." },
      { src: emojis2, textoAlternativo: "Base, olhos, boca e resultado da sobreposição das três camadas de uma expressão." },
      { src: emojis3, textoAlternativo: "Três expressões montadas com combinações distintas de olhos e bocas da versão 1.3.0." },
    ],
    tags: ["HTML", "CSS", "JavaScript", "SVG"],
    links: [],
  },
  {
    id: "reuse",
    nome: "ReUse",
    descricaoCurta: "Marketplace acadêmico para compra, venda, troca e doação entre pessoas.",
    descricaoCompleta: "Desenvolvemos em equipe uma experiência Web e mobile para prolongar a vida útil de objetos. Contribuí para a integração e validação da entrega e para a documentação do plano de marketing. O vídeo e a galeria mostram descoberta de itens, filtros e detalhes de anúncios com dados fictícios.",
    colaboradores: [colaboradores.isa, colaboradores.kauane, colaboradores.mirna],
    imagem: reuse1,
    imagemSrcSet: fontesCapaReuse,
    textoAlternativo: "Marca ReUse, objetos reutilizáveis e notebook com vitrine de anúncios.",
    imagensModal: [
      { src: reuse1, srcSet: fontesCapaReuse, textoAlternativo: "Marca ReUse, objetos reutilizáveis e notebook com vitrine de anúncios." },
      { src: reuse2, srcSet: fontesGaleria(reuse2, reuse2Media), textoAlternativo: "Vitrine de itens no notebook e detalhes de um anúncio no celular." },
      { src: reuse3, srcSet: fontesGaleria(reuse3, reuse3Media), textoAlternativo: "Tela de conversas no notebook e detalhes de anúncio em um tablet." },
    ],
    tags: ["Next.js", "React Native", "Expo", "Supabase", "Prisma"],
    links: [
      {
        rotulo: "Abrir demonstração",
        url: publicadoNaVercel ? "/reuse/" : "https://reuse-portfolio-demo.vercel.app/reuse/",
        tipo: 'site',
      },
      {
        rotulo: "Assistir ao pitch",
        url: "https://www.youtube.com/watch?v=6i3HlwCB0co",
        tipo: 'outro',
      },
      {
        rotulo: "Ver código",
        url: "https://github.com/isalvesb/ReUse",
        tipo: 'repositorio',
      },
    ],
  },
  {
    id: "iara-games",
    nome: "Iara Games",
    descricaoCurta: "Catálogo demonstrativo para descobrir jogos e estúdios brasileiros.",
    descricaoCompleta: "A equipe criou uma vitrine com catálogo, fichas de jogos e cadastro simulado. Trabalhei no front-end com foco em navegação por teclado, tipografia e cadastro demonstrativo. Também colaborei em um protótipo separado de fórum com listagem e busca em Node-RED Dashboard.",
    colaboradores: [colaboradores.isa, colaboradores.kauane, colaboradores.matheus],
    imagem: capaIaragames,
    textoAlternativo: "Personagem Iara ao lado de capas de jogos brasileiros.",
    imagensModal: [
      { src: iaragames1, textoAlternativo: "Ilustração da Iara ao lado de capas de jogos no estudo de caso." },
      { src: iaragames2, textoAlternativo: "Telas da Iara Games com página inicial, fórum e perfil da personagem" },
      { src: iaragames3, textoAlternativo: "Telas da Iara Games com detalhes de jogos, catálogo e página de compra" },
    ],
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node-RED Dashboard"],
    links: [
      {
        rotulo: "Abrir demonstração",
        url: publicadoNaVercel ? "/iaragames/" : "https://guicunhasou.github.io/iara-games/index.html",
        tipo: 'site',
      },
      {
        rotulo: "Ver código",
        url: "https://github.com/guicunhasou/iara-games",
        tipo: 'repositorio',
      },
    ],
  },
];
