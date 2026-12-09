
"use strict";

/* =========================================
   PRO-MAX SCHOOL OF TECHNOLOGY
   PRO-MAX ACADÉMIE
   BSS1815 PRO-MAX DMP
   JAVASCRIPT.JS
========================================= */

/* =========================================
   01 — LANGUAGE SYSTEM
   KRE | FRA | ENG | ESP
========================================= */

const translations = {

  ht:{
    home:"AKÈY",
    about:"LEKÒL LA",
    programs:"PWOGRAM",
    centers:"SANT DIJITAL",
    admission:"ENSKRIPSYON",
    heroBadge:"LEKÒL ENFÒMATIK 100% ANLIY",
    tagline:"ENFÒMATIK • INOVASYON • ENTÈLIJANS ATIFISYÈL",
    heroDesc:"Dekouvri yon nouvo jenerasyon edikasyon dijital. Devlope konpetans ou nan enfòmatik, teknoloji ak entèlijans atifisyèl avèk PRO-MAX ACADÉMIE.",
    explore:"DEKOUVRI PWOGRAM YO",
    statPrograms:"PWOGRAM FÒMASYON",
    statLanguages:"LANG SOU PLATFÒM NAN",
    statOnline:"FÒMASYON ANLIY",
    statAI:"ASISTANS ENTÈLIJAN",
    aboutTitle:"Yon nouvo vizyon pou edikasyon",
    aboutSubtitle:"Fòmasyon dijital pou prepare jenerasyon demen an.",
    aboutText:"Yon lekòl enfòmatik ki fèt pou bay tout moun opòtinite aprann teknoloji, soti nan nivo debitan rive nan konpetans avanse.",
    aboutText2:"Lekòl la fè pati PRO-MAX ACADÉMIE, nan ekosistèm BSS1815 PRO-MAX DMP. Objektif li se mete edikasyon dijital ak inovasyon nan sèvis kominote a.",
    mission:"MISYON NOU",
    missionText:"Rann konesans teknolojik aksesib pou tout moun.",
    vision:"VIZYON NOU",
    visionText:"Prepare pwofesyonèl pou ekonomi dijital demen an.",
    objective:"OBJEKTIF NOU",
    objectiveText:"Konbine teyori, pratik, inovasyon ak AI.",
    programTitle:"8 pwogram fòmasyon",
    programSubtitle:"Chwazi domèn ou vle aprann nan epi dekouvri kontni chak pwogram.",
    centerTitle:"Sant dijital lekòl la",
    centerSubtitle:"Dekouvri sèvis ak zouti edikatif ki prevwa pou akonpaye etidyan yo.",
    aiDescription:"Yon asistans edikatif entèlijan ki prevwa pou ede etidyan konprann leson, pratike enfòmatik ak devlope konpetans yo.",
    ai1:"ASISTANS AKADEMIK",
    ai2:"KOREKSYON KÒD",
    ai3:"EGZÈSIS PRATIK",
    ai4:"ASISTANS PLIZYÈ LANG",
    aiButton:"AKSÈ AI CENTER SANTRAL",
    admissionTitle:"Prepare avni ou nan teknoloji",
    admissionText:"Dekouvri pwogram fòmasyon ou vle suiv la. Sant enskripsyon lekòl la an preparasyon.",
    chooseProgram:"CHWAZI YON PWOGRAM",
    footerText:"Yon lekòl PRO-MAX ACADÉMIE, entegre nan vizyon BSS1815 PRO-MAX DMP.",
    quickLinks:"LYEN RAPID",
    rights:"Tout dwa rezève.",
    discover:"DEKOUVRI PWOGRAM NAN",
    centerButton:"DEKOUVRI SANT LAN",
    curriculum:"Kontni fòmasyon ki prevwa:",
    preparation:"Pwogram sa a an preparasyon.",
    centerStatus:"Sant dijital sa a an preparasyon. Aksè etidyan ap disponib apre entegrasyon sistèm nan.",
    close:"Fèmen"
  },

  fr:{
    home:"ACCUEIL",
    about:"L'ÉCOLE",
    programs:"PROGRAMMES",
    centers:"CENTRES DIGITAUX",
    admission:"INSCRIPTION",
    heroBadge:"ÉCOLE D'INFORMATIQUE 100% EN LIGNE",
    tagline:"INFORMATIQUE • INNOVATION • INTELLIGENCE ARTIFICIELLE",
    heroDesc:"Découvrez une nouvelle génération d'éducation numérique. Développez vos compétences en informatique, technologie et intelligence artificielle avec PRO-MAX ACADÉMIE.",
    explore:"DÉCOUVRIR LES PROGRAMMES",
    statPrograms:"PROGRAMMES DE FORMATION",
    statLanguages:"LANGUES DE LA PLATEFORME",
    statOnline:"FORMATION EN LIGNE",
    statAI:"ASSISTANCE INTELLIGENTE",
    aboutTitle:"Une nouvelle vision de l'éducation",
    aboutSubtitle:"Une formation numérique pour préparer la génération de demain.",
    aboutText:"Une école d'informatique conçue pour offrir à tous la possibilité d'apprendre la technologie, du niveau débutant aux compétences avancées.",
    aboutText2:"L'école fait partie de PRO-MAX ACADÉMIE, dans l'écosystème BSS1815 PRO-MAX DMP. Son objectif est de mettre l'éducation numérique et l'innovation au service de la communauté.",
    mission:"NOTRE MISSION",
    missionText:"Rendre les connaissances technologiques accessibles à tous.",
    vision:"NOTRE VISION",
    visionText:"Préparer les professionnels à l'économie numérique de demain.",
    objective:"NOTRE OBJECTIF",
    objectiveText:"Combiner théorie, pratique, innovation et IA.",
    programTitle:"8 programmes de formation",
    programSubtitle:"Choisissez votre domaine et découvrez le contenu de chaque programme.",
    centerTitle:"Les centres digitaux de l'école",
    centerSubtitle:"Découvrez les services et outils éducatifs prévus pour accompagner les étudiants.",
    aiDescription:"Une assistance pédagogique intelligente destinée à aider les étudiants à comprendre les cours, pratiquer l'informatique et développer leurs compétences.",
    ai1:"ASSISTANCE ACADÉMIQUE",
    ai2:"CORRECTION DE CODE",
    ai3:"EXERCICES PRATIQUES",
    ai4:"ASSISTANCE MULTILINGUE",
    aiButton:"ACCÉDER AU CENTRE IA CENTRAL",
    admissionTitle:"Préparez votre avenir technologique",
    admissionText:"Découvrez votre programme de formation. Le centre d'inscription de l'école est en préparation.",
    chooseProgram:"CHOISIR UN PROGRAMME",
    footerText:"Une école de PRO-MAX ACADÉMIE intégrée à la vision BSS1815 PRO-MAX DMP.",
    quickLinks:"LIENS RAPIDES",
    rights:"Tous droits réservés.",
    discover:"DÉCOUVRIR LE PROGRAMME",
    centerButton:"DÉCOUVRIR LE CENTRE",
    curriculum:"Contenu de formation prévu :",
    preparation:"Ce programme est en préparation.",
    centerStatus:"Ce centre digital est en préparation. L'accès étudiant sera disponible après l'intégration du système.",
    close:"Fermer"
  },

  en:{
    home:"HOME",
    about:"ABOUT",
    programs:"PROGRAMS",
    centers:"DIGITAL CENTERS",
    admission:"ADMISSIONS",
    heroBadge:"100% ONLINE COMPUTER SCHOOL",
    tagline:"COMPUTING • INNOVATION • ARTIFICIAL INTELLIGENCE",
    heroDesc:"Discover a new generation of digital education. Develop your skills in computing, technology and artificial intelligence with PRO-MAX ACADÉMIE.",
    explore:"EXPLORE PROGRAMS",
    statPrograms:"TRAINING PROGRAMS",
    statLanguages:"PLATFORM LANGUAGES",
    statOnline:"ONLINE LEARNING",
    statAI:"INTELLIGENT ASSISTANCE",
    aboutTitle:"A new vision for education",
    aboutSubtitle:"Digital education for the next generation.",
    aboutText:"A computer school designed to make technology education accessible to everyone, from beginner to advanced levels.",
    aboutText2:"The school is part of PRO-MAX ACADÉMIE within the BSS1815 PRO-MAX DMP ecosystem, bringing digital education and innovation to the community.",
    mission:"OUR MISSION",
    missionText:"Make technology knowledge accessible to everyone.",
    vision:"OUR VISION",
    visionText:"Prepare professionals for tomorrow's digital economy.",
    objective:"OUR OBJECTIVE",
    objectiveText:"Combine theory, practice, innovation and AI.",
    programTitle:"8 training programs",
    programSubtitle:"Choose your field and discover the content of each program.",
    centerTitle:"School digital centers",
    centerSubtitle:"Explore the planned educational tools and services designed to support students.",
    aiDescription:"Intelligent educational assistance designed to help students understand lessons, practice computing and develop their skills.",
    ai1:"ACADEMIC ASSISTANCE",
    ai2:"CODE REVIEW",
    ai3:"PRACTICAL EXERCISES",
    ai4:"MULTILINGUAL ASSISTANCE",
    aiButton:"ACCESS CENTRAL AI CENTER",
    admissionTitle:"Prepare your future in technology",
    admissionText:"Explore your training program. The school's registration center is under development.",
    chooseProgram:"CHOOSE A PROGRAM",
    footerText:"A school of PRO-MAX ACADÉMIE, integrated into the BSS1815 PRO-MAX DMP vision.",
    quickLinks:"QUICK LINKS",
    rights:"All rights reserved.",
    discover:"EXPLORE PROGRAM",
    centerButton:"EXPLORE CENTER",
    curriculum:"Planned curriculum:",
    preparation:"This program is under development.",
    centerStatus:"This digital center is under development. Student access will become available after system integration.",
    close:"Close"
  },

  es:{
    home:"INICIO",
    about:"LA ESCUELA",
    programs:"PROGRAMAS",
    centers:"CENTROS DIGITALES",
    admission:"INSCRIPCIÓN",
    heroBadge:"ESCUELA DE INFORMÁTICA 100% EN LÍNEA",
    tagline:"INFORMÁTICA • INNOVACIÓN • INTELIGENCIA ARTIFICIAL",
    heroDesc:"Descubre una nueva generación de educación digital. Desarrolla tus habilidades en informática, tecnología e inteligencia artificial con PRO-MAX ACADÉMIE.",
    explore:"EXPLORAR PROGRAMAS",
    statPrograms:"PROGRAMAS DE FORMACIÓN",
    statLanguages:"IDIOMAS DE LA PLATAFORMA",
    statOnline:"FORMACIÓN EN LÍNEA",
    statAI:"ASISTENCIA INTELIGENTE",
    aboutTitle:"Una nueva visión de la educación",
    aboutSubtitle:"Educación digital para preparar a la próxima generación.",
    aboutText:"Una escuela de informática diseñada para facilitar el aprendizaje tecnológico desde el nivel inicial hasta el avanzado.",
    aboutText2:"La escuela forma parte de PRO-MAX ACADÉMIE dentro del ecosistema BSS1815 PRO-MAX DMP, al servicio de la educación digital y la comunidad.",
    mission:"NUESTRA MISIÓN",
    missionText:"Hacer accesible el conocimiento tecnológico para todos.",
    vision:"NUESTRA VISIÓN",
    visionText:"Preparar profesionales para la economía digital del futuro.",
    objective:"NUESTRO OBJETIVO",
    objectiveText:"Combinar teoría, práctica, innovación e IA.",
    programTitle:"8 programas de formación",
    programSubtitle:"Elige tu especialidad y descubre el contenido de cada programa.",
    centerTitle:"Centros digitales de la escuela",
    centerSubtitle:"Descubre las herramientas y servicios educativos previstos para apoyar a los estudiantes.",
    aiDescription:"Asistencia educativa inteligente diseñada para ayudar a los estudiantes a comprender las lecciones, practicar informática y desarrollar sus habilidades.",
    ai1:"ASISTENCIA ACADÉMICA",
    ai2:"REVISIÓN DE CÓDIGO",
    ai3:"EJERCICIOS PRÁCTICOS",
    ai4:"ASISTENCIA MULTILINGÜE",
    aiButton:"ACCEDER AL CENTRO IA CENTRAL",
    admissionTitle:"Prepara tu futuro en tecnología",
    admissionText:"Explora tu programa de formación. El centro de inscripción está en desarrollo.",
    chooseProgram:"ELEGIR UN PROGRAMA",
    footerText:"Una escuela de PRO-MAX ACADÉMIE integrada en la visión BSS1815 PRO-MAX DMP.",
    quickLinks:"ENLACES RÁPIDOS",
    rights:"Todos los derechos reservados.",
    discover:"EXPLORAR PROGRAMA",
    centerButton:"EXPLORAR CENTRO",
    curriculum:"Contenido de formación previsto:",
    preparation:"Este programa está en desarrollo.",
    centerStatus:"Este centro digital está en desarrollo. El acceso estudiantil estará disponible después de la integración del sistema.",
    close:"Cerrar"
  }

};

