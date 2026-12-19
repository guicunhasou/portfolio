import type { Idioma } from '../idiomas/tipos';

type DescricaoCard = { principal: string; compacta?: string };

export const descricoesCards: Readonly<Record<string, Record<Idioma, DescricaoCard> | undefined>> = {
  flui: {
    pt: { principal: 'Mapa e rotas de recarga para veículos elétricos.', compacta: 'Rotas de recarga para carros elétricos.' },
    en: { principal: 'EV charging map and route planner.', compacta: 'EV charging routes.' },
    es: { principal: 'Mapa y rutas de recarga para vehículos eléctricos.', compacta: 'Rutas de recarga de coches eléctricos.' },
    fr: { principal: 'Carte et itinéraires de recharge électrique.', compacta: 'Itinéraires de recharge électrique.' },
    de: { principal: 'Ladekarte und Routenplanung für E-Autos.', compacta: 'Laderouten für E-Autos.' },
  },
  notare: {
    pt: { principal: 'MVP para organizar o acompanhamento escolar.' },
    en: { principal: 'An MVP for organizing student follow-up.' },
    es: { principal: 'MVP para organizar el seguimiento escolar.' },
    fr: { principal: 'MVP pour organiser le suivi scolaire.' },
    de: { principal: 'Ein MVP für die schulische Betreuung.' },
  },
  jardimental: {
    pt: { principal: 'Estudo de um diário de hábitos com jardim virtual.', compacta: 'Diário de hábitos com jardim virtual.' },
    en: { principal: 'A case study of a habit journal with a virtual garden.', compacta: 'A habit journal with a virtual garden.' },
    es: { principal: 'Estudio de un diario de hábitos con jardín virtual.', compacta: 'Diario de hábitos con jardín virtual.' },
    fr: { principal: 'Étude d’un journal d’habitudes avec jardin virtuel.', compacta: 'Journal d’habitudes et jardin virtuel.' },
    de: { principal: 'Fallstudie zu einem Tagebuch mit virtuellem Garten.', compacta: 'Tagebuch mit virtuellem Garten.' },
  },
  estelar: {
    pt: { principal: 'Bem-estar de astronautas em missões prolongadas.', compacta: 'Bem-estar de astronautas em missão.' },
    en: { principal: 'Well-being for astronauts on long missions.', compacta: 'Astronaut well-being on missions.' },
    es: { principal: 'Bienestar de astronautas en misiones largas.', compacta: 'Bienestar de astronautas en misión.' },
    fr: { principal: 'Bien-être des astronautes en mission prolongée.', compacta: 'Bien-être des astronautes en mission.' },
    de: { principal: 'Wohlbefinden auf langen Raumfahrtmissionen.', compacta: 'Wohlbefinden im All.' },
  },
  sportsx: {
    pt: { principal: 'Plataforma para descobrir esportes pouco divulgados.', compacta: 'Descoberta de esportes pouco divulgados.' },
    en: { principal: 'A platform for discovering lesser-known sports.', compacta: 'Discover lesser-known sports.' },
    es: { principal: 'Plataforma para descubrir deportes poco difundidos.', compacta: 'Descubre deportes poco conocidos.' },
    fr: { principal: 'Plateforme pour découvrir des sports méconnus.', compacta: 'À la découverte de sports méconnus.' },
    de: { principal: 'Plattform für weniger bekannte Sportarten.', compacta: 'Weniger bekannte Sportarten entdecken.' },
  },
  reuse: {
    pt: { principal: 'Marketplace de itens usados entre pessoas.' },
    en: { principal: 'A peer-to-peer marketplace for secondhand goods.', compacta: 'A secondhand marketplace.' },
    es: { principal: 'Mercado de segunda mano entre particulares.' },
    fr: { principal: 'Marché de seconde main entre particuliers.' },
    de: { principal: 'Gebrauchtwarenmarkt von privat zu privat.', compacta: 'Marktplatz für gebrauchte Dinge.' },
  },
  'iara-games': {
    pt: { principal: 'Catálogo de jogos e estúdios brasileiros.' },
    en: { principal: 'A catalogue of Brazilian games and studios.' },
    es: { principal: 'Catálogo de juegos y estudios brasileños.' },
    fr: { principal: 'Catalogue de jeux et de studios brésiliens.' },
    de: { principal: 'Katalog brasilianischer Spiele und Studios.' },
  },
};
