window.siteContent = {
  seasonalBanner: {
  "start": "2026-12-23",
  "end": "2027-01-06",
  "image": "assets/lafmat-boas-festas-2026-2027.png",
  "alt": {
    "pt": "LAFMAT deseja Boas Festas e um feliz 2027: ciência que conecta. Cartaz com mensagens em português, espanhol e inglês, árvore de Natal inspirada em estruturas moleculares e mapa da América Latina.",
    "es": "LAFMAT desea Felices Fiestas y un feliz 2027: ciencia que conecta. Cartel con mensajes en portugués, español e inglés, árbol de Navidad inspirado en estructuras moleculares y mapa de América Latina.",
    "en": "LAFMAT wishes you Season’s Greetings and a happy 2027: science that connects. Poster with greetings in Portuguese, Spanish and English, a Christmas tree inspired by molecular structures and a map of Latin America."
  }
},
  // Add the supplied flyer here with its corresponding date and a description.
  weeklyBanner: {
    date: '2026-12-19',
    image: 'assets/mercedes-muwanguzi-2026-12-19.jpg',
    alt: {
      en: 'Flyer for Mercedes B. Muwanguzi’s seminar, Decoding spatial-functional Dynamics in Complex systems, University of Cambridge, December 19, 2026.',
      pt: 'Cartaz do seminário de Mercedes B. Muwanguzi, Decoding spatial-functional Dynamics in Complex systems, University of Cambridge, em 19 de dezembro de 2026.',
      es: 'Cartel del seminario de Mercedes B. Muwanguzi, Decoding spatial-functional Dynamics in Complex systems, University of Cambridge, el 19 de diciembre de 2026.'
    }
  },
  contact: {name: 'Luis De Los Santos Valladares, PhD', email: 'ld301@cam.ac.uk', phone: '+44 (0) 7512825533', tel: '+447512825533'},
  youtube: 'https://www.youtube.com/@Lafmatnetwork',
  facebook: 'https://www.facebook.com/61583070328062',
  conferences: [
    {year: 2023, url: 'conferences/2023/event-home/index.html'},
  ],
  // country code | name | affiliation | index of preserved biography (optional)
  members: `GB|Luis De Los Santos Valladares|University of Cambridge|0
BR|J. Albino Aguiar|Universidade Federal de Pernambuco|1
PE|Ángel G. Bustamante Domínguez|Universidad Nacional Mayor de San Marcos|4
BR|Isaias Gonzaga de Oliveira|Universidade Federal Rural do Rio de Janeiro|2
CO|David Landinez Tellez|Universidad Nacional de Colombia
CO|Jairo Roa Rojas|Universidad Nacional de Colombia|3
MX|Arturo I. Martínez Enríquez|CINVESTAV
VE|José Fermín|Universidad del Zulia
VE|Blanca Rojas de Gascue|Universidad del Oriente
CL|Felipe Mondaca Espinoza|Universidad San Sebastián, Puerto Montt|5
CL|Sergio Conejeros Espindola|Universidad Católica del Norte, Antofagasta
BR|Mario Reis|Universidade Federal Fluminense|7
BR|Augusto César Lima Moreira|Universidade Federal de Pernambuco|9
AR|A. D. Hernández Nieves|CONICET, Centro Atómico Bariloche, Instituto Balseiro|6
AR|Leandro Tosi|CONICET, CAB-CNEA, Instituto Balseiro
AR|Gabriela Grad|Universidad Nacional de Córdoba
BO|Gustavo García|Universidad Mayor de San Andrés
VE|Alexander Briceño|Instituto Venezolano de Investigaciones Científicas
CR|Sergio Paniagua Barrantes|LANOTEC, Centro Nacional de Alta Tecnología|10
MX|Alfredo Tlahuice Flores|Universidad Autónoma de Nuevo León|8
BO|Edgar Cárdenas|Universidad Mayor de San Andrés
CR|Tomás Rojas Solórzano|Universidad de Costa Rica
EC|Juan Ramón Primera Ferrer|Universidad Técnica de Manabí
SV|Carlos Rudamas|Universidad de El Salvador
GT|Lucía Nitsch Velásquez|Universidad de San Carlos de Guatemala`.split('\n').map(row => row.split('|')),
  collaborators: [
    ['Ximena Velásquez','Universidad Nacional de Colombia','CO'],
    ['Vanessa Parra','Universidad Nacional de Colombia','CO'],
    ['James Godoy Chepe','Universidad Nacional Mayor de San Marcos','PE'],
    ['Rodolfo Ccolque Rojas','Universidad Nacional Mayor de San Marcos','PE'],
  ],
  institutions: {
    AR:['Universidad Nacional de Córdoba','CONICET – Centro Atómico Bariloche (CAB-CNEA), Instituto Balseiro'],
    BO:['Universidad Mayor de San Andrés'],
    BR:['Universidade Federal de Pernambuco','Universidade Federal Rural do Rio de Janeiro','Universidade Federal Fluminense'],
    CL:['Universidad San Sebastián','Universidad Católica del Norte'],
    CO:['Universidad Nacional de Colombia'],
    CR:['Centro Nacional de Alta Tecnología (LANOTEC-CONARE)','Universidad de Costa Rica'],
    EC:['Universidad Técnica de Manabí'],
    GT:['Universidad de San Carlos'],
    SV:['Universidad de El Salvador'],
    MX:['CINVESTAV','Universidad Autónoma de Nuevo León'],
    PE:['Universidad Nacional Mayor de San Marcos'],
    VE:['Universidad del Zulia','Instituto Venezolano de Investigaciones Científicas (IVIC)'],
  },
  // date | speaker | title | affiliation | moderator | status | invited/recommended by
  seminars: `2026-11-14|Miguel Enrique Gámez López|Thermodynamic Fingerprints of Altermagnetism: From Magnon Splitting to Field-Induced Transitions|Universidad Nacional de Colombia (estudiante de Ovidio Almanza)|Eliana Vargas
2026-11-21|Johan Triana|Light-driven chemistry for applications in quantum technologies|Universidad Católica del Norte, Chile|Sergio Conejeros
2026-11-28|Debora Vasconcelos|Dissociação molecular ultrarrápida: influência da solvatação na dinâmica de fragmentação molecular|Universidade Federal do Rio de Janeiro, Brazil|Isaias Gonzaga de Oliveira
2026-12-05|Richard Caraballo|Investigation of caloric effects in polymeric systems via molecular dynamics simulations|Universidade Federal do Rio de Janeiro (UFRJ), Brazil|Mario Reis
2026-12-12|Gema Monserrate Zambrano Baque|Efecto de la estructura de la red porosa y del atrapamiento irreversible sobre el transporte de partículas en geles híbridos quitosano–sílice|Universidad Técnica de Manabí, Ecuador|Juan Primera
2026-12-19|Mercedes B. Muwanguzi|Decoding spatial-functional Dynamics in Complex systems|Cavendish Laboratory, University of Cambridge, UK|Lucía Nitsch
2026-12-26|||||christmas
2027-01-02|||||newYear
2027-01-09|Ismardo Bonalde|Contribuciones a la superconductividad no convencional y la física de electrones fuertemente correlacionados|Instituto Venezolano de Investigaciones Científicas, Venezuela|José Fermín
2027-01-16|Deliang Zhang|Solid-state recycling of metals: science, technology and commercialization|Northeastern University, Shenyang, China
2027-01-23|Tilek Kuanyshbekov|Graphene-Based Functional Materials: Synthesis, Characterization, and Advanced Applications|Eurasian National University, Kazakhstan
2027-01-30|Brian Cantor|Complexity in Multicomponent High-Entropy Cantor Alloys|University of Oxford, United Kingdom|Stuart Holmes
2027-02-06|Darwin Putungwan|Twist and change: The role of twistronics in photocatalytic water splitting|University of the Philippines, Los Baños, Philippines
2027-02-13|Xiaoli Zhao|Multiscale Regulation of Phase Transformations and Deformation Mechanisms in Metastable Titanium Alloys|Northeastern University, China
2027-02-20|Pedro Grima|Estructural Evolution and Induced Magnetic Properties of Chalcopyrite-Metal Transition (Fe, Ni, Co, Mn, Cr, V, Nb, Ta) Alloys|Universidad de Los Andes, Venezuela
2027-02-27|Rodrigo de Bragança|Non-Reciprocity Phenomena in Superconductor Open Nanotubes and Nanopetals|University of Antwerp, Belgium (previously Universidade Federal de Pernambuco)||recommended|Mihail Croitoru
2027-03-06|Paulo J. F. Cavalcanti|Helical phase in superconducting heterostructures
2027-03-13|A. Nikolaev|Magnetic Landau minibands in 2D structures|Moscow State University||recommended|Mihail Croitoru
2027-03-20|Nataliya Pugach|Static and Dynamic Inverse Proximity Effect in Superconductor–Ferromagnetic-Insulator Heterostructures|HSE University||proposed
2027-03-27|Mikhail Zhuravlev||Saint Petersburg State University||recommended|Mihail Croitoru
2027-04-03|Rafael Zadorosny||UNESP||invited|Isaias Gonzaga de Oliveira
2027-04-10|Durval Rodrigues||USP-Lorena, Brazil||invited|Isaias Gonzaga de Oliveira
2027-04-17|Fabiano Colato||UFSCar, Brazil||invited|Isaias Gonzaga de Oliveira
2027-04-24|||||mexico|Alfredo Tlahuice
2027-05-01|||||holiday
2027-05-08|Francisco Peña||Universidad San Sebastián, Chile|Felipe Mondaca
2027-05-15|José Solís||Universidad Nacional de Ingeniería, Peru|Arturo Martínez
2027-05-22|Pratap Kollu||Hyderabad University, India
2027-05-29|Graciela Díaz de Delgado||Vicepresidente de la Unión Internacional de Cristalografía||pending|Alexander Briceño
2027-06-05|||||invited|Felipe Mondaca
2027-06-12|||||invited|Felipe Mondaca
2027-06-19|||||centralAmerica|Carlos Rudamas
2027-06-26|Nestor Haberkhorn||Instituto Balseiro, Argentina|Leandro Tosi|pending
2027-07-03|||||open
2027-07-10|||||reserved`.split('\n').map(row => row.split('|')),
  // Add new editorial items here in descending date order.
  news: [
  {
    "date": "2026-12-16",
    "title": {
      "es": "LACSM 2016: un encuentro que sembró las bases de la LAFMAT",
      "pt": "LACSM 2016: um encontro que lançou as bases da LAFMAT",
      "en": "LACSM 2016: a meeting that laid the foundations for LAFMAT"
    },
    "image": "assets/lacsm-2016-lima-cartel.jpg",
    "imageAlt": {
      "es": "Cartel de la primera Conferencia Latinoamericana de Superconductividad y Magnetismo, LACSM 2016, celebrada en Lima, Perú, del 24 al 28 de octubre de 2016.",
      "pt": "Cartaz da primeira Conferência Latino-Americana de Supercondutividade e Magnetismo, LACSM 2016, realizada em Lima, Peru, de 24 a 28 de outubro de 2016.",
      "en": "Poster of the first Latin American Conference on Superconductivity and Magnetism, LACSM 2016, held in Lima, Peru, October 24–28, 2016."
    },
    "lines": {
      "es": [
        "Hace diez años, del 24 al 28 de octubre de 2016, Lima acogió la primera Conferencia Latinoamericana de Superconductividad y Magnetismo, en la Universidad Nacional Mayor de San Marcos.",
        "Allí surgió un núcleo de colaboración que, cuatro o cinco años después, daría forma a la LAFMAT como funciona hoy. El comité organizador reunió a investigadores que posteriormente serían fundadores de la red."
      ],
      "pt": [
        "Há dez anos, de 24 a 28 de outubro de 2016, Lima recebeu a primeira Conferência Latino-Americana de Supercondutividade e Magnetismo, na Universidad Nacional Mayor de San Marcos.",
        "Ali surgiu um núcleo de colaboração que, quatro ou cinco anos depois, daria forma à LAFMAT como funciona hoje. O comitê organizador reuniu pesquisadores que posteriormente seriam fundadores da rede."
      ],
      "en": [
        "Ten years ago, from October 24 to 28, 2016, Lima hosted the first Latin American Conference on Superconductivity and Magnetism at Universidad Nacional Mayor de San Marcos.",
        "A core collaboration emerged there that, four or five years later, would develop into LAFMAT as it operates today. The organizing committee brought together researchers who would later become founders of the network."
      ]
    }
  },
  {
    "date": "2026-12-14",
    "title": {
      "es": "XVIII Coloquio Venezolano de Polímeros 2026: encuentro científico en Maracaibo",
      "pt": "XVIII Colóquio Venezuelano de Polímeros 2026: encontro científico em Maracaibo",
      "en": "XVIII Venezuelan Polymer Colloquium 2026: a scientific meeting in Maracaibo"
    },
    "image": "assets/polimeros-maracaibo-2026-participantes.jpg",
    "imageAlt": {
      "es": "Participantes del XVIII Coloquio Venezolano de Polímeros 2026 en Maracaibo.",
      "pt": "Participantes do XVIII Colóquio Venezuelano de Polímeros 2026 em Maracaibo.",
      "en": "Participants at the XVIII Venezuelan Polymer Colloquium 2026 in Maracaibo."
    },
    "lines": {
      "es": [
        "El XVIII Coloquio Venezolano de Polímeros se celebró los días 10 y 11 de diciembre de 2026 en Maracaibo, Venezuela. Según la información compartida por Blanca Rojas de Gascue, reunió a 217 participantes, de los cuales 171 asistieron presencialmente.",
        "Las fotografías recogen presentaciones orales, sesiones de pósteres, intercambios científicos y el cierre del encuentro. La organización contó con la gestión del comité local de INDESCA y la junta directiva de ASOVENP.",
        "En el cierre se reconoció a diez participantes: seis premios a mejores ponencias orales y pósteres y cuatro menciones especiales. Las personas distinguidas procedían de INDESCA (3), UDO (2), USB (2), ULA (1) e IVIC (2).",
        "Información y fotografías compartidas con la red por Blanca Rojas de Gascue."
      ],
      "pt": [
        "O XVIII Colóquio Venezuelano de Polímeros foi realizado em 10 e 11 de dezembro de 2026, em Maracaibo, Venezuela. Segundo as informações compartilhadas por Blanca Rojas de Gascue, reuniu 217 participantes, dos quais 171 compareceram presencialmente.",
        "As fotografias registram apresentações orais, sessões de pôsteres, intercâmbios científicos e o encerramento do encontro. A organização contou com a atuação do comitê local da INDESCA e da diretoria da ASOVENP.",
        "No encerramento, dez participantes foram reconhecidos: seis prêmios para melhores apresentações orais e pôsteres e quatro menções especiais. As pessoas premiadas eram da INDESCA (3), UDO (2), USB (2), ULA (1) e IVIC (2).",
        "Informações e fotografias compartilhadas com a rede por Blanca Rojas de Gascue."
      ],
      "en": [
        "The XVIII Venezuelan Polymer Colloquium took place on December 10 and 11, 2026, in Maracaibo, Venezuela. According to information shared by Blanca Rojas de Gascue, it brought together 217 participants, including 171 attending in person.",
        "The photographs document oral presentations, poster sessions, scientific exchanges and the closing of the meeting. The event was organized with the work of the INDESCA local committee and the ASOVENP board.",
        "Ten participants were recognized at the closing: six awards for the best oral presentations and posters, and four special mentions. The recipients came from INDESCA (3), UDO (2), USB (2), ULA (1) and IVIC (2).",
        "Information and photographs shared with the network by Blanca Rojas de Gascue."
      ]
    },
    "images": [
      {
        "src": "assets/polimeros-maracaibo-2026-cierre.jpg",
        "alt": {
          "es": "Grupo reunido durante el cierre del Coloquio.",
          "pt": "Grupo reunido no encerramento do Colóquio.",
          "en": "Group gathered at the closing of the Colloquium."
        }
      },
      {
        "src": "assets/polimeros-maracaibo-2026-actividades.jpg",
        "alt": {
          "es": "Registro de presentaciones orales, pósteres e intercambios científicos del Coloquio.",
          "pt": "Registro de apresentações, pôsteres e intercâmbios científicos do Colóquio.",
          "en": "Oral presentations, posters and scientific exchanges during the Colloquium."
        }
      },
      {
        "src": "assets/polimeros-maracaibo-2026-cartel.jpg",
        "alt": {
          "es": "Cartel del XVIII Coloquio Venezolano de Polímeros 2026, celebrado los días 10 y 11 de diciembre.",
          "pt": "Cartaz do XVIII Colóquio Venezuelano de Polímeros 2026, realizado em 10 e 11 de dezembro.",
          "en": "Poster of the XVIII Venezuelan Polymer Colloquium 2026, held December 10–11."
        }
      }
    ]
  }
],
  // Author records require an identity verified against the member's own profile.
  publications: [],
};