/* =========================================
   02 — TECHNOLOGY ICONS
========================================= */

const icons = {

  computer:
    '<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5M7 21h10"/>',

  office:
    '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',

  code:
    '<path d="m8 5-7 7 7 7M16 5l7 7-7 7M14 3l-4 18"/>',

  ai:
    '<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/><circle cx="12" cy="12" r="3"/>',

  shield:
    '<path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6z"/><path d="m8 12 3 3 5-6"/>',

  tools:
    '<path d="m14 6 4-4 4 4-4 4M13 7l4 4L7 21l-4-4z"/><path d="m3 3 7 7M3 3l4 1-3 3z"/>',

  cloud:
    '<path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5 5 0 0 1 0 11z"/><path d="M12 11v10m-3-3 3 3 3-3"/>',

  design:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-5 4 4 3-5 5 6"/>',

  user:
    '<circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>',

  dashboard:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',

  book:
    '<path d="M12 5C8 2 4 2 2 3v16c4-1 7 0 10 2 3-2 6-3 10-2V3c-2-1-6-1-10 2zM12 5v16"/>',

  exam:
    '<rect x="4" y="3" width="16" height="19" rx="2"/><path d="m7 8 2 2 3-4M14 9h3M7 15h10M7 18h10"/>',

  certificate:
    '<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M7 7h10M7 10h6"/><circle cx="16" cy="15" r="3"/><path d="m14 17-1 5 3-2 3 2-1-5"/>'

};

