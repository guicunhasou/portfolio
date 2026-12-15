import type { Projeto } from '../types/projeto';
import type { Idioma } from './tipos';

type TipoControle = 'tema' | 'idioma' | 'acessibilidade';
type TemaPreferido = 'claro' | 'escuro' | 'sistema';
type TemaAtivo = Exclude<TemaPreferido, 'sistema'>;

type TraducaoInterface = {
  metadados: {
    titulo: string;
    descricao: string;
    descricaoSocial: string;
    imagemSocialAlt: string;
    localeSocial: string;
  };
  geral: {
    abreNovaAba: string;
    linkEmBreve: string;
  };
  controles: {
    ariaGrupo: string;
    rotulos: Record<TipoControle, string>;
    temaAtivo: Record<TemaAtivo, string>;
    idiomaAtivo: string;
    fecharOpcoes: string;
    escolherTema: string;
    escolherIdioma: string;
    escolherAcessibilidade: string;
    preferenciasAcessibilidade: {
      reduzirMovimento: string;
      pausarAnimacoes: string;
      contrasteReforcado: string;
      destacarLinks: string;
    };
    temas: Record<TemaPreferido, string>;
  };
  perfil: {
    areas: [string, string];
    bioInicio: string;
    bioDepoisFiap: string;
    bioLinhas: [string, string, string];
    fotoAlt: string;
  };
  sociais: {
    ariaLista: string;
  };
  projetos: {
    tituloSecao: string;
    verMaisProjetos: string;
    verMenosProjetos: string;
    verDetalhes: string;
    fechar: string;
    projetoEmGrupo: string;
    desenvolvimentoAutoral: string;
    linkedinDe: string;
    imagensProjeto: string;
    conteudoProjeto: string;
    imagemAnterior: string;
    proximaImagem: string;
    posicaoImagem: string;
    previaAtualizacao: string;
    tecnologiasCompetencias: string;
    acoesProjeto: string;
    experiencia: {
      experimentar: string;
      verPrevia: string;
      voltar: string;
      reconhecimento: string;
      abrir: string;
      abrirCurto: string;
      tituloIframe: string;
      capturaProjeto: string;
      carregando: string;
      carregandoSobre: string;
      indisponivel: string;
      somenteExterno: string;
      tentarNovamente: string;
    };
  };
  rodape: {
    feitoEm: string;
    ariaRepositorio: string;
    versaoAtual: string;
  };
};

