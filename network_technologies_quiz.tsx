import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'topologies' | 'acronyms' | 'technologies' | 'resources';

interface Question {
  id: number;
  question: Record<Language, string>;
  options: Record<Language, string[]>;
  correct: number;
  category: Category;
}

type Translation = {
  title: string;
  subtitle: string;
  yourScore: string;
  resetQuiz: string;
  submitAnswers: string;
  answerMore: string;
  moreQuestions: string;
  moreQuestionsPlural: string;
  topologies: string;
  topologiesDesc: string;
  acronyms: string;
  acronymsDesc: string;
  technologies: string;
  technologiesDesc: string;
  resources: string;
  resourcesDesc: string;
  showOptions: string;
  keyConcepts: string;
  conceptsTitle: string;
  concepts: {
    topologies: string;
    acronyms: string;
    technologies: string;
    resources: string;
  };
};

const NetworkTechnologiesQuiz = () => {
  const [language, setLanguage] = useState<Language>('en');

  const translations: Record<Language, Translation> = {
    en: {
      title: "Network Technologies Quiz",
      subtitle: "Test your knowledge of network topologies, acronyms, technologies, and resources",
      yourScore: "Your Score",
      resetQuiz: "Reset Quiz",
      submitAnswers: "Submit Answers",
      answerMore: "Answer",
      moreQuestions: "more question",
      moreQuestionsPlural: "more questions",
      topologies: "Topologies",
      topologiesDesc: "Bus, Star, Ring structures",
      acronyms: "Acronyms",
      acronymsDesc: "LAN, WAN, HTTP, IoT",
      technologies: "Technologies",
      technologiesDesc: "Bluetooth, WiFi, Fibre",
      resources: "Resources",
      resourcesDesc: "NIC, Router, Switch",
      showOptions: "Show Options",
      keyConcepts: "Key Concepts",
      conceptsTitle: "Key Concepts for this Question",
      concepts: {
        topologies: "Structure: Bus (Single cable), Star (Central hub), Ring (Circular chain)",
        acronyms: "Terms: LAN (Local), WAN (Wide), HTTP (Web), IoT (Smart devices)",
        technologies: "Tech: Bluetooth (Short range), WiFi (Wireless LAN), Fibre (Light speed), 5G (Mobile)",
        resources: "Hardware: NIC (Card), Router (Connects networks), Switch (Connects devices)"
      }
    },
    ga: {
      title: "Tráth na gCeist ar Theicneolaíochtaí Líonra",
      subtitle: "Tástáil do chuid eolais ar thopalaíochtaí líonra, acrainmneacha, teicneolaíochtaí, agus acmhainní",
      yourScore: "Do Scór",
      resetQuiz: "Athshocraigh an Tráth",
      submitAnswers: "Cuir Freagraí Isteach",
      answerMore: "Freagair",
      moreQuestions: "ceist eile",
      moreQuestionsPlural: "ceist eile",
      topologies: "Topalaíochtaí",
      topologiesDesc: "Struchtúir Bus, Réalta, Fáinne",
      acronyms: "Acrainmneacha",
      acronymsDesc: "LAN, WAN, HTTP, IoT",
      technologies: "Teicneolaíochtaí",
      technologiesDesc: "Bluetooth, WiFi, Snáithín",
      resources: "Acmhainní",
      resourcesDesc: "NIC, Ródaire, Lasc",
      showOptions: "Taispeáin Roghanna",
      keyConcepts: "Príomhchoincheapa",
      conceptsTitle: "Príomhchoincheapa don Cheist seo",
      concepts: {
        topologies: "Struchtúr: Bus (Cábla singil), Réalta (Mol lárnach), Fáinne (Slabhra ciorclach)",
        acronyms: "Téarmaí: LAN (Áitiúil), WAN (Fairsing), HTTP (Gréasáin), IoT (Rudaí cliste)",
        technologies: "Teic: Bluetooth (Raon gearr), WiFi (LAN gan sreang), Snáithín (Luas solais), 5G (Soghluaiste)",
        resources: "Crua-earraí: NIC (Cárta), Ródaire (Nascann líonraí), Lasc (Nascann gléasanna)"
      }
    }
  };

  const questions: Question[] = [
    // TOPOLOGIES CATEGORY (10 questions)
    {
      id: 1,
      question: {
        en: "In a bus topology, what happens if the main cable fails?",
        ga: "I dtopalaíocht bus, cad a tharlaíonn má theipeann ar an bpríomhchábla?"
      },
      options: {
        en: ["Only one device stops working", "The entire network stops working", "The network continues normally", "Only half the network stops"],
        ga: ["Stopann gléas amháin ag obair", "Stopann an líonra iomlán ag obair", "Leanann an líonra ar aghaidh go gnáth", "Stopann leath an líonra amháin"]
      },
      correct: 1,
      category: "topologies"
    },
    {
      id: 2,
      question: {
        en: "What is the main advantage of a star topology?",
        ga: "Cad é an príomhbhuntáiste de thopalaíocht réalta?"
      },
      options: {
        en: ["Uses less cable", "If one device fails, others continue working", "Fastest topology", "Cheapest to install"],
        ga: ["Úsáideann sé níos lú cábla", "Má theipeann ar ghléas amháin, leanann na cinn eile ag obair", "An topalaíocht is tapúla", "An ceann is saoire le suiteáil"]
      },
      correct: 1,
      category: "topologies"
    },
    {
      id: 3,
      question: {
        en: "In a ring topology, how do data packets travel?",
        ga: "I dtopalaíocht fáinne, conas a thaistealaíonn paicéid sonraí?"
      },
      options: {
        en: ["Randomly to any device", "In one direction around the ring", "Directly to destination", "Through a central hub"],
        ga: ["Go randamach chuig aon ghléas", "I dtreo amháin timpeall an fháinne", "Go díreach chuig an gceann scríbe", "Trí mol lárnach"]
      },
      correct: 1,
      category: "topologies"
    },
    {
      id: 4,
      question: {
        en: "What is the central connection point in a star topology called?",
        ga: "Cad a thugtar ar an bpointe naisc lárnach i dtopalaíocht réalta?"
      },
      options: {
        en: ["Router", "Hub or Switch", "Node", "Terminal"],
        ga: ["Ródaire", "Mol nó Lasc", "Nód", "Teirminéal"]
      },
      correct: 1,
      category: "topologies"
    },
    {
      id: 5,
      question: {
        en: "Which topology uses terminators at each end of the main cable?",
        ga: "Cén topalaíocht a úsáideann críochnóirí ag gach ceann den phríomhchábla?"
      },
      options: {
        en: ["Star topology", "Ring topology", "Bus topology", "Mesh topology"],
        ga: ["Topalaíocht réalta", "Topalaíocht fáinne", "Topalaíocht bus", "Topalaíocht mogalra"]
      },
      correct: 2,
      category: "topologies"
    },
    {
      id: 6,
      question: {
        en: "What is a disadvantage of star topology?",
        ga: "Cad é míbhuntáiste de thopalaíocht réalta?"
      },
      options: {
        en: ["Hard to add devices", "If central device fails, network fails", "Data collisions are common", "Uses most cable"],
        ga: ["Deacair gléasanna a chur leis", "Má theipeann ar an ngléas lárnach, teipeann ar an líonra", "Tá imbhuailtí sonraí coitianta", "Úsáideann sé an chuid is mó cábla"]
      },
      correct: 1,
      category: "topologies"
    },
    {
      id: 7,
      question: {
        en: "In a bus topology, what prevents signals from bouncing back?",
        ga: "I dtopalaíocht bus, cad a chuireann cosc ar chomharthaí preabadh ar ais?"
      },
      options: {
        en: ["Switches", "Routers", "Terminators", "Firewalls"],
        ga: ["Lascanna", "Ródairí", "Críochnóirí", "Ballaí dóiteáin"]
      },
      correct: 2,
      category: "topologies"
    },
    {
      id: 8,
      question: {
        en: "Which topology is most commonly used in modern home and office networks?",
        ga: "Cén topalaíocht a úsáidtear is coitianta i líonraí nua-aimseartha baile agus oifige?"
      },
      options: {
        en: ["Bus topology", "Ring topology", "Star topology", "Mesh topology"],
        ga: ["Topalaíocht bus", "Topalaíocht fáinne", "Topalaíocht réalta", "Topalaíocht mogalra"]
      },
      correct: 2,
      category: "topologies"
    },
    {
      id: 9,
      question: {
        en: "What is an advantage of ring topology?",
        ga: "Cad é buntáiste de thopalaíocht fáinne?"
      },
      options: {
        en: ["Easy to install", "Data travels at consistent speed", "Cheapest option", "Most reliable"],
        ga: ["Éasca le suiteáil", "Taistealaíonn sonraí ag luas seasmhach", "An rogha is saoire", "An ceann is iontaofa"]
      },
      correct: 1,
      category: "topologies"
    },
    {
      id: 10,
      question: {
        en: "Which topology uses the least amount of cabling?",
        ga: "Cén topalaíocht a úsáideann an méid is lú cáblála?"
      },
      options: {
        en: ["Star topology", "Bus topology", "Ring topology", "Mesh topology"],
        ga: ["Topalaíocht réalta", "Topalaíocht bus", "Topalaíocht fáinne", "Topalaíocht mogalra"]
      },
      correct: 1,
      category: "topologies"
    },

    // ACRONYMS CATEGORY (10 questions)
    {
      id: 11,
      question: {
        en: "What does LAN stand for?",
        ga: "Cad is brí le LAN?"
      },
      options: {
        en: ["Large Area Network", "Local Area Network", "Long Access Network", "Limited Area Network"],
        ga: ["Líonra Mór-Limistéir", "Líonra Logchéim", "Líonra Rochtana Fada", "Líonra Limistéir Teoranta"]
      },
      correct: 1,
      category: "acronyms"
    },
    {
      id: 12,
      question: {
        en: "What does WAN stand for?",
        ga: "Cad is brí le WAN?"
      },
      options: {
        en: ["Wireless Access Network", "Wide Area Network", "World Access Network", "Wired Area Network"],
        ga: ["Líonra Rochtana Gan Sreang", "Líonra Fairsing", "Líonra Rochtana Domhanda", "Líonra Limistéir Sreangaithe"]
      },
      correct: 1,
      category: "acronyms"
    },
    {
      id: 13,
      question: {
        en: "What does HTTP stand for?",
        ga: "Cad is brí le HTTP?"
      },
      options: {
        en: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Process", "Home Text Transfer Protocol"],
        ga: ["Prótacal Aistrithe HiperThéacs", "Prótacal Téacs Ardaistrithe", "Próiseas Tarchuir HiperThéacs", "Prótacal Aistrithe Téacs Baile"]
      },
      correct: 0,
      category: "acronyms"
    },
    {
      id: 14,
      question: {
        en: "What does the 'S' in HTTPS stand for?",
        ga: "Cad is brí leis an 'S' in HTTPS?"
      },
      options: {
        en: ["System", "Secure", "Server", "Standard"],
        ga: ["Córas", "Slán", "Freastalaí", "Caighdeán"]
      },
      correct: 1,
      category: "acronyms"
    },
    {
      id: 15,
      question: {
        en: "What does HTML stand for?",
        ga: "Cad is brí le HTML?"
      },
      options: {
        en: ["High Transfer Markup Language", "HyperText Markup Language", "Home Tool Markup Language", "HyperText Making Language"],
        ga: ["Teanga Mharcála Ardaistrithe", "HiperThéacs Teanga Mharcála", "Teanga Mharcála Uirlis Baile", "HiperThéacs Teanga Dhéanta"]
      },
      correct: 1,
      category: "acronyms"
    },
    {
      id: 16,
      question: {
        en: "What does URL stand for?",
        ga: "Cad is brí le URL?"
      },
      options: {
        en: ["Universal Resource Locator", "Uniform Resource Locator", "Universal Reference Link", "Uniform Reference Locator"],
        ga: ["Aimsitheoir Acmhainne Uilíoch", "Aimsitheoir Aonfhoirmeach Acmhainne", "Nasc Tagartha Uilíoch", "Aimsitheoir Tagartha Aonfhoirmeach"]
      },
      correct: 1,
      category: "acronyms"
    },
    {
      id: 17,
      question: {
        en: "What does IoT stand for?",
        ga: "Cad is brí le IoT?"
      },
      options: {
        en: ["Internet of Things", "Integration of Technology", "Internet of Transfers", "Information of Things"],
        ga: ["Idirlíon na Rudaí", "Comhtháthú na Teicneolaíochta", "Idirlíon na nAistrithe", "Faisnéis na Rudaí"]
      },
      correct: 0,
      category: "acronyms"
    },
    {
      id: 18,
      question: {
        en: "What is an Intranet?",
        ga: "Cad é Inlíon?"
      },
      options: {
        en: ["A global public network", "A private network within an organization", "A wireless network", "An internet service provider"],
        ga: ["Líonra poiblí domhanda", "Líonra príobháideach laistigh d'eagraíocht", "Líonra gan sreang", "Soláthraí seirbhíse idirlín"]
      },
      correct: 1,
      category: "acronyms"
    },
    {
      id: 19,
      question: {
        en: "Which network type covers the largest geographical area?",
        ga: "Cén cineál líonra a chlúdaíonn an limistéar geografach is mó?"
      },
      options: {
        en: ["LAN", "MAN", "WAN", "PAN"],
        ga: ["LAN", "MAN", "WAN", "PAN"]
      },
      correct: 2,
      category: "acronyms"
    },
    {
      id: 20,
      question: {
        en: "What type of network is typically used in a single building or campus?",
        ga: "Cén cineál líonra a úsáidtear de ghnáth i bhfoirgneamh nó campas amháin?"
      },
      options: {
        en: ["WAN", "LAN", "Internet", "Cloud"],
        ga: ["WAN", "LAN", "Idirlíon", "Néal"]
      },
      correct: 1,
      category: "acronyms"
    },

    // TECHNOLOGIES CATEGORY (10 questions)
    {
      id: 21,
      question: {
        en: "What is the typical range of Bluetooth technology?",
        ga: "Cad é an raon tipiciúil de theicneolaíocht Bluetooth?"
      },
      options: {
        en: ["1-2 meters", "10 meters", "100 meters", "1 kilometer"],
        ga: ["1-2 mhéadar", "10 méadar", "100 méadar", "1 chiliméadar"]
      },
      correct: 1,
      category: "technologies"
    },
    {
      id: 22,
      question: {
        en: "What is an advantage of fibre optic cables?",
        ga: "Cad é buntáiste cáblaí snáithín optúil?"
      },
      options: {
        en: ["Very cheap", "Easy to install", "Fast data transmission speeds", "Works without electricity"],
        ga: ["An-saor", "Éasca le suiteáil", "Luasanna tarchurtha sonraí tapa", "Oibríonn sé gan leictreachas"]
      },
      correct: 2,
      category: "technologies"
    },
    {
      id: 23,
      question: {
        en: "Which technology uses radio waves to provide network connectivity?",
        ga: "Cén teicneolaíocht a úsáideann tonnta raidió chun nascacht líonra a sholáthar?"
      },
      options: {
        en: ["Fibre optic", "WiFi", "Ethernet", "USB"],
        ga: ["Snáithín optúil", "WiFi", "Ethernet", "USB"]
      },
      correct: 1,
      category: "technologies"
    },
    {
      id: 24,
      question: {
        en: "What does 4G and 5G refer to in mobile technology?",
        ga: "Cad dá dtagraíonn 4G agus 5G i dteicneolaíocht shoghluaiste?"
      },
      options: {
        en: ["Battery generations", "Network generations", "Phone models", "Screen sizes"],
        ga: ["Ginealaigh ceallraí", "Ginealaigh líonra", "Samhlacha fón", "Méideanna scáileáin"]
      },
      correct: 1,
      category: "technologies"
    },
    {
      id: 25,
      question: {
        en: "What is a disadvantage of WiFi compared to wired connections?",
        ga: "Cad é míbhuntáiste WiFi i gcomparáid le naisc sreangaithe?"
      },
      options: {
        en: ["More expensive", "Requires cables", "Can be less secure", "Slower in all cases"],
        ga: ["Níos costasaí", "Teastaíonn cáblaí", "D'fhéadfadh sé a bheith níos lú slán", "Níos moille i ngach cás"]
      },
      correct: 2,
      category: "technologies"
    },
    {
      id: 26,
      question: {
        en: "Which technology allows devices to connect without physical cables?",
        ga: "Cén teicneolaíocht a ligeann do ghléasanna nascadh gan cáblaí fisiciúla?"
      },
      options: {
        en: ["Ethernet", "Fibre optic", "Bluetooth", "Coaxial"],
        ga: ["Ethernet", "Snáithín optúil", "Bluetooth", "Comhaiseach"]
      },
      correct: 2,
      category: "technologies"
    },
    {
      id: 27,
      question: {
        en: "What is the main advantage of 5G over 4G?",
        ga: "Cad é an príomhbhuntáiste de 5G thar 4G?"
      },
      options: {
        en: ["Cheaper devices", "Longer battery life", "Faster data speeds and lower latency", "Works underground"],
        ga: ["Gléasanna níos saoire", "Saol ceallraí níos faide", "Luasanna sonraí níos tapúla agus moilleanna níos ísle", "Oibríonn sé faoi thalamh"]
      },
      correct: 2,
      category: "technologies"
    },
    {
      id: 28,
      question: {
        en: "How does fibre optic cable transmit data?",
        ga: "Conas a tharchuireann cábla snáithín optúil sonraí?"
      },
      options: {
        en: ["Using electrical signals", "Using light pulses", "Using radio waves", "Using sound waves"],
        ga: ["Ag úsáid comharthaí leictreacha", "Ag úsáid cuislí solais", "Ag úsáid tonnta raidió", "Ag úsáid tonnta fuaime"]
      },
      correct: 1,
      category: "technologies"
    },
    {
      id: 29,
      question: {
        en: "What is a common use of Bluetooth technology?",
        ga: "Cad é úsáid choitianta de theicneolaíocht Bluetooth?"
      },
      options: {
        en: ["Connecting to the internet", "Connecting wireless headphones to a phone", "Powering devices", "Storing data"],
        ga: ["Nascadh leis an idirlíon", "Cluasáin gan sreang a nascadh le fón", "Gléasanna a chumhachtú", "Sonraí a stóráil"]
      },
      correct: 1,
      category: "technologies"
    },
    {
      id: 30,
      question: {
        en: "Which mobile technology offers the fastest data transfer speeds?",
        ga: "Cén teicneolaíocht shoghluaiste a thairgeann na luasanna aistrithe sonraí is tapúla?"
      },
      options: {
        en: ["2G", "3G", "4G", "5G"],
        ga: ["2G", "3G", "4G", "5G"]
      },
      correct: 3,
      category: "technologies"
    },

    // RESOURCES CATEGORY (10 questions)
    {
      id: 31,
      question: {
        en: "What does NIC stand for?",
        ga: "Cad is brí le NIC?"
      },
      options: {
        en: ["Network Interface Card", "Network Internet Connection", "Node Interface Circuit", "Network Input Connector"],
        ga: ["Cárta Comhéadain Líonra", "Nasc Idirlín Líonra", "Ciorcad Comhéadain Nód", "Cónascaire Ionchuir Líonra"]
      },
      correct: 0,
      category: "resources"
    },
    {
      id: 32,
      question: {
        en: "What is the primary function of a router?",
        ga: "Cad é príomhfheidhm ródaire?"
      },
      options: {
        en: ["Store data", "Connect different networks", "Provide power", "Display information"],
        ga: ["Sonraí a stóráil", "Líonraí éagsúla a nascadh", "Cumhacht a sholáthar", "Faisnéis a thaispeáint"]
      },
      correct: 1,
      category: "resources"
    },
    {
      id: 33,
      question: {
        en: "What does a switch do in a network?",
        ga: "Cad a dhéanann lasc i líonra?"
      },
      options: {
        en: ["Stores websites", "Connects devices within a network", "Provides wireless access", "Encrypts data"],
        ga: ["Stórálann sé suíomhanna gréasáin", "Nascann sé gléasanna laistigh de líonra", "Soláthraíonn sé rochtain gan sreang", "Criptiú sonraí"]
      },
      correct: 1,
      category: "resources"
    },
    {
      id: 34,
      question: {
        en: "What type of cable is commonly used for Ethernet connections?",
        ga: "Cén cineál cábla a úsáidtear go coitianta le haghaidh naisc Ethernet?"
      },
      options: {
        en: ["HDMI cable", "USB cable", "Twisted pair cable (Cat5/Cat6)", "Power cable"],
        ga: ["Cábla HDMI", "Cábla USB", "Cábla péire chastha (Cat5/Cat6)", "Cábla cumhachta"]
      },
      correct: 2,
      category: "resources"
    },
    {
      id: 35,
      question: {
        en: "Where is a NIC typically located?",
        ga: "Cá bhfuil NIC suite de ghnáth?"
      },
      options: {
        en: ["In the monitor", "Inside the computer or as an external adapter", "In the keyboard", "In the power supply"],
        ga: ["Sa scáileán", "Taobh istigh den ríomhaire nó mar chuibheoir seachtrach", "Sa mhéarchlár", "Sa soláthar cumhachta"]
      },
      correct: 1,
      category: "resources"
    },
    {
      id: 36,
      question: {
        en: "What is the difference between a switch and a hub?",
        ga: "Cad é an difríocht idir lasc agus mol?"
      },
      options: {
        en: ["No difference", "A switch sends data only to intended device, hub sends to all", "A hub is faster", "A switch is wireless only"],
        ga: ["Níl aon difríocht", "Seolann lasc sonraí chuig an ngléas beartaithe amháin, seolann mol chuig gach ceann", "Tá mol níos tapúla", "Tá lasc gan sreang amháin"]
      },
      correct: 1,
      category: "resources"
    },
    {
      id: 37,
      question: {
        en: "What does a router use to direct data to the correct destination?",
        ga: "Cad a úsáideann ródaire chun sonraí a threorú chuig an gceann scríbe ceart?"
      },
      options: {
        en: ["MAC addresses", "IP addresses", "Email addresses", "Phone numbers"],
        ga: ["Seoltaí MAC", "Seoltaí IP", "Seoltaí ríomhphoist", "Uimhreacha gutháin"]
      },
      correct: 1,
      category: "resources"
    },
    {
      id: 38,
      question: {
        en: "Which network component amplifies or repeats signals?",
        ga: "Cén chomhpháirt líonra a athraíonn nó a athdheiseann comharthaí?"
      },
      options: {
        en: ["Switch", "Router", "Repeater", "Firewall"],
        ga: ["Lasc", "Ródaire", "Atráiteoir", "Balla dóiteáin"]
      },
      correct: 2,
      category: "resources"
    },
    {
      id: 39,
      question: {
        en: "What type of connector is typically used with twisted pair Ethernet cables?",
        ga: "Cén cineál cónascaire a úsáidtear de ghnáth le cáblaí Ethernet péire chastha?"
      },
      options: {
        en: ["USB", "HDMI", "RJ45", "VGA"],
        ga: ["USB", "HDMI", "RJ45", "VGA"]
      },
      correct: 2,
      category: "resources"
    },
    {
      id: 40,
      question: {
        en: "What is a key function of a network switch?",
        ga: "Cad é príomhfheidhm laisc líonra?"
      },
      options: {
        en: ["Provide internet connection", "Learn MAC addresses and forward data efficiently", "Store files", "Print documents"],
        ga: ["Nasc idirlín a sholáthar", "Seoltaí MAC a fhoghlaim agus sonraí a sheoladh go héifeachtach", "Comhaid a stóráil", "Cáipéisí a phriontáil"]
      },
      correct: 1,
      category: "resources"
    }
  ];

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [showConcepts, setShowConcepts] = useState(true);

  const t = translations[language];

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers({ ...answers, [questionId]: optionIndex });
  };

  const handleSubmit = () => {
    let count = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) {
        count++;
      }
    });
    setCorrectCount(count);
    setScore(Math.round((count / questions.length) * 100));
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setCorrectCount(0);
    setRevealed(new Set());
    setShowConcepts(true);
  };

  const toggleReveal = (id: number) => {
    const newRevealed = new Set(revealed);
    if (newRevealed.has(id)) {
      newRevealed.delete(id);
    } else {
      newRevealed.add(id);
    }
    setRevealed(newRevealed);
  };

  const getCategoryColor = (category: Category) => {
    const colors = {
      topologies: 'bg-blue-100 text-blue-800',
      acronyms: 'bg-green-100 text-green-800',
      technologies: 'bg-purple-100 text-purple-800',
      resources: 'bg-orange-100 text-orange-800'
    };
    return colors[category];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {t.title}
              </h1>
              <p className="text-gray-600 mb-6">
                {t.subtitle}
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 mb-6">
              <button
                onClick={() => setShowConcepts(!showConcepts)}
                className="flex items-center justify-between w-full text-left"
              >
                <h2 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                  <span className="text-2xl">🌐</span>
                  {t.keyConcepts}
                </h2>
                {showConcepts ? <ChevronUp className="text-blue-600" /> : <ChevronDown className="text-blue-600" />}
              </button>

              {showConcepts && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {(Object.entries(t.concepts) as [string, string][]).map(([key, desc]) => (
                    <div key={key} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-blue-400">
                      <div className="font-bold text-gray-700 capitalize">
                        {t[key as keyof typeof t.concepts] || key}
                      </div>
                      <div className="text-sm text-gray-600">{desc}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Network Categories:</h2>

              {/* Topologies Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    {t.topologies}
                  </span>
                  <span className="text-sm text-gray-600">{t.topologiesDesc}</span>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-blue-200">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <img
                        src={language === 'en' ? '/src/images/bus_star_ring.png' : '/src/images/bus_star_ring_gaeilge.png'}
                        alt="Network Topologies"
                        className="w-48 h-auto rounded-lg"
                      />
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-sm text-gray-700">
                        {language === 'en'
                          ? 'Network topologies define how devices are arranged and connected in a network. Bus topology uses a single main cable, Star topology connects all devices to a central hub, and Ring topology connects devices in a circular chain.'
                          : 'Sainmhíníonn toipeolaíochtaí líonra conas a shocraitear gléasanna agus iad nasctha i líonra. Úsáideann toipeolaíocht Bus príomhchábla amháin, nascann toipeolaíocht Star gach gléas le mol lárnach, agus nascann toipeolaíocht Ring gléasanna i slabhra ciorclach.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Acronyms Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    {t.acronyms}
                  </span>
                  <span className="text-sm text-gray-600">{t.acronymsDesc}</span>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-green-200">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <img
                        src={language === 'en' ? '/src/images/network_types_protocols.png' : '/src/images/network_types_protocols_gaeilge1.png'}
                        alt="Network Types and Protocols"
                        className="w-48 h-auto rounded-lg"
                      />
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-sm text-gray-700">
                        {language === 'en'
                          ? 'Key networking terms include LAN (Local Area Network) for small areas, WAN (Wide Area Network) for large distances, HTTP/HTTPS for web communication, and IoT (Internet of Things) for connected smart devices.'
                          : 'Áirítear le téarmaí líonraithe tábhachtacha LAN (Líonra Limistéir Áitiúil) do limistéir bheaga, WAN (Líonra Fairsing Limistéir) d\'achair mhóra, HTTP/HTTPS le haghaidh cumarsáid ghréasáin, agus IoT (Idirlíon na Rudaí) le haghaidh gléasanna cliste nasctha.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technologies Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                    {t.technologies}
                  </span>
                  <span className="text-sm text-gray-600">{t.technologiesDesc}</span>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-purple-200">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <img
                        src={language === 'en' ? '/src/images/technologies.png' : '/src/images/technologies_gaeilge.png'}
                        alt="Network Technologies"
                        className="w-48 h-auto rounded-lg"
                      />
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-sm text-gray-700">
                        {language === 'en'
                          ? 'Modern connection technologies include Bluetooth for short-range wireless, WiFi for wireless LANs, Fibre Optic for high-speed data transmission using light, and Mobile networks (4G/5G) for cellular connectivity.'
                          : 'Áirítear le teicneolaíochtaí nasctha nua-aimseartha Bluetooth le haghaidh gan sreang ghearr-raoin, WiFi le haghaidh LANanna gan sreang, Snáthín Optúil le haghaidh tarchur sonraí ardluais ag baint úsáide as solas, agus líonraí Soghluaiste (4G/5G) le haghaidh nascacht ceallach.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Resources Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                    {t.resources}
                  </span>
                  <span className="text-sm text-gray-600">{t.resourcesDesc}</span>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-orange-200">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <img
                        src={language === 'en' ? '/src/images/hardware.png' : '/src/images/hardware_gaeilge.png'}
                        alt="Network Hardware"
                        className="w-48 h-auto rounded-lg"
                      />
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-sm text-gray-700">
                        {language === 'en'
                          ? 'Essential network hardware includes NIC (Network Interface Card) to connect devices to networks, cables for physical connections, Routers to connect different networks, and Switches to connect multiple devices within a network.'
                          : 'Áirítear le crua-earraí bunúsacha líonra NIC (Cárta Comhéadain Líonra) chun gléasanna a nascadh le líonraí, cáblaí le haghaidh naisc fhisiciúla, Ródairí chun líonraí éagsúla a nascadh, agus Lasc chun gléasanna iolracha a nascadh laistigh de líonra.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {submitted && (
            <div className={`p-4 rounded-lg mb-4 ${score >= 70 ? 'bg-green-100 border-2 border-green-300' : 'bg-yellow-100 border-2 border-yellow-300'}`}>
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">
                  {t.yourScore}: {score}% ({correctCount}/{questions.length})
                </span>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw size={18} />
                  {t.resetQuiz}
                </button>
              </div>
            </div>
          )}

          {questions.map((q, index) => {
            const isAnswered = answers[q.id] !== undefined;
            const isCorrect = isAnswered && answers[q.id] === q.correct;
            const isIncorrect = submitted && (!isAnswered || answers[q.id] !== q.correct);

            return (
              <div key={q.id} className={`rounded-lg p-6 mb-6 ${submitted && isIncorrect ? 'bg-red-50 border-2 border-red-200' : 'bg-gray-50'}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(q.category)}`}>
                      {t[q.category]}
                    </span>
                    {submitted && isCorrect && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {submitted && isIncorrect && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <button
                    onClick={() => setLanguage(language === 'en' ? 'ga' : 'en')}
                    className="px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-semibold"
                  >
                    {language === 'en' ? 'GA' : 'EN'}
                  </button>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  {index + 1}. {q.question[language]}
                </h3>
                <div className="space-y-2">
                  {!submitted && !revealed.has(q.id) ? (
                    <button
                      onClick={() => toggleReveal(q.id)}
                      className="w-full py-8 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all flex flex-col items-center gap-2 group"
                    >
                      <Eye className="w-8 h-8 group-hover:scale-110 transition-transform" />
                      <span className="font-semibold">{t.showOptions}</span>
                    </button>
                  ) : (
                    <div className="animate-fadeIn">
                      {q.options[language].map((option, optionIndex) => (
                        <label key={optionIndex} className={`flex items-center gap-3 p-3 rounded-lg ${!submitted ? 'hover:bg-white cursor-pointer' : 'cursor-not-allowed'}`}>
                          <input
                            type="radio"
                            name={`question-${q.id}`}
                            checked={answers[q.id] === optionIndex}
                            onChange={() => !submitted && handleAnswer(q.id, optionIndex)}
                            disabled={submitted}
                            className="w-4 h-4 text-blue-600"
                          />
                          <span className="text-gray-700">{option}</span>
                          {submitted && answers[q.id] === optionIndex && (
                            <div className="ml-auto">
                              {answers[q.id] === q.correct ? (
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              ) : (
                                <XCircle className="w-5 h-5 text-red-600" />
                              )}
                            </div>
                          )}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div className="text-center mt-6">
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length === 0}
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              {t.submitAnswers}
            </button>
          </div>

          {submitted && (
            <div className="text-center mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-800">
                {t.yourScore}: {score}%
              </div>
              <div className="text-sm text-gray-600 mt-1">
                ({correctCount} out of {questions.length} questions answered correctly)
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NetworkTechnologiesQuiz;