function svgIcon(name){

  return '<svg viewBox="0 0 24 24" fill="none" ' +
         'stroke="currentColor" stroke-width="1.7" ' +
         'stroke-linecap="round" stroke-linejoin="round" ' +
         'aria-hidden="true">' +
         (icons[name] || icons.computer) +
         '</svg>';

}

/* =========================================
   03 — EIGHT TRAINING PROGRAMS
========================================= */

const programs = [

  /* PROGRAM 01 */

  {
    id:"fundamentals",
    icon:"computer",

    ht:[
      "Enfòmatik fondamantal",
      "Aprann itilize òdinatè ak zouti dijital nan lavi chak jou.",
      [
        "Entwodiksyon nan enfòmatik",
        "Windows ak macOS",
        "Jesyon fichye ak dosye",
        "Entènèt ak imèl",
        "Sekirite dijital debaz",
        "Egzèsis pratik"
      ]
    ],

    fr:[
      "Informatique fondamentale",
      "Apprenez à utiliser un ordinateur et les outils numériques.",
      [
        "Introduction à l'informatique",
        "Windows et macOS",
        "Gestion des fichiers",
        "Internet et e-mail",
        "Sécurité numérique de base",
        "Exercices pratiques"
      ]
    ],

    en:[
      "Computer Fundamentals",
      "Learn to use computers and everyday digital tools.",
      [
        "Introduction to computing",
        "Windows and macOS",
        "File management",
        "Internet and email",
        "Basic digital security",
        "Practical exercises"
      ]
    ],

    es:[
      "Informática fundamental",
      "Aprende a utilizar computadoras y herramientas digitales.",
      [
        "Introducción a la informática",
        "Windows y macOS",
        "Gestión de archivos",
        "Internet y correo electrónico",
        "Seguridad digital básica",
        "Ejercicios prácticos"
      ]
    ]
  },

  /* PROGRAM 02 */

  {
    id:"office",
    icon:"office",

    ht:[
      "Biwotik ak pwodiktivite",
      "Metrize zouti travay biwo ak jesyon dokiman.",
      [
        "Microsoft Word",
        "Microsoft Excel",
        "Microsoft PowerPoint",
        "Google Docs",
        "Google Sheets",
        "Pwojè biwo pratik"
      ]
    ],

    fr:[
      "Bureautique et productivité",
      "Maîtrisez les outils de bureau et la gestion documentaire.",
      [
        "Microsoft Word",
        "Microsoft Excel",
        "Microsoft PowerPoint",
        "Google Docs",
        "Google Sheets",
        "Projet bureautique"
      ]
    ],

    en:[
      "Office and Productivity",
      "Master office software and document management.",
      [
        "Microsoft Word",
        "Microsoft Excel",
        "Microsoft PowerPoint",
        "Google Docs",
        "Google Sheets",
        "Practical office project"
      ]
    ],

    es:[
      "Ofimática y productividad",
      "Domina las herramientas de oficina y gestión documental.",
      [
        "Microsoft Word",
        "Microsoft Excel",
        "Microsoft PowerPoint",
        "Google Docs",
        "Google Sheets",
        "Proyecto práctico"
      ]
    ]
  },

  /* PROGRAM 03 */

  {
    id:"programming",
    icon:"code",

    ht:[
      "Pwogramasyon ak Web",
      "Aprann ekri kòd, kreye sit entènèt ak aplikasyon.",
      [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "Git ak GitHub",
        "Pwojè devlopman Web"
      ]
    ],

    fr:[
      "Programmation et Web",
      "Apprenez à coder et à créer des sites et applications.",
      [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "Git et GitHub",
        "Projet de développement Web"
      ]
    ],

    en:[
      "Programming and Web",
      "Learn coding and build websites and applications.",
      [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "Git and GitHub",
        "Web development project"
      ]
    ],

    es:[
      "Programación y Web",
      "Aprende a programar y crear sitios y aplicaciones.",
      [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "Git y GitHub",
        "Proyecto de desarrollo Web"
      ]
    ]
  },

  /* PROGRAM 04 */

  {
    id:"artificial-intelligence",
    icon:"ai",

    ht:[
      "Entèlijans atifisyèl",
      "Aprann itilize AI pou inovasyon ak pwodiktivite.",
      [
        "Fondasyon AI",
        "ChatGPT ak Gemini",
        "Prompt Engineering",
        "Automatisation",
        "AI Agents",
        "Itilizasyon AI responsab"
      ]
    ],

    fr:[
      "Intelligence artificielle",
      "Exploitez l'IA pour l'innovation et la productivité.",
      [
        "Fondements de l'IA",
        "ChatGPT et Gemini",
        "Prompt Engineering",
        "Automatisation",
        "Agents IA",
        "Utilisation responsable de l'IA"
      ]
    ],

    en:[
      "Artificial Intelligence",
      "Explore AI for innovation and productivity.",
      [
        "AI fundamentals",
        "ChatGPT and Gemini",
        "Prompt Engineering",
        "Automation",
        "AI Agents",
        "Responsible AI"
      ]
    ],

    es:[
      "Inteligencia artificial",
      "Utiliza la IA para la innovación y productividad.",
      [
        "Fundamentos de IA",
        "ChatGPT y Gemini",
        "Prompt Engineering",
        "Automatización",
        "Agentes IA",
        "Uso responsable de IA"
      ]
    ]
  },

  /* PROGRAM 05 */

  {
    id:"cybersecurity",
    icon:"shield",

    ht:[
      "Sibèsekirite",
      "Aprann pwoteje sistèm, kont ak enfòmasyon dijital.",
      [
        "Fondasyon sibèsekirite",
        "Pwoteksyon modpas",
        "Sekirite rezo",
        "Prevansyon phishing",
        "Pwoteksyon done",
        "Laboratwa sekirite otorize"
      ]
    ],

    fr:[
      "Cybersécurité",
      "Apprenez à protéger les systèmes, comptes et données.",
      [
        "Fondements de la cybersécurité",
        "Protection des mots de passe",
        "Sécurité réseau",
        "Prévention du phishing",
        "Protection des données",
        "Laboratoire de sécurité autorisé"
      ]
    ],

    en:[
      "Cybersecurity",
      "Learn to protect systems, accounts and digital information.",
      [
        "Cybersecurity fundamentals",
        "Password security",
        "Network security",
        "Phishing prevention",
        "Data protection",
        "Authorized security lab"
      ]
    ],

    es:[
      "Ciberseguridad",
      "Aprende a proteger sistemas, cuentas y datos digitales.",
      [
        "Fundamentos de ciberseguridad",
        "Protección de contraseñas",
        "Seguridad de redes",
        "Prevención de phishing",
        "Protección de datos",
        "Laboratorio de seguridad autorizado"
      ]
    ]
  },

  /* PROGRAM 06 */

  {
    id:"maintenance",
    icon:"tools",

    ht:[
      "Antretyen enfòmatik",
      "Aprann dyagnostike ak rezoud pwoblèm òdinatè.",
      [
        "Konpozan òdinatè",
        "Hardware",
        "Software",
        "Enstalasyon sistèm",
        "Dyagnostik teknik",
        "Antretyen prevantif"
      ]
    ],

    fr:[
      "Maintenance informatique",
      "Apprenez à diagnostiquer et résoudre les problèmes informatiques.",
      [
        "Composants informatiques",
        "Matériel",
        "Logiciels",
        "Installation de systèmes",
        "Diagnostic technique",
        "Maintenance préventive"
      ]
    ],

    en:[
      "Computer Maintenance",
      "Learn to diagnose and resolve computer problems.",
      [
        "Computer components",
        "Hardware",
        "Software",
        "System installation",
        "Technical troubleshooting",
        "Preventive maintenance"
      ]
    ],

    es:[
      "Mantenimiento informático",
      "Aprende a diagnosticar y resolver problemas informáticos.",
      [
        "Componentes informáticos",
        "Hardware",
        "Software",
        "Instalación de sistemas",
        "Diagnóstico técnico",
        "Mantenimiento preventivo"
      ]
    ]
  },

  /* PROGRAM 07 */

  {
    id:"networking",
    icon:"cloud",

    ht:[
      "Rezo ak Cloud Computing",
      "Dekouvri rezo, serveurs ak enfrastrikti Cloud.",
      [
        "Fondasyon rezo",
        "TCP/IP",
        "Wi-Fi",
        "Serveurs",
        "Cloud Computing",
        "Administrasyon rezo debaz"
      ]
    ],

    fr:[
      "Réseaux et Cloud Computing",
      "Découvrez les réseaux, serveurs et infrastructures Cloud.",
      [
        "Fondements des réseaux",
        "TCP/IP",
        "Wi-Fi",
        "Serveurs",
        "Cloud Computing",
        "Administration réseau de base"
      ]
    ],

    en:[
      "Networking and Cloud",
      "Explore networks, servers and cloud infrastructure.",
      [
        "Networking fundamentals",
        "TCP/IP",
        "Wi-Fi",
        "Servers",
        "Cloud Computing",
        "Basic network administration"
      ]
    ],

    es:[
      "Redes y Cloud Computing",
      "Descubre redes, servidores e infraestructura Cloud.",
      [
        "Fundamentos de redes",
        "TCP/IP",
        "Wi-Fi",
        "Servidores",
        "Cloud Computing",
        "Administración básica de redes"
      ]
    ]
  },

  /* PROGRAM 08 */

  {
    id:"multimedia",
    icon:"design",

    ht:[
      "Design grafik ak miltimedya",
      "Kreye logo, flyer, videyo ak kontni dijital.",
      [
        "Fondasyon design",
        "Tipografi ak koulè",
        "Kreyasyon logo",
        "Design flyer",
        "Montaj videyo",
        "Pwojè miltimedya"
      ]
    ],

    fr:[
      "Design graphique et multimédia",
      "Créez des logos, flyers, vidéos et contenus numériques.",
      [
        "Fondements du design",
        "Typographie et couleurs",
        "Création de logos",
        "Design de flyers",
        "Montage vidéo",
        "Projet multimédia"
      ]
    ],

    en:[
      "Graphic Design and Multimedia",
      "Create logos, flyers, videos and digital content.",
      [
        "Design fundamentals",
        "Typography and color",
        "Logo creation",
        "Flyer design",
        "Video editing",
        "Multimedia project"
      ]
    ],

    es:[
      "Diseño gráfico y multimedia",
      "Crea logotipos, flyers, vídeos y contenido digital.",
      [
        "Fundamentos del diseño",
        "Tipografía y color",
        "Creación de logotipos",
        "Diseño de flyers",
        "Edición de vídeo",
        "Proyecto multimedia"
      ]
    ]
  }

];