export const traducoes: Record<Idioma, TraducaoInterface> = {
  pt: {
    metadados: {
      titulo: 'Guilherme Cunha | Portfólio',
      descricao:
        'Portfólio de Guilherme Cunha, formado em Web Design pela FIAP com foco em UX/UI, desenvolvimento web, React, React Native e Figma.',
      descricaoSocial:
        'Interfaces digitais e desenvolvimento web, com carinho em cada pixel.',
      imagemSocialAlt:
        'Portfólio de Guilherme Cunha, com apresentação pessoal e projetos selecionados',
      localeSocial: 'pt_BR',
    },
    geral: {
      abreNovaAba: 'abre em nova aba',
      linkEmBreve: 'link em breve',
    },
    controles: {
      ariaGrupo: 'Controles de experiência',
      rotulos: {
        tema: 'Tema',
        idioma: 'Idioma',
        acessibilidade: 'Acessibilidade',
      },
      temaAtivo: {
        claro: 'tema claro',
        escuro: 'tema escuro',
      },
      idiomaAtivo: 'idioma',
      fecharOpcoes: 'Fechar opções de',
      escolherTema: 'Escolha o tema do portfólio',
      escolherIdioma: 'Escolha o idioma do portfólio',
      escolherAcessibilidade: 'Preferências adicionais de acessibilidade',
      preferenciasAcessibilidade: {
        reduzirMovimento: 'Reduzir movimento',
        pausarAnimacoes: 'Pausar animações',
        contrasteReforcado: 'Reforçar contraste',
        destacarLinks: 'Destacar links',
      },
      temas: {
        claro: 'Claro',
        escuro: 'Escuro',
        sistema: 'Sistema',
      },
    },
    perfil: {
      areas: ['Desenvolvedor Front-end', 'Designer de Interfaces'],
      bioInicio: 'Formado em Web Design pela',
      bioDepoisFiap: ',',
      bioLinhas: [
        'transformo ideias em interfaces',
        'caprichadas, responsivas e acessíveis,',
        'com carinho em cada pixel.',
      ],
      fotoAlt: 'Retrato de Guilherme Cunha sorrindo',
    },
    sociais: {
      ariaLista: 'Links sociais',
    },
    projetos: {
      tituloSecao: 'Projetos selecionados',
      verMaisProjetos: 'Ver mais projetos',
      verMenosProjetos: 'Ver menos projetos',
      verDetalhes: 'Ver detalhes de',
      fechar: 'Fechar',
      projetoEmGrupo: 'Projeto em grupo com:',
      desenvolvimentoAutoral: 'O que foi desenvolvido?',
      linkedinDe: 'LinkedIn de',
      imagensProjeto: 'Imagens do projeto',
      conteudoProjeto: 'Conteúdo do projeto',
      imagemAnterior: 'Imagem anterior',
      proximaImagem: 'Próxima imagem',
      posicaoImagem: 'Imagem {atual} de {total}',
      previaAtualizacao: 'Prévia visual em atualização',
      tecnologiasCompetencias: 'Tecnologias e competências',
      acoesProjeto: 'Ações do projeto',
      experiencia: {
        experimentar: 'Experimentar',
        verPrevia: 'Ver prévia',
        voltar: 'Voltar ao projeto',
        reconhecimento: 'Reconhecimento',
        abrir: 'Abrir projeto em nova aba',
        abrirCurto: 'Abrir projeto',
        tituloIframe: 'Experiência interativa de {projeto}',
        capturaProjeto: 'Visão geral do painel demonstrativo do {projeto}',
        carregando: 'Carregando experiência…',
        carregandoSobre: 'Carregando detalhes do projeto…',
        indisponivel: 'A experiência não carregou. Estas imagens mostram a demonstração.',
        somenteExterno: 'A demonstração interativa do {projeto} abre em nova aba.',
        tentarNovamente: 'Tentar novamente',
      },
    },
    rodape: {
      feitoEm: 'Feito em Pernambuco',
      ariaRepositorio: 'Abrir o repositório do portfólio em uma nova aba',
      versaoAtual: 'Versão atual',
    },
  },
  en: {
    metadados: {
      titulo: 'Guilherme Cunha | Portfolio',
      descricao:
        'Portfolio of Guilherme Cunha, a Web Design graduate from FIAP focused on UX/UI, web development, React, React Native and Figma.',
      descricaoSocial:
        'Digital interfaces and web development, with care in every pixel.',
      imagemSocialAlt:
        'Guilherme Cunha portfolio, featuring a personal introduction and selected projects',
      localeSocial: 'en_US',
    },
    geral: {
      abreNovaAba: 'opens in a new tab',
      linkEmBreve: 'link coming soon',
    },
    controles: {
      ariaGrupo: 'Experience controls',
      rotulos: {
        tema: 'Theme',
        idioma: 'Language',
        acessibilidade: 'Accessibility',
      },
      temaAtivo: {
        claro: 'light theme',
        escuro: 'dark theme',
      },
      idiomaAtivo: 'language',
      fecharOpcoes: 'Close options for',
      escolherTema: 'Choose the portfolio theme',
      escolherIdioma: 'Choose the portfolio language',
      escolherAcessibilidade: 'Additional accessibility preferences',
      preferenciasAcessibilidade: {
        reduzirMovimento: 'Reduce motion',
        pausarAnimacoes: 'Pause animations',
        contrasteReforcado: 'Increase contrast',
        destacarLinks: 'Highlight links',
      },
      temas: {
        claro: 'Light',
        escuro: 'Dark',
        sistema: 'System',
      },
    },
    perfil: {
      areas: ['Front-end Developer', 'Interface Designer'],
      bioInicio: 'Web Design graduate from',
      bioDepoisFiap: ',',
      bioLinhas: [
        'I turn ideas into polished, responsive',
        'and accessible interfaces,',
        'with care in every pixel.',
      ],
      fotoAlt: 'Portrait of Guilherme Cunha smiling',
    },
    sociais: {
      ariaLista: 'Social links',
    },
    projetos: {
      tituloSecao: 'Selected projects',
      verMaisProjetos: 'Show more projects',
      verMenosProjetos: 'Show fewer projects',
      verDetalhes: 'View details for',
      fechar: 'Close',
      projetoEmGrupo: 'Group project with:',
      desenvolvimentoAutoral: 'What was developed?',
      linkedinDe: 'LinkedIn profile of',
      imagensProjeto: 'Images from project',
      conteudoProjeto: 'Project content',
      imagemAnterior: 'Previous image',
      proximaImagem: 'Next image',
      posicaoImagem: 'Image {atual} of {total}',
      previaAtualizacao: 'Visual preview being updated',
      tecnologiasCompetencias: 'Technologies and skills',
      acoesProjeto: 'Project actions',
      experiencia: {
        experimentar: 'Try it',
        verPrevia: 'View preview',
        voltar: 'Back to project',
        reconhecimento: 'Recognition',
        abrir: 'Open project in a new tab',
        abrirCurto: 'Open project',
        tituloIframe: 'Interactive experience for {projeto}',
        capturaProjeto: 'Overview of the {projeto} demo dashboard',
        carregando: 'Loading experience…',
        carregandoSobre: 'Loading project details…',
        indisponivel: 'The experience couldn’t load. These images show the demo.',
        somenteExterno: '{projeto}’s interactive demo opens in a new tab.',
        tentarNovamente: 'Retry',
      },
    },
    rodape: {
      feitoEm: 'Made in Pernambuco',
      ariaRepositorio: 'Open the portfolio repository in a new tab',
      versaoAtual: 'Current version',
    },
  },
  es: {
    metadados: {
      titulo: 'Guilherme Cunha | Portafolio',
      descricao:
        'Portafolio de Guilherme Cunha, graduado en Web Design por FIAP, enfocado en UX/UI, desarrollo web, React, React Native y Figma.',
      descricaoSocial:
        'Interfaces digitales y desarrollo web, con cuidado en cada píxel.',
      imagemSocialAlt:
        'Portafolio de Guilherme Cunha, con presentación personal y proyectos seleccionados',
      localeSocial: 'es_ES',
    },
    geral: {
      abreNovaAba: 'se abre en una pestaña nueva',
      linkEmBreve: 'enlace próximamente',
    },
    controles: {
      ariaGrupo: 'Controles de experiencia',
      rotulos: {
        tema: 'Tema',
        idioma: 'Idioma',
        acessibilidade: 'Accesibilidad',
      },
      temaAtivo: {
        claro: 'tema claro',
        escuro: 'tema oscuro',
      },
      idiomaAtivo: 'idioma',
      fecharOpcoes: 'Cerrar opciones de',
      escolherTema: 'Elige el tema del portafolio',
      escolherIdioma: 'Elige el idioma del portafolio',
      escolherAcessibilidade: 'Preferencias adicionales de accesibilidad',
      preferenciasAcessibilidade: {
        reduzirMovimento: 'Reducir movimiento',
        pausarAnimacoes: 'Pausar animaciones',
        contrasteReforcado: 'Reforzar contraste',
        destacarLinks: 'Destacar enlaces',
      },
      temas: {
        claro: 'Claro',
        escuro: 'Oscuro',
        sistema: 'Sistema',
      },
    },
    perfil: {
      areas: ['Desarrollador Front-end', 'Diseñador de Interfaces'],
      bioInicio: 'Graduado en Web Design por',
      bioDepoisFiap: ',',
      bioLinhas: [
        'transformo ideas en interfaces cuidadas,',
        'responsivas y accesibles,',
        'con cariño en cada píxel.',
      ],
      fotoAlt: 'Retrato de Guilherme Cunha sonriendo',
    },
    sociais: {
      ariaLista: 'Enlaces sociales',
    },
    projetos: {
      tituloSecao: 'Proyectos seleccionados',
      verMaisProjetos: 'Ver más proyectos',
      verMenosProjetos: 'Ver menos proyectos',
      verDetalhes: 'Ver detalles de',
      fechar: 'Cerrar',
      projetoEmGrupo: 'Proyecto en equipo con:',
      desenvolvimentoAutoral: '¿Qué se desarrolló?',
      linkedinDe: 'LinkedIn de',
      imagensProjeto: 'Imágenes del proyecto',
      conteudoProjeto: 'Contenido del proyecto',
      imagemAnterior: 'Imagen anterior',
      proximaImagem: 'Imagen siguiente',
      posicaoImagem: 'Imagen {atual} de {total}',
      previaAtualizacao: 'Vista previa visual en actualización',
      tecnologiasCompetencias: 'Tecnologías y competencias',
      acoesProjeto: 'Acciones del proyecto',
      experiencia: {
        experimentar: 'Probar',
        verPrevia: 'Ver vista previa',
        voltar: 'Volver al proyecto',
        reconhecimento: 'Reconocimiento',
        abrir: 'Abrir proyecto en una pestaña nueva',
        abrirCurto: 'Abrir proyecto',
        tituloIframe: 'Experiencia interactiva de {projeto}',
        capturaProjeto: 'Vista general del panel de demostración de {projeto}',
        carregando: 'Cargando experiencia…',
        carregandoSobre: 'Cargando los detalles del proyecto…',
        indisponivel: 'No se pudo cargar la experiencia. Estas imágenes muestran la demo.',
        somenteExterno: 'La demo interactiva de {projeto} se abre en una pestaña nueva.',
        tentarNovamente: 'Volver a intentar',
      },
    },
    rodape: {
      feitoEm: 'Hecho en Pernambuco',
      ariaRepositorio: 'Abrir el repositorio del portafolio en una pestaña nueva',
      versaoAtual: 'Versión actual',
    },
  },
  fr: {
    metadados: {
      titulo: 'Guilherme Cunha | Portfolio',
      descricao:
        'Portfolio de Guilherme Cunha, diplômé en Web Design de la FIAP, spécialisé en UX/UI, développement web, React, React Native et Figma.',
      descricaoSocial:
        'Interfaces numériques et développement web, avec soin dans chaque pixel.',
      imagemSocialAlt:
        'Portfolio de Guilherme Cunha, avec une présentation personnelle et des projets sélectionnés',
      localeSocial: 'fr_FR',
    },
    geral: {
      abreNovaAba: 's’ouvre dans un nouvel onglet',
      linkEmBreve: 'lien bientôt disponible',
    },
    controles: {
      ariaGrupo: 'Contrôles de l’expérience',
      rotulos: {
        tema: 'Thème',
        idioma: 'Langue',
        acessibilidade: 'Accessibilité',
      },
      temaAtivo: {
        claro: 'thème clair',
        escuro: 'thème sombre',
      },
      idiomaAtivo: 'langue',
      fecharOpcoes: 'Fermer les options de',
      escolherTema: 'Choisissez le thème du portfolio',
      escolherIdioma: 'Choisissez la langue du portfolio',
      escolherAcessibilidade: 'Préférences d’accessibilité supplémentaires',
      preferenciasAcessibilidade: {
        reduzirMovimento: 'Réduire les mouvements',
        pausarAnimacoes: 'Mettre en pause les animations',
        contrasteReforcado: 'Renforcer le contraste',
        destacarLinks: 'Mettre les liens en évidence',
      },
      temas: {
        claro: 'Clair',
        escuro: 'Sombre',
        sistema: 'Système',
      },
    },
    perfil: {
      areas: ['Développeur Front-end', 'Designer d’Interfaces'],
      bioInicio: 'Diplômé en Web Design de la',
      bioDepoisFiap: ',',
      bioLinhas: [
        'je transforme les idées en interfaces soignées,',
        'responsives et accessibles,',
        'avec soin dans chaque pixel.',
      ],
      fotoAlt: 'Portrait de Guilherme Cunha souriant',
    },
    sociais: {
      ariaLista: 'Liens sociaux',
    },
    projetos: {
      tituloSecao: 'Projets sélectionnés',
      verMaisProjetos: 'Voir plus de projets',
      verMenosProjetos: 'Voir moins de projets',
      verDetalhes: 'Voir les détails de',
      fechar: 'Fermer',
      projetoEmGrupo: 'Projet en équipe avec :',
      desenvolvimentoAutoral: 'Qu’est-ce qui a été développé ?',
      linkedinDe: 'Profil LinkedIn de',
      imagensProjeto: 'Images du projet',
      conteudoProjeto: 'Contenu du projet',
      imagemAnterior: 'Image précédente',
      proximaImagem: 'Image suivante',
      posicaoImagem: 'Image {atual} sur {total}',
      previaAtualizacao: 'Aperçu visuel en cours de mise à jour',
      tecnologiasCompetencias: 'Technologies et compétences',
      acoesProjeto: 'Actions du projet',
      experiencia: {
        experimentar: 'Essayer',
        verPrevia: 'Voir l’aperçu',
        voltar: 'Retour au projet',
        reconhecimento: 'Distinction',
        abrir: 'Ouvrir le projet dans un nouvel onglet',
        abrirCurto: 'Ouvrir le projet',
        tituloIframe: 'Expérience interactive de {projeto}',
        capturaProjeto: 'Aperçu du tableau de bord de démonstration de {projeto}',
        carregando: 'Chargement de l’expérience…',
        carregandoSobre: 'Chargement des détails du projet…',
        indisponivel: 'L’expérience n’a pas pu se charger. Ces images présentent la démo.',
        somenteExterno: 'La démo interactive de {projeto} s’ouvre dans un nouvel onglet.',
        tentarNovamente: 'Réessayer',
      },
    },
    rodape: {
      feitoEm: 'Créé au Pernambuco',
      ariaRepositorio: 'Ouvrir le dépôt du portfolio dans un nouvel onglet',
      versaoAtual: 'Version actuelle',
    },
  },
  de: {
    metadados: {
      titulo: 'Guilherme Cunha | Portfolio',
      descricao:
        'Portfolio von Guilherme Cunha, Webdesign-Absolvent der FIAP mit Schwerpunkt auf UX/UI, Webentwicklung, React, React Native und Figma.',
      descricaoSocial:
        'Digitale Interfaces und Webentwicklung, mit Sorgfalt in jedem Pixel.',
      imagemSocialAlt:
        'Portfolio von Guilherme Cunha mit persönlicher Vorstellung und ausgewählten Projekten',
      localeSocial: 'de_DE',
    },
    geral: {
      abreNovaAba: 'öffnet sich in einem neuen Tab',
      linkEmBreve: 'Link folgt in Kürze',
    },
    controles: {
      ariaGrupo: 'Einstellungen für das Erlebnis',
      rotulos: {
        tema: 'Design',
        idioma: 'Sprache',
        acessibilidade: 'Barrierefrei',
      },
      temaAtivo: {
        claro: 'helles Design',
        escuro: 'dunkles Design',
      },
      idiomaAtivo: 'Sprache',
      fecharOpcoes: 'Optionen schließen:',
      escolherTema: 'Design des Portfolios auswählen',
      escolherIdioma: 'Sprache des Portfolios auswählen',
      escolherAcessibilidade: 'Zusätzliche Einstellungen zur Barrierefreiheit',
      preferenciasAcessibilidade: {
        reduzirMovimento: 'Bewegung reduzieren',
        pausarAnimacoes: 'Animationen pausieren',
        contrasteReforcado: 'Kontrast verstärken',
        destacarLinks: 'Links hervorheben',
      },
      temas: {
        claro: 'Hell',
        escuro: 'Dunkel',
        sistema: 'System',
      },
    },
    perfil: {
      areas: ['Frontend-Entwickler', 'Interface-Designer'],
      bioInicio: 'Ich habe einen Abschluss in Webdesign von der',
      bioDepoisFiap: '.',
      bioLinhas: [
        'Ich verwandle Ideen in sorgfältig gestaltete,',
        'responsive und barrierefreie Interfaces,',
        'mit Sorgfalt in jedem Pixel.',
      ],
      fotoAlt: 'Porträt von Guilherme Cunha lächelnd',
    },
    sociais: {
      ariaLista: 'Links zu sozialen Netzwerken',
    },
    projetos: {
      tituloSecao: 'Ausgewählte Projekte',
      verMaisProjetos: 'Mehr Projekte anzeigen',
      verMenosProjetos: 'Weniger Projekte anzeigen',
      verDetalhes: 'Details anzeigen für',
      fechar: 'Schließen',
      projetoEmGrupo: 'Gruppenprojekt mit:',
      desenvolvimentoAutoral: 'Was wurde entwickelt?',
      linkedinDe: 'LinkedIn-Profil von',
      imagensProjeto: 'Bilder des Projekts',
      conteudoProjeto: 'Projektinhalte',
      imagemAnterior: 'Vorheriges Bild',
      proximaImagem: 'Nächstes Bild',
      posicaoImagem: 'Bild {atual} von {total}',
      previaAtualizacao: 'Visuelle Vorschau wird aktualisiert',
      tecnologiasCompetencias: 'Technologien und Kompetenzen',
      acoesProjeto: 'Projektaktionen',
      experiencia: {
        experimentar: 'Ausprobieren',
        verPrevia: 'Vorschau ansehen',
        voltar: 'Zurück zum Projekt',
        reconhecimento: 'Auszeichnung',
        abrir: 'Projekt in einem neuen Tab öffnen',
        abrirCurto: 'Projekt öffnen',
        tituloIframe: 'Interaktives Erlebnis für {projeto}',
        capturaProjeto: 'Übersicht des Demo-Dashboards von {projeto}',
        carregando: 'Erlebnis wird geladen…',
        carregandoSobre: 'Projektdetails werden geladen…',
        indisponivel: 'Das Erlebnis konnte nicht geladen werden. Diese Bilder zeigen die Demo.',
        somenteExterno: 'Die interaktive {projeto}-Demo öffnet sich in einem neuen Tab.',
        tentarNovamente: 'Erneut versuchen',
      },
    },
    rodape: {
      feitoEm: 'Entstanden in Pernambuco',
      ariaRepositorio: 'Portfolio-Repository in einem neuen Tab öffnen',
      versaoAtual: 'Aktuelle Version',
    },
  },
};

