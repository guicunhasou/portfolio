import type { Idioma } from '../idiomas/tipos';

type Narrativa = Record<Idioma, readonly string[]>;

export const narrativasProjetos: Readonly<Record<string, Narrativa | undefined>> = {
  jardimental: {
    pt: [
      'Um registro de humor diz algo sobre um dia. O desafio era fazer com que registros de dias diferentes, lidos em conjunto, ajudassem a perceber mudanças na rotina. Criei o Jardimental como estudo autoral de UX/UI para explorar uma maneira acolhedora de acompanhar o humor e os hábitos de bem-estar.',
      'No protótipo, o check-in de humor se conecta a duas formas de acompanhar a evolução. O histórico ajuda a comparar os registros ao longo do tempo. O jardim virtual dá uma forma visível a essa evolução por meio do cultivo.',
      'Desenhei a experiência, a identidade visual e o protótipo navegável. Documentei as escolhas no estudo de caso, que reúne o processo de design e as interfaces.',
      'Na demonstração, é possível percorrer a jornada de check-in e explorar o jardim.',
    ],
    en: [
      'A mood entry tells us something about one day. The challenge was to make entries from different days meaningful together, so changes in daily life were easier to notice. I created Jardimental as an independent UX/UI case study to explore a welcoming way to track mood and well-being habits.',
      'The prototype connects mood check-ins to two ways of seeing change. The history makes it easier to compare entries over time. The virtual garden gives that progress a visible form through cultivation.',
      'I designed the experience, visual identity and interactive prototype. I documented my decisions in the case study, which brings together the design process and the interfaces.',
      'In the demo, visitors can go through the check-in journey and explore the garden.',
    ],
    es: [
      'Un registro del estado de ánimo dice algo sobre un día. El reto era que, al reunir registros de distintos días, resultara más fácil percibir cambios en la rutina. Creé Jardimental como estudio de caso propio de UX/UI para explorar una forma acogedora de seguir el estado de ánimo y los hábitos de bienestar.',
      'El prototipo conecta el registro del estado de ánimo con dos formas de ver la evolución. El historial facilita la comparación a lo largo del tiempo. El jardín virtual da una forma visible a esa evolución a través del cultivo.',
      'Diseñé la experiencia, la identidad visual y el prototipo navegable. Documenté mis decisiones en el estudio de caso, que reúne el proceso de diseño y las interfaces.',
      'La demostración permite recorrer el proceso de registro y explorar el jardín.',
    ],
    fr: [
      'Un bilan d’humeur dit quelque chose d’une journée. Le défi était de rapprocher les entrées de plusieurs jours pour rendre les changements perceptibles au quotidien. J’ai créé Jardimental comme étude de cas personnelle en UX/UI pour explorer une manière accueillante de suivre l’humeur et les habitudes de bien-être.',
      'Le prototype relie le bilan d’humeur à deux façons de suivre les changements. L’historique facilite la comparaison des entrées au fil du temps. Le jardin virtuel rend cette évolution visible à travers la culture de plantes.',
      'J’ai conçu l’expérience, l’identité visuelle et le prototype interactif. J’ai documenté mes choix dans l’étude de cas qui présente le processus de conception et les interfaces.',
      'La démonstration permet de parcourir le bilan d’humeur et d’explorer le jardin.',
    ],
    de: [
      'Ein Stimmungseintrag sagt etwas über einen einzelnen Tag aus. Die Aufgabe bestand darin, Einträge verschiedener Tage so zusammenzuführen, dass Veränderungen im Alltag sichtbar werden. Jardimental ist meine eigene UX/UI-Fallstudie zu einer einladenden Art, Stimmung und Gewohnheiten für das Wohlbefinden festzuhalten.',
      'Der Prototyp verbindet den Stimmungs-Check-in mit zwei Ansichten der Entwicklung. Im Verlauf lassen sich Einträge über mehrere Tage vergleichen. Der virtuelle Garten stellt die Veränderungen durch das Wachsen von Pflanzen dar.',
      'Ich entwarf das Erlebnis, das visuelle Erscheinungsbild und den interaktiven Prototyp. Meine Entscheidungen hielt ich in der Fallstudie fest, die den Gestaltungsprozess und die Oberflächen zeigt.',
      'In der Demo lassen sich der Check-in durchspielen und der Garten erkunden.',
    ],
  },
  sportsx: {
    pt: [
      'Descobrir uma modalidade esportiva é só o começo. Entender como ela funciona, encontrar onde praticá-la e conhecer quem já faz parte da comunidade costumam exigir buscas separadas.',
      'Criamos o SportsX no Enterprise Challenge da FIAP com Concentrix e Google para dar visibilidade a modalidades pouco divulgadas. No site, as fichas apresentam os esportes, e a busca e o mapa ajudam a encontrar locais de prática.',
      'A área de comunidade amplia esse percurso ao apresentar pessoas e iniciativas ligadas aos esportes. Trabalhei no JavaScript e na documentação, implementei o carrossel circular de depoimentos e contribuí com melhorias de navegação e busca.',
      'A equipe entregou uma demonstração web navegável e conquistou o segundo lugar no FIAP NEXT 2025.',
    ],
    en: [
      'Discovering a sport is only the beginning. Finding out how it works, where to practise and who is already part of the community often takes several separate searches.',
      'We designed SportsX for FIAP’s Enterprise Challenge with Concentrix and Google to bring attention to lesser-known sports. Sport profiles introduce each discipline, while search and a map help visitors find places to practise.',
      'The community section takes this a step further by highlighting people and initiatives connected with the sports. I worked on JavaScript and the project documentation, implemented the looping testimonials carousel and helped improve navigation and search.',
      'The team delivered a navigable web demo and took second place at FIAP NEXT 2025.',
    ],
    es: [
      'Descubrir un deporte es solo el comienzo. Averiguar cómo funciona, dónde practicarlo y quién forma parte de la comunidad suele requerir varias búsquedas por separado.',
      'Para dar visibilidad a deportes poco divulgados creamos SportsX en el Enterprise Challenge de la FIAP con Concentrix y Google. En el sitio, las fichas presentan las disciplinas, mientras que la búsqueda y el mapa ayudan a encontrar lugares donde practicarlas.',
      'La sección de comunidad amplía ese recorrido al presentar a personas e iniciativas ligadas a esos deportes. Trabajé con JavaScript y en la documentación del proyecto, implementé el carrusel circular de testimonios y contribuí a mejorar la navegación y la búsqueda.',
      'El equipo entregó una demo web navegable y obtuvo el segundo puesto en FIAP NEXT 2025.',
    ],
    fr: [
      'Découvrir un sport est une première étape. Comprendre comment il se pratique, trouver où l’essayer et rencontrer sa communauté demandent souvent des recherches distinctes.',
      'Nous avons créé SportsX pour l’Enterprise Challenge de la FIAP avec Concentrix et Google afin de faire connaître des disciplines peu médiatisées. Les fiches présentent les disciplines, tandis que la recherche et la carte permettent de trouver des lieux de pratique.',
      'La rubrique communauté prolonge ce parcours en présentant des personnes et des initiatives liées à ces sports. J’ai travaillé sur JavaScript et la documentation du projet, réalisé le carrousel de témoignages en boucle et contribué à améliorer la navigation et la recherche.',
      'L’équipe a livré une démo web navigable et a obtenu la deuxième place au FIAP NEXT 2025.',
    ],
    de: [
      'Eine Sportart zu entdecken ist der erste Schritt. Wer wissen möchte, wie sie funktioniert, wo man sie ausüben kann und wer zur Community gehört, muss oft getrennt danach suchen.',
      'Für die Enterprise Challenge der FIAP mit Concentrix und Google entwickelten wir SportsX, um weniger bekannte Sportarten sichtbarer zu machen. Die Sportprofile stellen die Disziplinen vor, und Suche und Karte helfen, Orte zum Ausprobieren zu finden.',
      'Der Community-Bereich ergänzt diesen Weg, indem er Menschen und Initiativen rund um diese Sportarten vorstellt. Ich arbeitete mit JavaScript und an der Projektdokumentation, setzte das Endloskarussell für Erfahrungsberichte um und half bei Verbesserungen der Navigation und Suche.',
      'Das Team lieferte eine navigierbare Web-Demo und belegte beim FIAP NEXT 2025 den zweiten Platz.',
    ],
  },
  flui: {
    pt: [
      'Uma estação de recarga pode estar perto e ainda assim ter um conector incompatível ou oferecer uma potência inadequada. Em viagens mais longas, a autonomia entre as paradas também pesa na decisão. Criamos o Flui para ajudar motoristas de veículos elétricos a escolher onde recarregar e encaixar essas paradas no trajeto.',
      'O mapa reúne busca, filtros e detalhes das estações. Para planejar uma viagem, o motorista pode relacionar o trajeto e a bateria aos pontos de recarga. A FluIA complementa esse planejamento com recomendações acompanhadas de uma explicação.',
      'Trabalhei no planejador de viagem, na lógica da FluIA e na integração da versão Web.',
      'Na demonstração, é possível explorar estações e simular paradas. Os dados das estações e da disponibilidade são simulados.',
    ],
    en: [
      'A charging station can be nearby and still have the wrong connector or an unsuitable power rating. On longer trips, the range between stops also matters. We built Flui to help electric-vehicle drivers decide where to charge and fit those stops into a route.',
      'The map brings together search, filters and station details. The trip planner relates the route and battery level to charging stops, and FluIA explains the reasoning behind its recommendations.',
      'I worked on the trip planner, the recommendation logic for FluIA and the web integration.',
      'In the demo, visitors can explore charging stations and simulate stops using simulated station and availability data.',
    ],
    es: [
      'Una estación de recarga puede estar cerca y aun así tener un conector incompatible o una potencia inadecuada. En viajes largos también importa la autonomía entre paradas. Creamos Flui para ayudar a quienes conducen vehículos eléctricos a elegir dónde recargar e incorporar esas paradas a su ruta.',
      'El mapa reúne la búsqueda, los filtros y los detalles de las estaciones. El planificador relaciona el trayecto y la batería con los puntos de recarga, y FluIA explica sus recomendaciones.',
      'Trabajé en el planificador de viajes, la lógica de FluIA y la integración de la versión web.',
      'La demo permite explorar estaciones y simular paradas. Tanto los datos de las estaciones como los de disponibilidad son simulados.',
    ],
    fr: [
      'Une borne peut être proche et pourtant avoir un connecteur incompatible ou une puissance inadaptée. Sur un long trajet, il faut aussi tenir compte de l’autonomie entre deux arrêts. Nous avons créé Flui pour aider les conducteurs de véhicules électriques à choisir où recharger et à prévoir ces arrêts.',
      'La carte réunit la recherche, les filtres et les détails des bornes. Le planificateur relie le trajet et la batterie aux arrêts de recharge. FluIA complète ce parcours en expliquant ses recommandations.',
      'J’ai travaillé sur le planificateur, la logique de FluIA et l’intégration de la version web.',
      'La démo permet d’explorer les bornes et de simuler des arrêts. Les données des stations et de disponibilité sont simulées.',
    ],
    de: [
      'Eine Ladestation kann in der Nähe liegen und trotzdem den falschen Anschluss oder eine ungeeignete Ladeleistung haben. Auf längeren Strecken kommt es auch auf die Reichweite zwischen den Stopps an. Mit Flui wollten wir Menschen mit Elektroauto helfen, geeignete Ladepunkte zu finden und Stopps einzuplanen.',
      'Die Karte bündelt Suche, Filter und Stationsdetails. Der Reiseplaner verknüpft Strecke und Akkustand mit den Ladepunkten. FluIA ergänzt die Planung und erläutert seine Empfehlungen.',
      'Ich arbeitete am Reiseplaner, an der Logik von FluIA und an der Webintegration.',
      'In der Demo lassen sich Stationen erkunden und Ladestopps durchspielen. Die Stations- und Verfügbarkeitsdaten sind simuliert.',
    ],
  },
  notare: {
    pt: [
      'Registros, contatos e encaminhamentos dispersos dificultam a decisão de quem acompanhar primeiro. Desenvolvemos o Notare na Startup One da FIAP para reunir esse histórico e organizar o acompanhamento da permanência escolar, do primeiro registro às ações seguintes.',
      'No MVP, o painel de prioridades, as fichas e os registros de acompanhamento ficam no mesmo lugar. Cada pessoa pode ajustar as preferências de sugestões do seu perfil para apoiar a própria rotina. Esse ajuste de preferências foi um dos pontos em que contribuí para o desenvolvimento.',
      'A demonstração no navegador permite alternar perfis e percorrer os fluxos de acompanhamento com dados fictícios.',
    ],
    en: [
      'Before deciding who needs attention first, school staff need to know what has already happened. When student information, contacts and referrals are scattered, they have to piece that history together. We developed Notare for FIAP’s Startup One to organize student retention support from the first record through follow-up.',
      'The MVP connects a dashboard of priorities with records and student follow-up profiles. Staff can adjust suggestion preferences to suit their own workflow. Those individual preferences were a particular focus of my contribution to the MVP.',
      'The browser demo lets visitors switch profiles and explore follow-up flows using fictional data.',
    ],
    es: [
      'Antes de decidir a quién atender primero, el equipo escolar necesita saber qué ha ocurrido con cada estudiante. Si la información, los contactos y las derivaciones están dispersos, debe reconstruir el historial. En la Startup One de FIAP desarrollamos Notare para organizar el seguimiento de la permanencia escolar desde el primer registro.',
      'El MVP reúne un panel de prioridades, registros y fichas de seguimiento. Cada perfil puede adaptar las sugerencias a su rutina. Esas preferencias por perfil fueron una parte destacada de mi contribución al desarrollo.',
      'La demo en el navegador permite cambiar de perfil y recorrer los flujos de seguimiento con datos ficticios.',
    ],
    fr: [
      'Pour déterminer qui accompagner en priorité, l’équipe scolaire doit connaître le parcours de chaque élève. Lorsque les informations, les contacts et les orientations sont dispersés, elle doit d’abord reconstituer cet historique. Nous avons développé Notare dans le cadre de Startup One de la FIAP pour organiser le suivi, du premier signalement aux actions suivantes.',
      'Le MVP relie un tableau de priorités aux signalements et aux fiches de suivi. Chaque profil peut adapter les suggestions à son travail. Les préférences par profil ont été un des points centraux de ma contribution.',
      'La démo dans le navigateur permet de changer de profil et de parcourir les scénarios de suivi à partir de données fictives.',
    ],
    de: [
      'Ein Schulteam muss wissen, was bereits geschehen ist, bevor es Prioritäten für die Betreuung setzt. Sind Informationen zu Lernenden, Kontakten und Maßnahmen verstreut, muss es den Verlauf erst rekonstruieren. Wir entwickelten Notare für Startup One an der FIAP, um diese Begleitung vom ersten Eintrag bis zu den Folgemaßnahmen zu organisieren.',
      'Das MVP verbindet eine Übersicht der Prioritäten mit Einträgen und Betreuungsprofilen. Vorschlagseinstellungen lassen sich je Profil an den eigenen Arbeitsablauf anpassen. Diese Einstellungen waren ein Schwerpunkt meines Beitrags zum MVP.',
      'In der Browser-Demo lassen sich Profile wechseln und Betreuungsabläufe mit fiktiven Daten erkunden.',
    ],
  },
  estelar: {
    pt: [
      'Em missões prolongadas, o isolamento e a distância da Terra tornam especialmente importante registrar o estado emocional e encontrar apoio. Desenvolvemos o Estelar na Global Solution Space Connect 2026 da FIAP para explorar como uma experiência mobile poderia apoiar astronautas nesse contexto.',
      'Cada check-in emocional alimenta uma jornada em forma de constelação. A experiência também reúne recursos de cuidado imediato, áreas de suporte e formas de manter a conexão com a Terra.',
      'Colaborei na concepção, na identidade e no protótipo em Figma. Minha participação incluiu o check-in, a constelação da jornada e os componentes reutilizáveis.',
      'A demonstração permite passar pela entrada do aplicativo e explorar suas áreas. O pitch apresenta a proposta desenvolvida pela equipe.',
    ],
    en: [
      'On a long mission, isolation and distance from Earth make it especially important to track how you feel and find support. We developed Estelar for FIAP’s Global Solution Space Connect 2026 to explore how a mobile experience could support astronauts in this setting.',
      'Emotional check-ins feed a journey shaped like a constellation. The experience also brings together immediate care resources, support and ways to stay connected to Earth.',
      'I helped develop the concept, identity and Figma prototype. My contribution included the check-in, the constellation journey and reusable interface components.',
      'Visitors can try the onboarding and explore the app’s areas in the demo. The pitch presents the team’s proposal.',
    ],
    es: [
      'Durante una misión prolongada, el aislamiento y la distancia de la Tierra vuelven especialmente importante registrar el estado emocional y encontrar apoyo. En la Global Solution Space Connect 2026 de FIAP, desarrollamos Estelar para explorar cómo una experiencia móvil podría ayudar a astronautas en ese contexto.',
      'Los registros emocionales alimentan un recorrido en forma de constelación. La experiencia también reúne recursos de atención inmediata, espacios de apoyo y formas de conexión con la Tierra.',
      'Colaboré en el concepto, la identidad y el prototipo en Figma. Mis aportes incluyeron el registro emocional, la constelación y los componentes reutilizables.',
      'La demo permite recorrer la introducción y explorar las áreas de la aplicación. El pitch presenta la propuesta del equipo.',
    ],
    fr: [
      'Lors d’une mission longue, l’isolement et la distance avec la Terre rendent particulièrement importants le suivi de l’état émotionnel et l’accès à des ressources de soutien. Dans le cadre de la Global Solution Space Connect 2026 de la FIAP, nous avons développé Estelar pour explorer le rôle d’une expérience mobile auprès des astronautes.',
      'Chaque bilan émotionnel alimente un parcours en forme de constellation. L’expérience rassemble aussi des ressources d’aide immédiate, des espaces de soutien et des moyens de garder un lien avec la Terre.',
      'J’ai participé au concept, à l’identité et au prototype Figma. Mon travail a porté notamment sur le bilan émotionnel, la constellation et les composants réutilisables.',
      'La démo permet de suivre l’introduction et d’explorer les rubriques de l’application. Le pitch présente la proposition de l’équipe.',
    ],
    de: [
      'Bei langen Raumfahrtmissionen machen Isolation und Entfernung zur Erde es besonders wichtig, das emotionale Befinden festzuhalten und Unterstützung zu finden. Für die Global Solution Space Connect 2026 der FIAP entwickelten wir Estelar, um die Möglichkeiten mobiler Unterstützung für Astronautinnen und Astronauten zu erkunden.',
      'Emotionale Check-ins fließen in eine Reise in Form eines Sternbilds ein. Hinzu kommen Angebote zur Soforthilfe und Unterstützung sowie Möglichkeiten, mit der Erde in Verbindung zu bleiben.',
      'Ich wirkte an Konzept, Identität und Figma-Prototyp mit. Dazu gehörten der Check-in, das Sternbild und wiederverwendbare Oberflächenkomponenten.',
      'In der Demo lassen sich die Einführung und die Bereiche der Anwendung erkunden. Der Pitch stellt den Vorschlag des Teams vor.',
    ],
  },
  reuse: {
    pt: [
      'Quem quer passar um objeto adiante e quem procura algo usado precisam se encontrar num espaço que permita comparar anúncios. Criamos o ReUse, um projeto acadêmico para Web e mobile, para prolongar a vida útil de objetos por meio da compra, venda, troca e doação entre pessoas.',
      'A vitrine organiza os itens por categorias e oferece filtros para refinar a busca. As páginas de detalhes e os perfis apresentam o objeto e quem o anuncia.',
      'Contribuí para a integração e a validação da entrega e para a documentação do plano de marketing.',
      'Na demonstração pública, é possível explorar a vitrine, os anúncios e os perfis fictícios. O pitch apresenta o projeto e o escopo da experiência.',
    ],
    en: [
      'People passing on an object and people looking for something second-hand need a shared place with enough information to compare listings. We built ReUse as an academic web and mobile project to keep objects in use through peer-to-peer buying, selling, swapping and donating.',
      'The storefront organizes items by category and offers filters to narrow the search. Detail pages and profiles show what is offered and who listed it.',
      'I helped integrate and validate the delivery and document the project’s marketing plan.',
      'In the public demo, visitors can explore the storefront, listings and fictional profiles. The pitch presents the project and its scope.',
    ],
    es: [
      'Quien quiere dar una nueva salida a un objeto y quien busca algo de segunda mano necesitan un lugar en común donde comparar anuncios. Creamos ReUse como proyecto académico web y móvil para prolongar la vida útil de los objetos mediante la compra, la venta, el intercambio y la donación entre personas.',
      'La vitrina organiza los artículos por categorías y ofrece filtros para acotar la búsqueda. Las páginas de detalles y los perfiles muestran qué se ofrece y quién lo anuncia.',
      'Contribuí a integrar y validar la entrega y a documentar el plan de marketing del proyecto.',
      'En la demo pública se pueden explorar la vitrina, los anuncios y los perfiles ficticios. El pitch presenta el proyecto y su alcance.',
    ],
    fr: [
      'Les personnes qui souhaitent transmettre un objet et celles qui en cherchent un d’occasion ont besoin d’un espace commun où comparer les annonces. Nous avons créé ReUse comme projet académique web et mobile pour prolonger la vie des objets grâce à l’achat, à la vente, à l’échange et au don entre particuliers.',
      'La vitrine classe les objets par catégories et propose des filtres pour affiner la recherche. Les fiches et les profils indiquent ce qui est proposé et par qui.',
      'J’ai participé à l’intégration et à la validation du livrable, ainsi qu’à la documentation du plan marketing.',
      'La démo publique permet de parcourir la vitrine, les annonces et les profils fictifs. Le pitch présente le projet et son périmètre.',
    ],
    de: [
      'Wer einen Gegenstand weitergeben oder gebraucht finden möchte, braucht einen gemeinsamen Ort, an dem sich Anzeigen vergleichen lassen. ReUse entstand als akademisches Web- und Mobilprojekt. Kauf, Verkauf, Tausch und Schenkung unter Privatpersonen sollen Dinge länger im Umlauf halten.',
      'Die Übersicht gliedert Artikel nach Kategorien und bietet Filter für die Suche. Detailseiten und Profile zeigen, was angeboten wird und von wem.',
      'Ich wirkte an der Integration und Validierung der Abgabe sowie an der Dokumentation des Marketingplans mit.',
      'In der öffentlichen Demo lassen sich die Übersicht, Anzeigen und fiktive Profile erkunden. Der Pitch stellt das Projekt und seinen Umfang vor.',
    ],
  },
  'iara-games': {
    pt: [
      'Uma coleção de capas chama a atenção. Para ajudar o público a descobrir jogos e estúdios brasileiros, a vitrine demonstrativa da Iara Games precisava também permitir que cada jogo fosse identificado, que sua proposta ficasse clara e que sua ficha fosse fácil de encontrar.',
      'A hierarquia tipográfica e a navegação orientam a passagem do catálogo para as fichas. A experiência inclui ainda um cadastro simulado.',
      'Trabalhei no front-end com foco na navegação por teclado, na tipografia e no cadastro demonstrativo. Em um protótipo separado de fórum, também colaborei com a busca e a listagem em Node-RED Dashboard.',
      'Na versão pública, é possível navegar da vitrine às fichas dos jogos e percorrer o cadastro demonstrativo.',
    ],
    en: [
      'A collection of covers attracts attention. To help people discover Brazilian games and studios, the Iara Games demo showcase also needed to make each title easy to identify, explain what it offers and lead readers to its detail page.',
      'Navigation and typography guide visitors from the catalogue to the game profiles. The experience also includes a simulated sign-up.',
      'My front-end work focused on keyboard navigation, typography and the demo sign-up. I also contributed to search and listings in a separate forum prototype built with Node-RED Dashboard.',
      'The public version lets visitors browse from the showcase to the game profiles and try the simulated registration.',
    ],
    es: [
      'Una colección de portadas llama la atención. Para ayudar al público a descubrir juegos y estudios brasileños, el escaparate demostrativo de Iara Games también debía facilitar la identificación de cada título, la comprensión de su propuesta y el acceso a su ficha.',
      'La navegación y la jerarquía tipográfica guían el paso del catálogo a las fichas. La experiencia incluye además un registro simulado.',
      'Trabajé en el frontend, con especial atención a la navegación por teclado, la tipografía y el registro de demostración. También colaboré en la búsqueda y el listado de un prototipo de foro separado en Node-RED Dashboard.',
      'En la versión pública se puede pasar del escaparate a las fichas y recorrer el registro simulado.',
    ],
    fr: [
      'Une collection de jaquettes attire l’œil. Pour aider le public à découvrir des jeux et des studios brésiliens, la vitrine de démonstration d’Iara Games devait aussi faciliter l’identification de chaque titre, la compréhension de son concept et l’accès à sa fiche.',
      'La navigation et la hiérarchie typographique guident le passage du catalogue aux fiches. L’expérience comprend également une inscription simulée.',
      'J’ai travaillé sur le front-end, notamment sur la navigation au clavier, la typographie et l’inscription de démonstration. J’ai aussi contribué à la liste et à la recherche d’un prototype de forum indépendant dans Node-RED Dashboard.',
      'La version publique permet de passer de la vitrine aux fiches et d’essayer l’inscription simulée.',
    ],
    de: [
      'Eine Sammlung von Spielcovern weckt Aufmerksamkeit. Als Demo-Schaufenster für brasilianische Spiele und Studios sollte Iara Games zudem dabei helfen, jeden Titel zu erkennen, sein Konzept zu verstehen und das passende Spielprofil zu finden.',
      'Navigation und typografische Hierarchie führen vom Katalog zu den Spielprofilen. Zum Angebot gehört auch eine simulierte Registrierung.',
      'Ich arbeitete am Frontend, insbesondere an Tastaturnavigation, Typografie und Demo-Registrierung. Außerdem wirkte ich bei einem separaten Forumsprototyp an Suche und Auflistung in Node-RED Dashboard mit.',
      'In der öffentlichen Version lassen sich die Spielprofile aus dem Schaufenster aufrufen und die simulierte Registrierung durchspielen.',
    ],
  },
};