/* =========================================
   04 — DIGITAL CENTERS
========================================= */

const centers = [

  {
    name:"REGISTRATION CENTER",
    icon:"user",
    ht:"Sant enskripsyon ak admisyon etidyan.",
    fr:"Centre d'inscription et d'admission des étudiants.",
    en:"Student registration and admissions center.",
    es:"Centro de inscripción y admisión estudiantil."
  },

  {
    name:"STUDENT PORTAL",
    icon:"user",
    ht:"Espas pèsonèl pou aksè nan fòmasyon ak dosye etidyan.",
    fr:"Espace personnel pour les cours et dossiers étudiants.",
    en:"Personal access to courses and student records.",
    es:"Acceso personal a cursos y expedientes estudiantiles."
  },

  {
    name:"STUDENT DASHBOARD",
    icon:"dashboard",
    ht:"Swiv pwogrè, rezilta ak aktivite akademik.",
    fr:"Suivi des progrès, résultats et activités académiques.",
    en:"Track progress, results and academic activities.",
    es:"Seguimiento del progreso y resultados académicos."
  },

  {
    name:"VIRTUAL CLASSROOM",
    icon:"computer",
    ht:"Sal klas vityèl pou leson ak fòmasyon anliy.",
    fr:"Salle virtuelle pour les cours et formations en ligne.",
    en:"Virtual classroom for online lessons and training.",
    es:"Aula virtual para clases y formación en línea."
  },

  {
    name:"PRACTICAL LAB",
    icon:"code",
    ht:"Laboratwa pou egzèsis enfòmatik ak pwojè pratik.",
    fr:"Laboratoire pour les exercices et projets informatiques.",
    en:"Laboratory for computing exercises and practical projects.",
    es:"Laboratorio de ejercicios y proyectos informáticos."
  },

  {
    name:"DIGITAL LIBRARY",
    icon:"book",
    ht:"Resous edikatif, dokiman ak referans teknolojik.",
    fr:"Ressources éducatives, documents et références.",
    en:"Educational resources, documents and technology references.",
    es:"Recursos educativos, documentos y referencias."
  },

  {
    name:"EXAM CENTER",
    icon:"exam",
    ht:"Sant egzamen, quiz ak evalyasyon akademik.",
    fr:"Centre d'examens, quiz et évaluations académiques.",
    en:"Examinations, quizzes and academic assessments.",
    es:"Centro de exámenes y evaluaciones académicas."
  },

  {
    name:"CERTIFICATE CENTER",
    icon:"certificate",
    ht:"Sant sètifika finisman fòmasyon lekòl la.",
    fr:"Centre des certificats de fin de formation.",
    en:"School course completion certificate center.",
    es:"Centro de certificados de finalización de cursos."
  },

  {
    name:"ADMIN DASHBOARD",
    icon:"dashboard",
    ht:"Jesyon administrasyon ak aktivite lekòl la.",
    fr:"Gestion administrative et activités de l'école.",
    en:"School administration and activity management.",
    es:"Administración y gestión de actividades escolares."
  }

];