type TraducaoProjeto = {
  descricaoCurta: string;
  descricaoCompleta: string;
  reconhecimento?: string;
  textoAlternativo: string;
  textosAlternativosModal: string[];
  rotulosLinks: string[];
};

type IdiomaTraduzido = Exclude<Idioma, 'pt'>;

const traducoesProjetos: Record<IdiomaTraduzido, Record<string, TraducaoProjeto>> = {
  en: {
    "flui": {
      descricaoCurta: "A charging map and trip planner for electric vehicles.",
      descricaoCompleta: "Our team built Flui to help drivers explore charging points, compare connector types and power, and plan stops. I contributed to the trip planner, FluIA logic, and Web integration. The demo uses simulated stations and availability.",
      reconhecimento: "Second place in the EV Mobility Challenge at NEXT FIAP 2026",
      textoAlternativo: "Flui logo, driver, charging electric car and map screen.",
      textosAlternativosModal: [
        "Flui logo, driver, charging electric car and map screen.",
        "Search and filters, charging station details and trip planner.",
        "Two FluIA screens showing a charging recommendation and its explanation.",
      ],
      rotulosLinks: ["Open demo", "View source"],
    },
    "notare": {
      descricaoCurta: "An MVP for monitoring student needs and organizing school follow-up.",
      descricaoCompleta: "Our FIAP Startup One team developed Notare to bring records, priorities, and student follow-up plans together. I contributed to the MVP, including suggestion preferences for each profile. The browser demo uses fictional profiles and data.",
      textoAlternativo: "Notare logo, school professional and laptop with a monitoring dashboard.",
      textosAlternativosModal: [
        "Notare logo, school professional and laptop with a monitoring dashboard.",
        "Two laptops showing a student list and a follow-up profile.",
        "Three laptops showing school follow-up and organization screens.",
      ],
      rotulosLinks: ["Open demo", "View source"],
    },
    "jardimental": {
      descricaoCurta: "A UX/UI case study for a habit journal with a virtual garden.",
      descricaoCompleta: "I created Jardimental as a UX/UI case study to explore a welcoming way to track mood and well-being habits. The prototype connects check-ins and history to a virtual garden that grows with the user’s routine.",
      textoAlternativo: "Jardimental screens showing a virtual garden and mood history.",
      textosAlternativosModal: [
        "Jardimental screens with mood check-in, virtual garden, and mood history.",
        "Screens for mood trends, daily check-in, and mood summary.",
        "Screens for the virtual garden, community, and relaxation content.",
      ],
      rotulosLinks: ["Open demo", "View case study"],
    },
    "estelar": {
      descricaoCurta: "A mobile well-being experience for astronauts on long missions.",
      descricaoCompleta: "Our team developed Estelar for FIAP’s 2026 Space Connect Global Solution. I collaborated on the concept, visual identity, and Figma prototype, and contributed to the emotional check-in, constellation-based journey, and reusable interface components.",
      textoAlternativo: "Astronaut holding a glowing heart beside a constellation.",
      textosAlternativosModal: [
        "Astronaut beside the emotional journey constellation and well-being indicators.",
        "Screens for immediate care, emotional journey, events, and mission status.",
        "Screens for support radar, mission status, and connection with Earth.",
      ],
      rotulosLinks: ["Open demo", "Watch the pitch", "View source"],
    },
    "sportsx": {
      descricaoCurta: "A Web platform for discovering lesser-known sports.",
      descricaoCompleta: "Our team created SportsX for FIAP’s Enterprise Challenge with Concentrix and Google. The prototype connects sports with places to practice and illustrates the community concept. I contributed JavaScript and documentation, including the circular testimonial carousel and improvements to navigation and search. The project took second place at FIAP NEXT 2025.",
      textoAlternativo: "A climber beside cards for different sports.",
      textosAlternativosModal: [
        "SportsX artwork with climbing and cards for different sports.",
        "SportsX screens with sports categories, home page and athlete profile",
        "SportsX screens with sport details, sponsor area and contact form",
      ],
      rotulosLinks: ["Open demo", "View source"],
    },
    "emojis": {
      descricaoCurta: "An original illustrated-expression editor, presented as a gallery.",
      descricaoCompleta: "I drew a collection of mix-and-match eyes and mouths and built an editor with instant previews, arrow controls, and random selection. The gallery shows how each choice changes the composition in version 1.3.0.",
      textoAlternativo: "Emojis! logo over a pattern of illustrated faces.",
      textosAlternativosModal: [
        "Emojis! editor with a smiling face, arrows for eyes and mouth, and a random button.",
        "Face base, eyes, mouth, and the result of layering all three.",
        "Three expressions made from different eyes and mouths in version 1.3.0.",
      ],
      rotulosLinks: [],
    },
    "reuse": {
      descricaoCurta: "An academic marketplace for buying, selling, swapping, and donating items.",
      descricaoCompleta: "Our team developed a Web and mobile experience to help people keep items in use for longer. I contributed to integration, release validation, and documentation of the marketing plan. The video and gallery show item discovery, filters, and listing details with fictional data.",
      textoAlternativo: "ReUse logo, reusable items and laptop with a marketplace showcase.",
      textosAlternativosModal: [
        "ReUse logo, reusable items and laptop with a marketplace showcase.",
        "Item showcase on a laptop and listing details on a phone.",
        "Conversation screen on a laptop and listing details on a tablet.",
      ],
      rotulosLinks: ["Watch the pitch", "View source"],
    },
    "iara-games": {
      descricaoCurta: "A demo catalogue for discovering Brazilian games and studios.",
      descricaoCompleta: "Our team built a showcase with a catalogue, game detail pages, and a simulated sign-up. I contributed to the front end, focusing on keyboard navigation, typography, and the demo sign-up. I also helped prototype a separate forum with topic listing and search in Node-RED Dashboard.",
      textoAlternativo: "Iara character beside covers of Brazilian games.",
      textosAlternativosModal: [
        "Illustration of Iara beside game covers.",
        "Iara Games screens with home page, forum and character profile",
        "Iara Games screens with game details, catalog and purchase page",
      ],
      rotulosLinks: ["Open demo", "View source"],
    },
  },
  es: {
    "flui": {
      descricaoCurta: "Mapa y planificador de recarga para vehículos eléctricos.",
      descricaoCompleta: "En equipo, creamos Flui para explorar puntos de recarga, comparar conectores y potencia y planificar paradas. Contribuí al planificador de viajes, a la lógica de FluIA y a la integración web. La demostración utiliza estaciones y disponibilidad simuladas.",
      reconhecimento: "Segundo lugar en el EV Mobility Challenge de NEXT FIAP 2026",
      textoAlternativo: "Marca Flui, conductor, coche eléctrico en recarga y pantalla del mapa.",
      textosAlternativosModal: [
        "Marca Flui, conductor, coche eléctrico en recarga y pantalla del mapa.",
        "Búsqueda y filtros, detalles de una estación y planificador de viajes.",
        "Dos pantallas de FluIA con una recomendación de recarga y su explicación.",
      ],
      rotulosLinks: ["Abrir demostración", "Ver código"],
    },
    "notare": {
      descricaoCurta: "MVP para organizar el seguimiento escolar.",
      descricaoCompleta: "Desarrollamos Notare en Startup One de FIAP para reunir registros, prioridades y planes de seguimiento escolar. Contribuí al MVP, incluidas las preferencias de sugerencias por perfil. La demostración web utiliza perfiles y datos ficticios.",
      textoAlternativo: "Marca Notare, profesional en un entorno escolar y portátil con panel de seguimiento.",
      textosAlternativosModal: [
        "Marca Notare, profesional en un entorno escolar y portátil con panel de seguimiento.",
        "Dos portátiles con lista de estudiantes y ficha de seguimiento.",
        "Tres portátiles con pantallas de seguimiento y organización escolar.",
      ],
      rotulosLinks: ["Abrir demostración", "Ver código"],
    },
    "jardimental": {
      descricaoCurta: "Estudio de caso de UX/UI de un diario de hábitos con jardín virtual.",
      descricaoCompleta: "Creé Jardimental como estudio de caso de UX/UI para explorar una forma cercana de registrar el estado de ánimo y los hábitos de bienestar. El prototipo relaciona los registros y el historial con un jardín virtual que crece con la rutina.",
      textoAlternativo: "Pantallas de Jardimental con jardín virtual e historial de ánimo.",
      textosAlternativosModal: [
        "Pantallas de Jardimental con registro de ánimo, jardín virtual e historial.",
        "Pantallas de evolución, registro diario y resumen del estado de ánimo.",
        "Pantallas de jardín virtual, comunidad y contenido de relajación.",
      ],
      rotulosLinks: ["Abrir demostración", "Ver estudio de caso"],
    },
    "estelar": {
      descricaoCurta: "Experiencia móvil de bienestar para astronautas en misiones prolongadas.",
      descricaoCompleta: "Desarrollamos Estelar en equipo para la Global Solution Space Connect de FIAP en 2026. Colaboré en el concepto, la identidad visual y el prototipo en Figma, además de contribuir al registro emocional, al recorrido en forma de constelación y a los componentes reutilizables.",
      textoAlternativo: "Astronauta con un corazón luminoso junto a una constelación.",
      textosAlternativosModal: [
        "Astronauta junto a la constelación del recorrido emocional y los indicadores de bienestar.",
        "Pantallas de cuidado inmediato, recorrido emocional, eventos y estado de la misión.",
        "Pantallas del radar de apoyo, estado de la misión y conexión con la Tierra.",
      ],
      rotulosLinks: ["Abrir demostración", "Ver el pitch", "Ver código"],
    },
    "sportsx": {
      descricaoCurta: "Plataforma web para descubrir deportes poco difundidos.",
      descricaoCompleta: "Creamos SportsX en equipo para el Enterprise Challenge de FIAP con Concentrix y Google. El prototipo conecta modalidades con lugares de práctica y presenta la propuesta de comunidad. Contribuí con JavaScript y documentación, incluidos el carrusel circular de testimonios y mejoras en navegación y búsqueda. El proyecto obtuvo el segundo puesto en FIAP NEXT 2025.",
      textoAlternativo: "Una persona escalando junto a fichas de diferentes deportes.",
      textosAlternativosModal: [
        "Presentación de SportsX con escalada y fichas de modalidades.",
        "Pantallas de SportsX con modalidades deportivas, página inicial y perfil de deportista",
        "Pantallas de SportsX con detalles de modalidad, área para patrocinadores y formulario de contacto",
      ],
      rotulosLinks: ["Abrir demostración", "Ver código"],
    },
    "emojis": {
      descricaoCurta: "Editor de expresiones ilustradas presentado en una galería.",
      descricaoCompleta: "Dibujé un catálogo de ojos y bocas combinables y creé un editor con vista previa inmediata, selección mediante flechas y opción aleatoria. La galería muestra cómo cambia la composición en la versión 1.3.0.",
      textoAlternativo: "Marca de Emojis! sobre un patrón de expresiones ilustradas.",
      textosAlternativosModal: [
        "Editor Emojis! con una cara sonriente, flechas para ojos y boca y un botón aleatorio.",
        "Base, ojos, boca y resultado de superponer las tres capas.",
        "Tres expresiones con distintas combinaciones de ojos y bocas de la versión 1.3.0.",
      ],
      rotulosLinks: [],
    },
    "reuse": {
      descricaoCurta: "Marketplace académico de compra, venta, intercambio y donación.",
      descricaoCompleta: "Desarrollamos en equipo una experiencia web y móvil para prolongar la vida útil de los objetos. Contribuí a la integración, a la validación de la entrega y a la documentación del plan de marketing. El vídeo y la galería muestran el catálogo, los filtros y los anuncios con datos ficticios.",
      textoAlternativo: "Marca ReUse, objetos reutilizables y portátil con escaparate de anuncios.",
      textosAlternativosModal: [
        "Marca ReUse, objetos reutilizables y portátil con escaparate de anuncios.",
        "Catálogo de artículos en un portátil y detalles de un anuncio en un móvil.",
        "Pantalla de conversaciones en un portátil y detalles de un anuncio en una tableta.",
      ],
      rotulosLinks: ["Ver el pitch", "Ver código"],
    },
    "iara-games": {
      descricaoCurta: "Catálogo demostrativo para descubrir juegos y estudios brasileños.",
      descricaoCompleta: "Creamos una vitrina con catálogo, fichas de juegos y registro simulado. Contribuí al front-end con foco en navegación por teclado, tipografía y registro demostrativo. También colaboré en un prototipo de foro separado con listado y búsqueda en Node-RED Dashboard.",
      textoAlternativo: "Personaje de Iara junto a portadas de juegos brasileños.",
      textosAlternativosModal: [
        "Ilustración de Iara junto a portadas de juegos.",
        "Pantallas de Iara Games con página inicial, foro y perfil del personaje",
        "Pantallas de Iara Games con detalles de juegos, catálogo y página de compra",
      ],
      rotulosLinks: ["Abrir demostración", "Ver código"],
    },
  },
  fr: {
    "flui": {
      descricaoCurta: "Une carte et un planificateur de recharge pour véhicules électriques.",
      descricaoCompleta: "En équipe, nous avons créé Flui pour explorer les bornes, comparer les connecteurs et les puissances, et planifier les arrêts. J’ai contribué au planificateur, à la logique de FluIA et à l’intégration Web. Les bornes et leur disponibilité sont simulées dans la démo.",
      reconhecimento: "Deuxième place au EV Mobility Challenge du NEXT FIAP 2026",
      textoAlternativo: "Logo Flui, conducteur, voiture électrique en recharge et écran de carte.",
      textosAlternativosModal: [
        "Logo Flui, conducteur, voiture électrique en recharge et écran de carte.",
        "Recherche et filtres, détails d’une borne et planificateur de trajets.",
        "Deux écrans FluIA avec une recommandation de recharge et son explication.",
      ],
      rotulosLinks: ["Ouvrir la démo", "Voir le code"],
    },
    "notare": {
      descricaoCurta: "Un MVP pour organiser le suivi scolaire.",
      descricaoCompleta: "Nous avons développé Notare dans le cadre de Startup One à la FIAP pour centraliser les dossiers, les priorités et les plans de suivi scolaire. J’ai contribué au MVP, notamment aux préférences de suggestion par profil. La démo Web utilise des profils et des données fictifs.",
      textoAlternativo: "Logo Notare, professionnelle en milieu scolaire et ordinateur avec tableau de suivi.",
      textosAlternativosModal: [
        "Logo Notare, professionnelle en milieu scolaire et ordinateur avec tableau de suivi.",
        "Deux ordinateurs avec une liste d’élèves et une fiche de suivi.",
        "Trois ordinateurs présentant des écrans de suivi et d’organisation scolaire.",
      ],
      rotulosLinks: ["Ouvrir la démo", "Voir le code"],
    },
    "jardimental": {
      descricaoCurta: "Une étude de cas UX/UI sur un journal d’habitudes avec jardin virtuel.",
      descricaoCompleta: "J’ai créé Jardimental pour explorer une manière accueillante de suivre son humeur et ses habitudes de bien-être. Dans le prototype, les bilans et leur historique font évoluer un jardin virtuel au fil de la routine.",
      textoAlternativo: "Écrans de Jardimental avec jardin virtuel et historique de l’humeur.",
      textosAlternativosModal: [
        "Écrans de Jardimental avec bilan d’humeur, jardin virtuel et historique.",
        "Écrans d’évolution, de bilan quotidien et de synthèse de l’humeur.",
        "Écrans du jardin virtuel, de la communauté et des contenus de relaxation.",
      ],
      rotulosLinks: ["Ouvrir la démo", "Voir l’étude de cas"],
    },
    "estelar": {
      descricaoCurta: "Une expérience mobile de bien-être pour les astronautes en mission prolongée.",
      descricaoCompleta: "Nous avons développé Estelar pour la Global Solution Space Connect de la FIAP en 2026. J’ai collaboré à la conception, à l’identité visuelle et au prototype Figma, et contribué au bilan émotionnel, au parcours en constellation et aux composants réutilisables.",
      textoAlternativo: "Astronaute tenant un cœur lumineux à côté d’une constellation.",
      textosAlternativosModal: [
        "Astronaute à côté de la constellation du parcours émotionnel et des indicateurs de bien-être.",
        "Écrans de soutien immédiat, de parcours émotionnel, d’événements et de suivi de mission.",
        "Écrans du radar de soutien, du suivi de mission et du lien avec la Terre.",
      ],
      rotulosLinks: ["Ouvrir la démo", "Voir le pitch", "Voir le code"],
    },
    "sportsx": {
      descricaoCurta: "Une plateforme Web pour découvrir des sports peu médiatisés.",
      descricaoCompleta: "Nous avons créé SportsX pour l’Enterprise Challenge de la FIAP avec Concentrix et Google. Le prototype relie les disciplines aux lieux de pratique et présente le projet de communauté. J’ai contribué au JavaScript et à la documentation, notamment au carrousel circulaire de témoignages et à l’amélioration de la navigation et de la recherche. Le projet a obtenu la deuxième place au FIAP NEXT 2025.",
      textoAlternativo: "Une personne pratique l’escalade à côté de cartes présentant d’autres sports.",
      textosAlternativosModal: [
        "Visuel SportsX avec escalade et cartes de disciplines.",
        "Écrans de SportsX avec disciplines sportives, page d’accueil et profil de pratiquant",
        "Écrans de SportsX avec détails d’une discipline, espace sponsors et formulaire de contact",
      ],
      rotulosLinks: ["Ouvrir la démo", "Voir le code"],
    },
    "emojis": {
      descricaoCurta: "Un éditeur original d’expressions illustrées, présenté en galerie.",
      descricaoCompleta: "J’ai dessiné un catalogue d’yeux et de bouches combinables et créé un éditeur avec aperçu immédiat, sélection par flèches et tirage aléatoire. La galerie montre comment chaque choix modifie la composition dans la version 1.3.0.",
      textoAlternativo: "Logo Emojis! sur un motif de visages illustrés.",
      textosAlternativosModal: [
        "Éditeur Emojis! avec visage souriant, flèches pour les yeux et la bouche, et bouton aléatoire.",
        "Base du visage, yeux, bouche et résultat de la superposition des trois couches.",
        "Trois expressions composées d’yeux et de bouches différents dans la version 1.3.0.",
      ],
      rotulosLinks: [],
    },
    "reuse": {
      descricaoCurta: "Une place de marché universitaire pour acheter, vendre, échanger et donner des objets.",
      descricaoCompleta: "Nous avons développé une expérience Web et mobile pour prolonger la durée d’usage des objets. J’ai contribué à l’intégration, à la validation de la livraison et à la documentation du plan marketing. La vidéo et la galerie présentent la découverte, les filtres et les annonces avec des données fictives.",
      textoAlternativo: "Logo ReUse, objets réutilisables et ordinateur présentant les annonces.",
      textosAlternativosModal: [
        "Logo ReUse, objets réutilisables et ordinateur présentant les annonces.",
        "Catalogue sur un ordinateur et détails d’une annonce sur un téléphone.",
        "Écran de conversations sur un ordinateur et détails d’une annonce sur une tablette.",
      ],
      rotulosLinks: ["Voir le pitch", "Voir le code"],
    },
    "iara-games": {
      descricaoCurta: "Un catalogue de démonstration pour découvrir des jeux et des studios brésiliens.",
      descricaoCompleta: "L’équipe a créé une vitrine avec catalogue, fiches de jeux et inscription simulée. J’ai contribué au front-end, notamment à la navigation au clavier, à la typographie et à l’inscription de démonstration. J’ai également collaboré à un prototype de forum distinct avec liste et recherche dans Node-RED Dashboard.",
      textoAlternativo: "Personnage d’Iara à côté de jaquettes de jeux brésiliens.",
      textosAlternativosModal: [
        "Illustration d’Iara à côté de jaquettes de jeux.",
        "Écrans d’Iara Games avec page d’accueil, forum et profil du personnage",
        "Écrans d’Iara Games avec détails des jeux, catalogue et page d’achat",
      ],
      rotulosLinks: ["Ouvrir la démo", "Voir le code"],
    },
  },
  de: {
    "flui": {
      descricaoCurta: "Eine Ladekarte und ein Routenplaner für Elektroautos.",
      descricaoCompleta: "Im Team entwickelten wir Flui, um Ladestationen zu erkunden, Anschlüsse und Ladeleistung zu vergleichen und Stopps zu planen. Ich arbeitete am Routenplaner, an der Logik von FluIA und an der Webintegration mit. Die Demo verwendet simulierte Stationen und Verfügbarkeiten.",
      reconhecimento: "Zweiter Platz bei der EV Mobility Challenge auf der NEXT FIAP 2026",
      textoAlternativo: "Flui-Logo, Fahrer, ladendes Elektroauto und Kartenansicht.",
      textosAlternativosModal: [
        "Flui-Logo, Fahrer, ladendes Elektroauto und Kartenansicht.",
        "Suche und Filter, Details einer Ladestation und Routenplaner.",
        "Zwei FluIA-Bildschirme mit einer Ladeempfehlung und ihrer Erklärung.",
      ],
      rotulosLinks: ["Demo öffnen", "Quellcode ansehen"],
    },
    "notare": {
      descricaoCurta: "Ein MVP zur Organisation der schulischen Betreuung.",
      descricaoCompleta: "Wir entwickelten Notare im Rahmen von Startup One an der FIAP, um Einträge, Prioritäten und Betreuungspläne zu bündeln. Ich wirkte am MVP mit, unter anderem an Vorschlagseinstellungen pro Profil. Die Browser-Demo verwendet fiktive Profile und Daten.",
      textoAlternativo: "Notare-Logo, Schulmitarbeiterin und Laptop mit einer Betreuungsübersicht.",
      textosAlternativosModal: [
        "Notare-Logo, Schulmitarbeiterin und Laptop mit einer Betreuungsübersicht.",
        "Zwei Laptops mit einer Schülerliste und einem Betreuungsprofil.",
        "Drei Laptops mit Ansichten zur schulischen Betreuung und Organisation.",
      ],
      rotulosLinks: ["Demo öffnen", "Quellcode ansehen"],
    },
    "jardimental": {
      descricaoCurta: "Eine UX/UI-Fallstudie für ein Gewohnheitstagebuch mit virtuellem Garten.",
      descricaoCompleta: "Mit Jardimental gestaltete ich einen Ansatz, um Stimmung und Wohlbefindensgewohnheiten zu erfassen. Der Prototyp verbindet Check-ins und Verlauf mit einem virtuellen Garten, der mit der täglichen Routine wächst.",
      textoAlternativo: "Jardimental-Bildschirme mit virtuellem Garten und Stimmungsverlauf.",
      textosAlternativosModal: [
        "Jardimental-Bildschirme mit Stimmungsabfrage, virtuellem Garten und Verlauf.",
        "Bildschirme für Stimmungsentwicklung, täglichen Check-in und Zusammenfassung.",
        "Bildschirme für den virtuellen Garten, die Community und Entspannungsinhalte.",
      ],
      rotulosLinks: ["Demo öffnen", "Fallstudie ansehen"],
    },
    "estelar": {
      descricaoCurta: "Eine mobile Anwendung für das Wohlbefinden von Astronautinnen und Astronauten auf Langzeitmissionen.",
      descricaoCompleta: "Wir entwickelten Estelar für die Global Solution Space Connect der FIAP im Jahr 2026. Ich arbeitete am Konzept, am visuellen Erscheinungsbild und am Figma-Prototyp mit und trug zum emotionalen Check-in, zur Reise in Form eines Sternbilds und zu wiederverwendbaren UI-Komponenten bei.",
      textoAlternativo: "Astronaut mit leuchtendem Herzen neben einem Sternbild.",
      textosAlternativosModal: [
        "Astronaut neben dem Sternbild der emotionalen Reise und Wohlbefindensindikatoren.",
        "Bildschirme für Soforthilfe, emotionale Reise, Ereignisse und Missionsstatus.",
        "Bildschirme für Unterstützungsradar, Missionsstatus und Verbindung zur Erde.",
      ],
      rotulosLinks: ["Demo öffnen", "Pitch ansehen", "Quellcode ansehen"],
    },
    "sportsx": {
      descricaoCurta: "Eine Webplattform zur Entdeckung weniger bekannter Sportarten.",
      descricaoCompleta: "Wir entwickelten SportsX für die Enterprise Challenge der FIAP mit Concentrix und Google. Der Prototyp verbindet Sportarten mit passenden Orten und zeigt das Community-Konzept. Ich arbeitete an JavaScript und Dokumentation mit, darunter am Karussell für Erfahrungsberichte sowie an Navigation und Suche. Das Projekt belegte beim FIAP NEXT 2025 den zweiten Platz.",
      textoAlternativo: "Eine kletternde Person neben Karten für verschiedene Sportarten.",
      textosAlternativosModal: [
        "SportsX-Visual mit Klettern und Karten verschiedener Sportarten.",
        "SportsX-Bildschirme mit Sportarten, Startseite und Profil eines Sportlers",
        "SportsX-Bildschirme mit Sportdetails, Sponsorenbereich und Kontaktformular",
      ],
      rotulosLinks: ["Demo öffnen", "Quellcode ansehen"],
    },
    "emojis": {
      descricaoCurta: "Ein eigener Editor für illustrierte Gesichtsausdrücke, als Galerie vorgestellt.",
      descricaoCompleta: "Ich zeichnete kombinierbare Augen und Münder und entwickelte einen Editor mit sofortiger Vorschau, Pfeiltasten und Zufallsauswahl. Die Galerie zeigt, wie jede Auswahl die Komposition in Version 1.3.0 verändert.",
      textoAlternativo: "Emojis!-Logo auf einem Muster aus illustrierten Gesichtern.",
      textosAlternativosModal: [
        "Emojis!-Editor mit lächelndem Gesicht, Pfeilen für Augen und Mund und Zufallstaste.",
        "Gesichtsgrundlage, Augen, Mund und das Ergebnis aus allen drei Ebenen.",
        "Drei Gesichtsausdrücke aus verschiedenen Augen- und Mundformen der Version 1.3.0.",
      ],
      rotulosLinks: [],
    },
    "reuse": {
      descricaoCurta: "Ein akademischer Marktplatz zum Kaufen, Verkaufen, Tauschen und Verschenken.",
      descricaoCompleta: "Im Team entwickelten wir eine Web- und Mobilanwendung, um Gegenstände länger im Umlauf zu halten. Ich arbeitete an der Integration, der Validierung und der Dokumentation des Marketingplans mit. Video und Galerie zeigen Katalog, Filter und Anzeigendetails anhand fiktiver Daten.",
      textoAlternativo: "ReUse-Logo, wiederverwendbare Gegenstände und Laptop mit einer Anzeigenübersicht.",
      textosAlternativosModal: [
        "ReUse-Logo, wiederverwendbare Gegenstände und Laptop mit einer Anzeigenübersicht.",
        "Artikelübersicht auf einem Laptop und Anzeigendetails auf einem Smartphone.",
        "Gesprächsansicht auf einem Laptop und Anzeigendetails auf einem Tablet.",
      ],
      rotulosLinks: ["Pitch ansehen", "Quellcode ansehen"],
    },
    "iara-games": {
      descricaoCurta: "Ein Demokatalog zur Entdeckung brasilianischer Spiele und Studios.",
      descricaoCompleta: "Unser Team entwickelte eine Übersicht mit Katalog, Spieldetails und simulierter Registrierung. Ich arbeitete am Frontend mit und konzentrierte mich auf Tastaturnavigation, Typografie und die Demo-Registrierung. Außerdem wirkte ich an einem separaten Forumsprototyp mit Themenliste und Suche in Node-RED Dashboard mit.",
      textoAlternativo: "Iara-Figur neben Covern brasilianischer Spiele.",
      textosAlternativosModal: [
        "Illustration von Iara neben Spielcovern.",
        "Iara-Games-Bildschirme mit Startseite, Forum und Profil der Figur",
        "Iara-Games-Bildschirme mit Spieldetails, Katalog und Kaufseite",
      ],
      rotulosLinks: ["Demo öffnen", "Quellcode ansehen"],
    },
  },
};

export function traduzirProjeto(projeto: Projeto, idioma: Idioma): Projeto {
  if (idioma === 'pt') {
    return projeto;
  }

  const traducao = traducoesProjetos[idioma][projeto.id];

  if (!traducao) {
    return projeto;
  }

  return {
    ...projeto,
    descricaoCurta: traducao.descricaoCurta,
    descricaoCompleta: traducao.descricaoCompleta,
    reconhecimento: projeto.reconhecimento && {
      ...projeto.reconhecimento,
      rotulo: traducao.reconhecimento ?? projeto.reconhecimento.rotulo,
    },
    textoAlternativo: traducao.textoAlternativo,
    imagensModal: projeto.imagensModal?.map((imagem, indice) => ({
      ...imagem,
      textoAlternativo:
        traducao.textosAlternativosModal[indice] ?? imagem.textoAlternativo,
    })),
    links: projeto.links.map((link, indice) => ({
      ...link,
      rotulo: traducao.rotulosLinks[indice] ?? link.rotulo,
    })),
  };
}
