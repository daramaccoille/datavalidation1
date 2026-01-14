import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Eye, ChevronDown, ChevronUp } from 'lucide-react';

type Language = 'en' | 'ga';
type Category = 'crimes' | 'malware';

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
  crimes: string;
  crimesDesc: string;
  malware: string;
  malwareDesc: string;
  showOptions: string;
  keyConcepts: string;
  conceptsTitle: string;
  concepts: {
    crimes: string;
    malware: string;
  };
};

const CybersecurityQuiz = () => {
  const [language, setLanguage] = useState<Language>('en');

  const translations: Record<Language, Translation> = {
    en: {
      title: "Cybersecurity Quiz 🔒",
      subtitle: "Test your knowledge of cyber crimes and malware threats",
      yourScore: "Your Score",
      resetQuiz: "Reset Quiz",
      submitAnswers: "Submit Answers",
      answerMore: "Answer",
      moreQuestions: "more question",
      moreQuestionsPlural: "more questions",
      crimes: "Cyber Crimes",
      crimesDesc: "Hacking, phishing, identity theft, fraud, cyberbullying",
      malware: "Malware",
      malwareDesc: "Viruses, worms, trojans, ransomware, spyware",
      showOptions: "Show Options",
      keyConcepts: "Key Concepts",
      conceptsTitle: "Key Concepts for this Question",
      concepts: {
        crimes: "Illegal activities: Hacking (unauth access), Phishing (fake emails), Identity Theft (impersonation)",
        malware: "Malicious software: Viruses (attach to host), Worms (self-replicating), Trojans (disguised)"
      }
    },
    ga: {
      title: "Tráth na gCeist ar Cibearshlándála 🔒",
      subtitle: "Tástáil do chuid eolais ar choireanna cibearshlándála agus bagairtí mailíseach",
      yourScore: "Do Scór",
      resetQuiz: "Athshocraigh an Tráth",
      submitAnswers: "Cuir Freagraí Isteach",
      answerMore: "Freagair",
      moreQuestions: "ceist eile",
      moreQuestionsPlural: "ceist eile",
      crimes: "Coireanna Cibear",
      crimesDesc: "Hacáil, físcaireacht, goid céannachta, calaois, cibearbhulaíocht",
      malware: "Bogearraí Mailíseacha",
      malwareDesc: "Víris, péisteanna, trojans, ransomware, spíbhogearraí",
      showOptions: "Taispeáin Roghanna",
      keyConcepts: "Príomhchoincheapa",
      conceptsTitle: "Príomhchoincheapa don Cheist seo",
      concepts: {
        crimes: "Gníomhaíochtaí neamhdhleathacha: Hacáil (rochtain neamhúdaraithe), Físcaireacht (r-phoist bhréige)",
        malware: "Bogearraí mailíseacha: Víris (nascann le hóstach), Péisteanna (féin-mhacasamhlú)"
      }
    }
  };

  const baseQuestions: Question[] = [
    // CYBER CRIMES - HACKING (5 questions)
    {
      id: 1,
      question: {
        en: "What is hacking?",
        ga: "Cad é hacáil?"
      },
      options: {
        en: ["Unauthorized access to computer systems", "Installing antivirus", "Creating websites", "Sending emails"],
        ga: ["Rochtain neamhúdaraithe ar chórais ríomhaireachta", "Frithvíreas a shuiteáil", "Suímh ghréasáin a chruthú", "Ríomhphoist a sheoladh"]
      },
      correct: 0,
      category: "crimes"
    },
    {
      id: 2,
      question: {
        en: "What is the main goal of hacking?",
        ga: "Cad é príomhsprioc na hacála?"
      },
      options: {
        en: ["To help users", "To improve security", "To gain unauthorized access to systems or data", "To backup files"],
        ga: ["Cabhrú le húsáideoirí", "Slándáil a fheabhsú", "Rochtain neamhúdaraithe a fháil ar chórais nó sonraí", "Comhaid a chúlchoipeáil"]
      },
      correct: 2,
      category: "crimes"
    },
    {
      id: 3,
      question: {
        en: "Which is an example of hacking?",
        ga: "Cén ceann is sampla de hacáil?"
      },
      options: {
        en: ["Using your own password", "Updating software", "Creating a strong password", "Breaking into someone's email account without permission"],
        ga: ["Do phasfhocal féin a úsáid", "Bogearraí a nuashonrú", "Pasfhocal láidir a chruthú", "Briseadh isteach i gcuntas ríomhphoist duine gan chead"]
      },
      correct: 3,
      category: "crimes"
    },
    {
      id: 4,
      question: {
        en: "How can hacking harm victims?",
        ga: "Conas is féidir le hacáil dochar a dhéanamh d'íospartaigh?"
      },
      options: {
        en: ["By improving their security", "By speeding up computers", "By stealing personal information or damaging systems", "By organizing files"],
        ga: ["Trí a slándáil a fheabhsú", "Trí ríomhairí a luathú", "Trí fhaisnéis phearsanta a ghoid nó damáiste a dhéanamh do chórais", "Trí chomhaid a eagrú"]
      },
      correct: 2,
      category: "crimes"
    },
    {
      id: 5,
      question: {
        en: "What does a hacker often target?",
        ga: "Cad a dhíríonn hacaer air go minic?"
      },
      options: {
        en: ["Passwords, personal data, and financial information", "Public websites only", "Screen savers", "Desktop wallpapers"],
        ga: ["Pasfhocail, sonraí pearsanta, agus faisnéis airgeadais", "Suímh phoiblí amháin", "Spárálaí scáileáin", "Cúlbhrait deisce"]
      },
      correct: 0,
      category: "crimes"
    },

    // CYBER CRIMES - PHISHING (5 questions)
    {
      id: 6,
      question: {
        en: "What is phishing?",
        ga: "Cad é físcaireacht?"
      },
      options: {
        en: ["A type of fishing", "Tricking people into revealing sensitive information", "A programming language", "A security feature"],
        ga: ["Cineál iascaireachta", "Daoine a mhealladh chun faisnéis íogair a nochtadh", "Teanga ríomhchlárúcháin", "Gné slándála"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 7,
      question: {
        en: "How does phishing typically work?",
        ga: "Conas a oibríonn físcaireacht de ghnáth?"
      },
      options: {
        en: ["By improving security", "By sending fake emails that look legitimate", "By installing antivirus", "By backing up data"],
        ga: ["Trí shlándáil a fheabhsú", "Trí ríomhphoist bhréagacha a sheoladh a bhreathnaíonn dlisteanach", "Trí fhrithvíreas a shuiteáil", "Trí shonraí a chúlchoipeáil"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 8,
      question: {
        en: "What information do phishing attacks try to steal?",
        ga: "Cén fhaisnéis a dhéanann ionsaithe físcaireachta iarracht a ghoid?"
      },
      options: {
        en: ["Public news", "Passwords, credit card numbers, and personal details", "Weather forecasts", "Sports scores"],
        ga: ["Nuacht phoiblí", "Pasfhocail, uimhreacha cárta creidmheasa, agus sonraí pearsanta", "Réamhaisnéisí aimsire", "Scóir spóirt"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 9,
      question: {
        en: "What should you do if you receive a suspicious phishing email?",
        ga: "Cad ba chóir duit a dhéanamh má fhaigheann tú ríomhphost físcaireachta amhrasach?"
      },
      options: {
        en: ["Click all links immediately", "Delete it and report it", "Reply with your password", "Forward it to everyone"],
        ga: ["Cliceáil gach nasc láithreach", "Scrios é agus tuairiscigh é", "Freagair le do phasfhocal", "Seol ar aghaidh chuig gach duine é"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 10,
      question: {
        en: "Which is a common sign of a phishing email?",
        ga: "Cén ceann is comhartha coitianta de ríomhphost físcaireachta?"
      },
      options: {
        en: ["Professional formatting", "Urgent requests for personal information", "Personalized greeting", "Valid company logo"],
        ga: ["Formáidiú gairmiúil", "Iarratais phráinneacha ar fhaisnéis phearsanta", "Beannacht phearsantaithe", "Lógó bailí cuideachta"]
      },
      correct: 1,
      category: "crimes"
    },

    // CYBER CRIMES - IDENTITY THEFT (5 questions)
    {
      id: 11,
      question: {
        en: "What is identity theft?",
        ga: "Cad é goid céannachta?"
      },
      options: {
        en: ["Changing your name legally", "Stealing someone's personal information to impersonate them", "Losing your ID card", "Forgetting your password"],
        ga: ["D'ainm a athrú go dlíthiúil", "Faisnéis phearsanta duine a ghoid chun iad a aithris", "Do chárta aitheantais a chailleadh", "Do phasfhocal a dhearmad"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 12,
      question: {
        en: "What can identity theft be used for?",
        ga: "Cad is féidir a dhéanamh le goid céannachta?"
      },
      options: {
        en: ["To help the victim", "To commit fraud or crimes in someone else's name", "To improve credit scores", "To send birthday cards"],
        ga: ["Cabhrú leis an íospartach", "Calaois nó coireanna a dhéanamh in ainm duine eile", "Scóir chreidmheasa a fheabhsú", "Cártaí breithlá a sheoladh"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 13,
      question: {
        en: "Which information is targeted in identity theft?",
        ga: "Cén fhaisnéis atá spriocdhírithe i ngoid céannachta?"
      },
      options: {
        en: ["Favorite colors", "Social Security numbers, bank details, and personal IDs", "Movie preferences", "Pet names"],
        ga: ["Dathanna is fearr leat", "Uimhreacha Slándála Sóisialta, sonraí bainc, agus IDanna pearsanta", "Roghanna scannán", "Ainmneacha peataí"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 14,
      question: {
        en: "How does identity theft affect victims?",
        ga: "Conas a dhéanann goid céannachta difear d'íospartaigh?"
      },
      options: {
        en: ["It helps them save money", "It can damage credit and lead to financial loss", "It protects their privacy", "It improves their security"],
        ga: ["Cabhraíonn sé leo airgead a shábháil", "Is féidir leis damáiste a dhéanamh do chreidmheas agus cailleadh airgeadais", "Cosnaíonn sé a bpríobháideacht", "Feabhsaíonn sé a slándáil"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 15,
      question: {
        en: "What is a consequence of identity theft?",
        ga: "Cad é iarmhairt na goid céannachta?"
      },
      options: {
        en: ["Faster internet", "Unauthorized purchases or loans in victim's name", "Better computer performance", "Free software"],
        ga: ["Idirlíon níos tapúla", "Ceannacháin nó iasachtaí neamhúdaraithe in ainm an íospartaigh", "Feidhmíocht ríomhaire níos fearr", "Bogearraí saor in aisce"]
      },
      correct: 1,
      category: "crimes"
    },

    // CYBER CRIMES - FRAUD (5 questions)
    {
      id: 16,
      question: {
        en: "What is online fraud?",
        ga: "Cad é calaois ar líne?"
      },
      options: {
        en: ["Legitimate shopping", "Deceptive practices to steal money or information online", "Online banking", "Email communication"],
        ga: ["Siopadóireacht dhlisteanach", "Cleachtais mhealltacha chun airgead nó faisnéis a ghoid ar líne", "Baincéireacht ar líne", "Cumarsáid ríomhphoist"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 17,
      question: {
        en: "What is credit card fraud?",
        ga: "Cad é calaois chárta creidmheasa?"
      },
      options: {
        en: ["Using your own card", "Unauthorized use of someone's credit card information", "Paying bills legally", "Checking your balance"],
        ga: ["Do chárta féin a úsáid", "Úsáid neamhúdaraithe ar fhaisnéis chárta creidmheasa duine", "Billí a íoc go dlíthiúil", "D'iarmhéid a sheiceáil"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 18,
      question: {
        en: "How does online fraud typically occur?",
        ga: "Conas a tharlaíonn calaois ar líne de ghnáth?"
      },
      options: {
        en: ["Through secure websites", "Through fake websites or deceptive emails", "Through antivirus software", "Through legitimate stores"],
        ga: ["Trí shuímh shlána ghréasáin", "Trí shuímh bhréagacha ghréasáin nó ríomhphoist mhealltacha", "Trí bhogearraí frithvíreas", "Trí shiopaí dlisteanacha"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 19,
      question: {
        en: "What is the goal of online fraud?",
        ga: "Cad é sprioc na calaoise ar líne?"
      },
      options: {
        en: ["To provide customer service", "To illegally obtain money or valuable information", "To improve websites", "To educate users"],
        ga: ["Seirbhís do chustaiméirí a sholáthar", "Airgead nó faisnéis luachmhar a fháil go mídhleathach", "Suímh ghréasáin a fheabhsú", "Úsáideoirí a oideachas"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 20,
      question: {
        en: "Which is an example of online fraud?",
        ga: "Cén ceann is sampla de chalaois ar líne?"
      },
      options: {
        en: ["Secure online payment", "Fake online store that takes payment but never delivers", "Legitimate auction", "Honest product review"],
        ga: ["Íocaíocht shlán ar líne", "Siopa bréagach ar líne a ghlacann íocaíocht ach nach seachadann riamh", "Ceant dlisteanach", "Léirmheas macánta táirge"]
      },
      correct: 1,
      category: "crimes"
    },

    // CYBER CRIMES - CYBERBULLYING (5 questions)
    {
      id: 21,
      question: {
        en: "What is cyberbullying?",
        ga: "Cad é cibearbhulaíocht?"
      },
      options: {
        en: ["Friendly online chat", "Using technology to harass or intimidate others", "Playing games online", "Sharing photos"],
        ga: ["Comhrá cairdiúil ar líne", "Teicneolaíocht a úsáid chun ciapadh nó imeaglú daoine eile", "Cluichí a imirt ar líne", "Grianghraif a roinnt"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 22,
      question: {
        en: "Where does cyberbullying take place?",
        ga: "Cá dtarlaíonn cibearbhulaíocht?"
      },
      options: {
        en: ["Only in schools", "On social media, texts, emails, and online platforms", "Only in offices", "Only in stores"],
        ga: ["Sna scoileanna amháin", "Ar na meáin shóisialta, téacsanna, ríomhphoist, agus ardáin ar líne", "In oifigí amháin", "I siopaí amháin"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 23,
      question: {
        en: "What are common forms of cyberbullying?",
        ga: "Cad iad foirmeacha coitianta cibearbhulaíochta?"
      },
      options: {
        en: ["Positive comments", "Mean messages, threats, spreading rumors, or public humiliation online", "Educational posts", "Helpful advice"],
        ga: ["Tráchtanna dearfacha", "Teachtaireachtaí gránna, bagairtí, ráflaí a scaipeadh, nó náiriú poiblí ar líne", "Postálacha oideachais", "Comhairle chabhrach"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 24,
      question: {
        en: "How does cyberbullying affect victims?",
        ga: "Conas a dhéanann cibearbhulaíocht difear d'íospartaigh?"
      },
      options: {
        en: ["It improves their mood", "It causes emotional distress, anxiety, and depression", "It helps them make friends", "It improves grades"],
        ga: ["Feabhsaíonn sé a ngíúmar", "Cuireann sé análú mothúchánach, imní, agus dúlagar orthu", "Cabhraíonn sé leo cairde a dhéanamh", "Feabhsaíonn sé grádanna"]
      },
      correct: 1,
      category: "crimes"
    },
    {
      id: 25,
      question: {
        en: "What should you do if you witness cyberbullying?",
        ga: "Cad ba chóir duit a dhéanamh má fheiceann tú cibearbhulaíocht?"
      },
      options: {
        en: ["Join in", "Report it and support the victim", "Ignore it completely", "Share it further"],
        ga: ["Bí páirteach ann", "Tuairiscigh é agus tacaigh leis an íospartach", "Déan neamhaird iomlán air", "Roinn níos faide é"]
      },
      correct: 1,
      category: "crimes"
    },

    // MALWARE - VIRUSES (5 questions)
    {
      id: 26,
      question: {
        en: "What is a computer virus?",
        ga: "Cad é víreas ríomhaire?"
      },
      options: {
        en: ["A helpful program", "Malicious code that replicates by attaching to other programs", "An operating system", "A web browser"],
        ga: ["Clár cabhrach", "Cód mailíseach a mhacasamhlaíonn trí nascadh le cláir eile", "Córas oibriúcháin", "Brabhsálaí gréasáin"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 27,
      question: {
        en: "How do viruses spread?",
        ga: "Conas a scaipeann víris?"
      },
      options: {
        en: ["Through air", "By attaching to files and spreading when shared", "Through water", "Through telephone calls"],
        ga: ["Trí aer", "Trí nascadh le comhaid agus scaipeadh nuair a roinntear iad", "Trí uisce", "Trí ghlaonna gutháin"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 28,
      question: {
        en: "What damage can viruses cause?",
        ga: "Cén damáiste is féidir le víris a dhéanamh?"
      },
      options: {
        en: ["Speed up computers", "Delete files, corrupt data, or slow down systems", "Organize folders", "Improve performance"],
        ga: ["Ríomhairí a luathú", "Comhaid a scriosadh, sonraí a thruailliú, nó córais a mhoilliú", "Fillteáin a eagrú", "Feidhmíocht a fheabhsú"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 29,
      question: {
        en: "How can you protect against viruses?",
        ga: "Conas is féidir leat cosaint a dhéanamh in aghaidh víreas?"
      },
      options: {
        en: ["Open all email attachments", "Use antivirus software and scan files regularly", "Disable security settings", "Share infected files"],
        ga: ["Oscail gach ceangaltán ríomhphoist", "Úsáid bogearraí frithvíreas agus scan comhaid go rialta", "Díchumasaigh socruithe slándála", "Roinn comhaid ionfhabhtaithe"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 30,
      question: {
        en: "What is a common symptom of virus infection?",
        ga: "Cad é comhartha coitianta ionfhabhtaithe víris?"
      },
      options: {
        en: ["Faster boot time", "Slow performance, crashes, or unexpected behavior", "Better graphics", "More storage space"],
        ga: ["Am tosaithe níos tapúla", "Feidhmíocht mhall, tuairteanna, nó iompar gan choinne", "Grafaic níos fearr", "Níos mó spás stórála"]
      },
      correct: 1,
      category: "malware"
    },

    // MALWARE - WORMS (5 questions)
    {
      id: 31,
      question: {
        en: "What is a computer worm?",
        ga: "Cad é péist ríomhaire?"
      },
      options: {
        en: ["A type of cable", "Self-replicating malware that spreads without user action", "A search engine", "A programming tool"],
        ga: ["Cineál cábla", "Bogearraí mailíseacha féin-mhacasamhlaithe a scaipeann gan gníomh úsáideora", "Inneall cuardaigh", "Uirlis ríomhchlárúcháin"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 32,
      question: {
        en: "How are worms different from viruses?",
        ga: "Conas atá péisteanna difriúil ó víris?"
      },
      options: {
        en: ["Worms are harmless", "Worms can spread independently without needing a host file", "Worms are slower", "Worms are visible"],
        ga: ["Tá péisteanna neamhdhíobhálach", "Is féidir le péisteanna scaipeadh go neamhspleách gan gá le comhad óstaigh", "Tá péisteanna níos moille", "Tá péisteanna le feiceáil"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 33,
      question: {
        en: "How do worms typically spread?",
        ga: "Conas a scaipeann péisteanna de ghnáth?"
      },
      options: {
        en: ["Through physical touch", "Through networks and email systems automatically", "Through phone calls", "Through postal mail"],
        ga: ["Trí theagmháil fhisiciúil", "Trí líonraí agus córais ríomhphoist go huathoibríoch", "Trí ghlaonna gutháin", "Trí phost litreach"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 34,
      question: {
        en: "What damage can worms cause?",
        ga: "Cén damáiste is féidir le péisteanna a dhéanamh?"
      },
      options: {
        en: ["Improve network speed", "Consume bandwidth, slow networks, and overload systems", "Clean hard drives", "Organize emails"],
        ga: ["Luas líonra a fheabhsú", "Bandaleithead a chaitheamh, líonraí a mhoilliú, agus córais a ró-ualú", "Tiomántáin chrua a ghlanadh", "Ríomhphoist a eagrú"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 35,
      question: {
        en: "What makes worms particularly dangerous?",
        ga: "Cad a dhéanann péisteanna contúirteach go háirithe?"
      },
      options: {
        en: ["They are easy to remove", "They spread rapidly without human intervention", "They are harmless", "They improve security"],
        ga: ["Tá sé éasca iad a bhaint", "Scaipeann siad go tapa gan idirghabháil dhaonna", "Tá siad neamhdhíobhálach", "Feabhsaíonn siad slándáil"]
      },
      correct: 1,
      category: "malware"
    },

    // MALWARE - TROJANS (5 questions)
    {
      id: 36,
      question: {
        en: "What is a Trojan horse?",
        ga: "Cad é capall Tróiae?"
      },
      options: {
        en: ["A security program", "Malware disguised as legitimate software", "A computer game", "A type of password"],
        ga: ["Clár slándála", "Bogearraí mailíseacha i gcomhriocht bogearraí dlisteanacha", "Cluiche ríomhaire", "Cineál pasfhocail"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 37,
      question: {
        en: "How do Trojans typically infect systems?",
        ga: "Conas a dhéanann Trojans ionfhabhtú ar chórais de ghnáth?"
      },
      options: {
        en: ["Through regular updates", "By tricking users into downloading and installing them", "Through antivirus scans", "Through system backups"],
        ga: ["Trí nuashonruithe rialta", "Trí úsáideoirí a mhealladh chun iad a íoslódáil agus a shuiteáil", "Trí scanadh frithvíreas", "Trí chúltacaí córais"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 38,
      question: {
        en: "What do Trojans often pretend to be?",
        ga: "Cad a ligeann Trojans orthu féin a bheith de ghnáth?"
      },
      options: {
        en: ["Viruses", "Useful programs, games, or software updates", "Emails", "Websites"],
        ga: ["Víris", "Cláir úsáideacha, cluichí, nó nuashonruithe bogearraí", "Ríomhphoist", "Suímh ghréasáin"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 39,
      question: {
        en: "What damage can Trojans cause?",
        ga: "Cén damáiste is féidir le Trojans a dhéanamh?"
      },
      options: {
        en: ["Speed up systems", "Steal data, create backdoors, or give attackers control", "Improve security", "Clean viruses"],
        ga: ["Córais a luathú", "Sonraí a ghoid, cúldoirse a chruthú, nó rialú a thabhairt d'ionsaitheoirí", "Slándáil a fheabhsú", "Víris a ghlanadh"]
      },
      correct: 1,
      category: "malware"
    },

    {
      id: 40,
      question: {
        en: "What makes rootkits particularly dangerous?",
        ga: "Cad a dhéanann rootkits contúirteach go háirithe?"
      },
      options: {
        en: ["They are visible", "They hide deep in the system and are difficult to detect", "They are harmless", "They are easy to remove"],
        ga: ["Tá siad le feiceáil", "Folann siad go domhain sa chóras agus tá sé deacair iad a bhrath", "Tá siad neamhdhíobhálach", "Tá sé éasca iad a bhaint"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 41,
      question: {
        en: "What is a logic bomb?",
        ga: "Cad é buama loighice?"
      },
      options: {
        en: ["A puzzle game", "Malicious code triggered by specific conditions", "A firework", "A mathematical problem"],
        ga: ["Cluiche tomhais", "Cód mailíseach a spreagtar le coinníollacha ar leith", "Tinte ealaíne", "Fadhb mhatamaitice"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 42,
      question: {
        en: "What is a backdoor in malware context?",
        ga: "Cad é cúldoras i gcomhthéacs bogearraí mailíseacha?"
      },
      options: {
        en: ["A physical door", "A method to bypass normal authentication", "An exit button", "A recovery option"],
        ga: ["Doras fisiciúil", "Modh chun fíordheimhniú normálta a sheachaint", "Cnaipe imeachta", "Rogha aisghabhála"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 43,
      question: {
        en: "What is a botnet?",
        ga: "Cad é botnet?"
      },
      options: {
        en: ["A fishing net", "A network of infected computers controlled remotely", "A social network", "A security tool"],
        ga: ["Líon iascaireachta", "Líonra ríomhairí ionfhabhtaithe atá faoi rialú i bhfad i gcéin", "Líonra sóisialta", "Uirlis slándála"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 44,
      question: {
        en: "What is a macro virus?",
        ga: "Cad é macravíreas?"
      },
      options: {
        en: ["A large virus", "A virus embedded in document macros", "A photography tool", "A microscope"],
        ga: ["Víreas mór", "Víreas leabaithe i macraí cáipéise", "Uirlis grianghrafadóireachta", "Micreascóp"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 45,
      question: {
        en: "What is fileless malware?",
        ga: "Cad é bogearraí mailíseacha gan comhad?"
      },
      options: {
        en: ["Malware stored in files", "Malware that operates in memory without files", "Deleted malware", "Compressed malware"],
        ga: ["Bogearraí mailíseacha stóráilte i gcomhaid", "Bogearraí mailíseacha a fheidhmíonn i gcuimhne gan chomhaid", "Bogearraí mailíseacha scriosta", "Bogearraí mailíseacha comhbhrúite"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 46,
      question: {
        en: "How can you protect against malware?",
        ga: "Conas is féidir leat cosaint a dhéanamh in aghaidh bogearraí mailíseacha?"
      },
      options: {
        en: ["Disable all security", "Use antivirus software and keep systems updated", "Open all attachments", "Share passwords"],
        ga: ["Díchumasaigh gach slándáil", "Úsáid bogearraí frithvíreas agus coinnigh córais cothrom le dáta", "Oscail gach ceangaltán", "Roinn pasfhocail"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 47,
      question: {
        en: "What is a polymorphic virus?",
        ga: "Cad é víreas polaimorfach?"
      },
      options: {
        en: ["A colorful virus", "A virus that changes its code to avoid detection", "A slow virus", "A harmless virus"],
        ga: ["Víreas ildaite", "Víreas a athraíonn a chód chun brath a sheachaint", "Víreas mall", "Víreas neamhdhíobhálach"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 48,
      question: {
        en: "What is cryptojacking?",
        ga: "Cad é cripte-ghoid?"
      },
      options: {
        en: ["Encrypting files for safety", "Unauthorized use of computer resources to mine cryptocurrency", "Hacking encrypted data", "Creating crypto wallets"],
        ga: ["Comhaid a chriptiú ar mhaithe le sábháilteacht", "Úsáid neamhúdaraithe ar acmhainní ríomhaire chun criptea-airgeadra a mhianadóireacht", "Sonraí criptithe a hack", "Sparáin chripte a chruthú"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 49,
      question: {
        en: "What is scareware?",
        ga: "Cad é scanrúbhogearraí?"
      },
      options: {
        en: ["Horror games", "Fake security software that tricks users into purchasing it", "Antivirus software", "Educational software"],
        ga: ["Cluichí uafáis", "Bogearraí slándála bréagacha a mheallann úsáideoirí chun é a cheannach", "Bogearraí frithvíreas", "Bogearraí oideachais"]
      },
      correct: 1,
      category: "malware"
    },
    {
      id: 50,
      question: {
        en: "What should you do if you suspect your computer is infected with malware?",
        ga: "Cad ba chóir duit a dhéanamh má shíleann tú go bhfuil do ríomhaire ionfhabhtaithe le bogearraí mailíseacha?"
      },
      options: {
        en: ["Ignore it", "Run antivirus scan and disconnect from network", "Share files immediately", "Install more software"],
        ga: ["Déan neamhaird air", "Rith scanadh frithvíreas agus dínascadh ón líonra", "Roinn comhaid láithreach", "Suiteáil tuilleadh bogearraí"]
      },
      correct: 1,
      category: "malware"
    }
  ];

  const shuffleQuestions = (qs: Question[]) => {
    return qs.map((q) => {
      const indices = q.options.en.map((_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      return {
        ...q,
        options: {
          en: indices.map((i) => q.options.en[i]),
          ga: indices.map((i) => q.options.ga[i]),
        },
        correct: indices.indexOf(q.correct),
      };
    });
  };

  const [questions, setQuestions] = useState(() => shuffleQuestions(baseQuestions));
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
    setQuestions(shuffleQuestions(baseQuestions));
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
      crimes: 'bg-red-100 text-red-800',
      malware: 'bg-yellow-100 text-yellow-800'
    };
    return colors[category];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-yellow-50 p-6">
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

            <div className="bg-red-50 border border-red-100 rounded-lg p-6 mb-6">
              <button
                onClick={() => setShowConcepts(!showConcepts)}
                className="flex items-center justify-between w-full text-left"
              >
                <h2 className="text-xl font-bold text-red-900 flex items-center gap-2">
                  <span className="text-2xl">🛡️</span>
                  {t.keyConcepts}
                </h2>
                {showConcepts ? <ChevronUp className="text-red-600" /> : <ChevronDown className="text-red-600" />}
              </button>

              {showConcepts && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {(Object.entries(t.concepts) as [string, string][]).map(([key, desc]) => (
                    <div key={key} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-red-400">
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
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Cybersecurity Categories:</h2>

              {/* Crimes Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                    {t.crimes}
                  </span>
                  <span className="text-sm text-gray-600">{t.crimesDesc}</span>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-red-200">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-48 h-32 bg-red-100 rounded-lg flex items-center justify-center">
                        <span className="text-4xl">🔒</span>
                      </div>
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-sm text-gray-700">
                        {language === 'en'
                          ? 'Cyber crimes are illegal activities conducted through the internet or computer networks. These include hacking (unauthorized access to systems), phishing (tricking users into revealing information), identity theft, online fraud, cyberbullying, cyberstalking, and various forms of social engineering. Understanding these threats is crucial for online safety.'
                          : 'Is gníomhaíochtaí mídhleathach iad coireanna cibearshlándála a dhéantar tríd an idirlíon nó líonraí ríomhaireachta. Áiríonn siad seo hacáil (rochtain neamhúdaraithe ar chórais), fíoscaireacht (úsáideoirí a mhealladh chun faisnéis a nochtadh), goid céannachta, calaois ar líne, cibearbhulaíocht, cibear-stalcaireacht, agus cineálacha éagsúla innealtóireachta sóisialta. Tá sé ríthábhachtach na bagairtí seo a thuiscint le haghaidh sábháilteachta ar líne.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Malware Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                    {t.malware}
                  </span>
                  <span className="text-sm text-gray-600">{t.malwareDesc}</span>
                </div>
                <div className="bg-white p-4 rounded-lg border-2 border-yellow-200">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-48 h-32 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <span className="text-4xl">⚠️</span>
                      </div>
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-sm text-gray-700">
                        {language === 'en'
                          ? 'Malware (malicious software) includes various types of harmful programs designed to damage, disrupt, or gain unauthorized access to computer systems. Common types include viruses (self-replicating code), worms (standalone spreading malware), trojans (disguised threats), ransomware (data encryption for payment), spyware (secret monitoring), adware (unwanted advertisements), and rootkits (hidden privileged access).'
                          : 'Áiríonn bogearraí mailíseacha (bogearraí mailíseacha) cineálacha éagsúla clár díobhálacha atá deartha chun damáiste a dhéanamh, cur isteach a dhéanamh, nó rochtain neamhúdaraithe a fháil ar chórais ríomhaireachta. Áiríonn cineálacha coitianta víris (cód féin-mhacasamhlaithe), péisteanna (bogearraí mailíseacha scaipthe neamhspleácha), trojans (bagairtí i gcomhriocht), fuascailt-bhogearraí (criptiú sonraí le haghaidh íocaíochta), spíbhogearraí (monatóireacht rúnda), fógrabhogearraí (fógraí nach bhfuil ag teastáil), agus rootkits (rochtain phribhléideach fholaithe).'}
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
                      className="w-full py-8 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-red-400 hover:text-red-600 hover:bg-red-50 transition-all flex flex-col items-center gap-2 group"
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
                            className="w-4 h-4 text-red-600"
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

export default CybersecurityQuiz;