/* =========================================
   05 — APPLICATION STATE
========================================= */

let currentLang = "ht";
let activeModal = null;

const modal = document.getElementById("infoModal");

const modalTitle =
  document.getElementById("modalTitle");

const modalContent =
  document.getElementById("modalContent");

const menuToggle =
  document.getElementById("menuToggle");

const navigation =
  document.getElementById("navigation");

document.getElementById("year").textContent =
  new Date().getFullYear();

function t(key){

  return translations[currentLang][key] ||
         translations.ht[key] ||
         key;

}

/* =========================================
   06 — RENDER TRAINING PROGRAMS
========================================= */

function renderPrograms(){

  const grid =
    document.getElementById("programsGrid");

  grid.innerHTML = programs.map((program,index)=>{

    const data = program[currentLang];

    return `

      <article class="program-card">

        <div class="program-top">

          <div class="program-icon">
            ${svgIcon(program.icon)}
          </div>

          <span class="program-number">
            ${String(index+1).padStart(2,"0")}
          </span>

        </div>

        <h3>${data[0]}</h3>

        <p>${data[1]}</p>

        <button type="button"
                class="btn btn-outline btn-small"
                data-program="${index}">

          ${t("discover")}

        </button>

      </article>

    `;

  }).join("");

}

/* =========================================
   07 — RENDER DIGITAL CENTERS
========================================= */

function renderCenters(){

  const grid =
    document.getElementById("centersGrid");

  grid.innerHTML = centers.map((center,index)=>`

    <article class="center-card">

      <div class="center-icon">

        ${svgIcon(center.icon)}

      </div>

      <h3>${center.name}</h3>

      <p>${center[currentLang]}</p>

      <button type="button"
              class="btn btn-outline btn-small"
              data-center="${index}">

        ${t("centerButton")}

      </button>

    </article>

  `).join("");

}

/* =========================================
   08 — INFORMATION MODAL
========================================= */

function updateModal(){

  if(!activeModal) return;

  if(activeModal.type === "program"){

    const program =
      programs[activeModal.index];

    if(!program) return;

    const data = program[currentLang];

    modalTitle.textContent = data[0];

    modalContent.innerHTML = `

      <p>${data[1]}</p>

      <p style="margin-top:20px">

        <strong>${t("curriculum")}</strong>

      </p>

      <ul>

        ${data[2].map(
          lesson=>`<li>${lesson}</li>`
        ).join("")}

      </ul>

      <p>${t("preparation")}</p>

    `;

  }

  if(activeModal.type === "center"){

    const center =
      centers[activeModal.index];

    if(!center) return;

    modalTitle.textContent = center.name;

    modalContent.innerHTML = `

      <p>${center[currentLang]}</p>

      <p style="margin-top:20px">

        ${t("centerStatus")}

      </p>

    `;

  }

}

function openInformation(type,index){

  activeModal = {type,index};

  updateModal();

  if(!modal.open){

    modal.showModal();

  }

}

function closeInformation(){

  if(modal.open){

    modal.close();

  }

  activeModal = null;

}

/* =========================================
   09 — ACTIVE PROGRAM BUTTONS
========================================= */

document.getElementById("programsGrid")
  .addEventListener("click",event=>{

    const button =
      event.target.closest("[data-program]");

    if(button){

      openInformation(
        "program",
        Number(button.dataset.program)
      );

    }

  });

/* =========================================
   10 — ACTIVE CENTER BUTTONS
========================================= */

document.getElementById("centersGrid")
  .addEventListener("click",event=>{

    const button =
      event.target.closest("[data-center]");

    if(button){

      openInformation(
        "center",
        Number(button.dataset.center)
      );

    }

  });

document.getElementById("closeModal")
  .addEventListener("click",closeInformation);

document.getElementById("modalAction")
  .addEventListener("click",closeInformation);

modal.addEventListener("close",()=>{

  activeModal = null;

});

modal.addEventListener("click",event=>{

  if(event.target !== modal) return;

  const rect = modal.getBoundingClientRect();

  if(
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  ){

    closeInformation();

  }

});

/* =========================================
   11 — MULTILINGUAL LANGUAGE SWITCHER
========================================= */

function setLanguage(lang){

  if(!Object.prototype.hasOwnProperty.call(
    translations,lang
  )) return;

  currentLang = lang;

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]")
    .forEach(element=>{

      element.textContent = t(
        element.dataset.i18n
      );

    });

  document.querySelectorAll(".lang-btn")
    .forEach(button=>{

      const isActive =
        button.dataset.lang === lang;

      button.classList.toggle(
        "active",
        isActive
      );

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

  document.getElementById("closeModal")
    .setAttribute("aria-label",t("close"));

  renderPrograms();

  renderCenters();

  if(modal.open){

    updateModal();

  }

  try{

    localStorage.setItem(
      "promax-technology-language",
      lang
    );

  }catch(error){

    /* Continue without browser storage. */

  }

}

document.querySelectorAll(".lang-btn")
  .forEach(button=>{

    button.addEventListener("click",()=>{

      setLanguage(button.dataset.lang);

    });

  });

/* =========================================
   12 — MOBILE NAVIGATION
========================================= */

function closeMenu(){

  navigation.classList.remove("open");

  menuToggle.setAttribute(
    "aria-expanded",
    "false"
  );

  menuToggle.textContent = "\u2630";

}

menuToggle.addEventListener("click",()=>{

  const opened =
    navigation.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(opened)
  );

  menuToggle.textContent =
    opened ? "\u00D7" : "\u2630";

});

navigation.querySelectorAll("a")
  .forEach(link=>{

    link.addEventListener(
      "click",
      closeMenu
    );

  });

document.addEventListener("keydown",event=>{

  if(event.key === "Escape"){

    closeMenu();

  }

});

window.addEventListener("resize",()=>{

  if(window.innerWidth > 1200){

    closeMenu();

  }

});

/* =========================================
   13 — INITIALIZATION
========================================= */

let savedLanguage = "ht";

try{

  savedLanguage =
    localStorage.getItem(
      "promax-technology-language"
    ) || "ht";

}catch(error){

  savedLanguage = "ht";

}

setLanguage(

  Object.prototype.hasOwnProperty.call(
    translations,
    savedLanguage
  ) ? savedLanguage : "ht"

);

/* =========================================
   END — JAVASCRIPT.JS

   PRO-MAX SCHOOL OF TECHNOLOGY
   PRO-MAX ACADÉMIE
   BSS1815 PRO-MAX DMP

   BATI POU JODI A, PARE POU DEMEN.
   DEVAN DEVAN NÈT.
========================================= */
