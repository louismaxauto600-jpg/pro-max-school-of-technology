(()=>{
"use strict";

const $=id=>document.getElementById(id);

/* PRO-MAX SCHOOL OF TECHNOLOGY */
/* BSS1815 PRO-MAX DMP */

const keys="home about programs centers admission heroBadge tagline heroDesc explore statPrograms statLanguages statOnline statAI aboutTitle aboutSubtitle aboutText aboutText2 mission missionText vision visionText objective objectiveText programTitle programSubtitle centerTitle centerSubtitle aiDescription ai1 ai2 ai3 ai4 aiButton admissionTitle admissionText chooseProgram footerText quickLinks rights discover centerButton centerStatus close".split(" ");

const rows={

ht:[
"AKÈY",
"LEKÒL LA",
"PWOGRAM",
"SANT DIJITAL",
"ENSKRIPSYON",
"LEKÒL ENFÒMATIK 100% ANLIY",
"ENFÒMATIK • INOVASYON • ENTÈLIJANS ATIFISYÈL",
"Dekouvri yon nouvo jenerasyon edikasyon dijital. Devlope konpetans ou nan enfòmatik, teknoloji ak entèlijans atifisyèl avèk PRO-MAX ACADÉMIE.",
"DEKOUVRI PWOGRAM YO",
"PWOGRAM FÒMASYON",
"LANG SOU PLATFÒM NAN",
"FÒMASYON ANLIY",
"ASISTANS ENTÈLIJAN",
"Yon nouvo vizyon pou edikasyon",
"Fòmasyon dijital pou prepare jenerasyon demen an.",
"Yon lekòl enfòmatik ki fèt pou bay tout moun opòtinite aprann teknoloji, soti nan nivo debitan rive nan konpetans avanse.",
"Lekòl la fè pati PRO-MAX ACADÉMIE, nan ekosistèm BSS1815 PRO-MAX DMP. Objektif li se mete edikasyon dijital ak inovasyon nan sèvis kominote a.",
"MISYON NOU",
"Rann konesans teknolojik aksesib pou tout moun.",
"VIZYON NOU",
"Prepare pwofesyonèl pou ekonomi dijital demen an.",
"OBJEKTIF NOU",
"Konbine teyori, pratik, inovasyon ak AI.",
"8 pwogram fòmasyon",
"Chwazi domèn ou vle aprann nan epi dekouvri kontni chak pwogram.",
"Sant dijital lekòl la",
"Dekouvri sèvis ak zouti edikatif ki prevwa pou akonpaye etidyan yo.",
"Yon asistans edikatif entèlijan ki prevwa pou ede etidyan konprann leson, pratike enfòmatik ak devlope konpetans yo.",
"ASISTANS AKADEMIK",
"KOREKSYON KÒD",
"EGZÈSIS PRATIK",
"ASISTANS PLIZYÈ LANG",
"AKSÈ AI CENTER SANTRAL",
"Prepare avni ou nan teknoloji",
"Dekouvri pwogram fòmasyon ou vle suiv la. Sant enskripsyon lekòl la an preparasyon.",
"CHWAZI YON PWOGRAM",
"Yon lekòl PRO-MAX ACADÉMIE, entegre nan vizyon BSS1815 PRO-MAX DMP.",
"LYEN RAPID",
"Tout dwa rezève.",
"DEKOUVRI PWOGRAM NAN",
"DEKOUVRI SANT LAN",
"Sant dijital sa a an preparasyon. Aksè etidyan ap disponib apre entegrasyon sistèm nan.",
"Fèmen"
],

fr:[
"ACCUEIL",
"L'ÉCOLE",
"PROGRAMMES",
"CENTRES DIGITAUX",
"INSCRIPTION",
"ÉCOLE D'INFORMATIQUE 100% EN LIGNE",
"INFORMATIQUE • INNOVATION • INTELLIGENCE ARTIFICIELLE",
"Découvrez une nouvelle génération d'éducation numérique. Développez vos compétences en informatique, technologie et intelligence artificielle avec PRO-MAX ACADÉMIE.",
"DÉCOUVRIR LES PROGRAMMES",
"PROGRAMMES DE FORMATION",
"LANGUES DE LA PLATEFORME",
"FORMATION EN LIGNE",
"ASSISTANCE INTELLIGENTE",
"Une nouvelle vision de l'éducation",
"Une formation numérique pour préparer la génération de demain.",
"Une école d'informatique conçue pour offrir à tous la possibilité d'apprendre la technologie, du niveau débutant aux compétences avancées.",
"L'école fait partie de PRO-MAX ACADÉMIE, dans l'écosystème BSS1815 PRO-MAX DMP. Son objectif est de mettre l'éducation numérique et l'innovation au service de la communauté.",
"NOTRE MISSION",
"Rendre les connaissances technologiques accessibles à tous.",
"NOTRE VISION",
"Préparer les professionnels à l'économie numérique de demain.",
"NOTRE OBJECTIF",
"Combiner théorie, pratique, innovation et IA.",
"8 programmes de formation",
"Choisissez votre domaine et découvrez le contenu de chaque programme.",
"Les centres digitaux de l'école",
"Découvrez les services et outils éducatifs prévus pour accompagner les étudiants.",
"Une assistance pédagogique intelligente destinée à aider les étudiants à comprendre les cours, pratiquer l'informatique et développer leurs compétences.",
"ASSISTANCE ACADÉMIQUE",
"CORRECTION DE CODE",
"EXERCICES PRATIQUES",
"ASSISTANCE MULTILINGUE",
"ACCÉDER AU CENTRE IA CENTRAL",
"Préparez votre avenir technologique",
"Découvrez votre programme de formation. Le centre d'inscription de l'école est en préparation.",
"CHOISIR UN PROGRAMME",
"Une école de PRO-MAX ACADÉMIE intégrée à la vision BSS1815 PRO-MAX DMP.",
"LIENS RAPIDES",
"Tous droits réservés.",
"DÉCOUVRIR LE PROGRAMME",
"DÉCOUVRIR LE CENTRE",
"Ce centre digital est en préparation. L'accès étudiant sera disponible après l'intégration du système.",
"Fermer"
],

en:[
"HOME",
"ABOUT",
"PROGRAMS",
"DIGITAL CENTERS",
"ADMISSIONS",
"100% ONLINE COMPUTER SCHOOL",
"COMPUTING • INNOVATION • ARTIFICIAL INTELLIGENCE",
"Discover a new generation of digital education. Develop your skills in computing, technology and artificial intelligence with PRO-MAX ACADÉMIE.",
"EXPLORE PROGRAMS",
"TRAINING PROGRAMS",
"PLATFORM LANGUAGES",
"ONLINE LEARNING",
"INTELLIGENT ASSISTANCE",
"A new vision for education",
"Digital education for the next generation.",
"A computer school designed to make technology education accessible to everyone, from beginner to advanced levels.",
"The school is part of PRO-MAX ACADÉMIE within the BSS1815 PRO-MAX DMP ecosystem, bringing digital education and innovation to the community.",
"OUR MISSION",
"Make technology knowledge accessible to everyone.",
"OUR VISION",
"Prepare professionals for tomorrow's digital economy.",
"OUR OBJECTIVE",
"Combine theory, practice, innovation and AI.",
"8 training programs",
"Choose your field and discover the content of each program.",
"School digital centers",
"Explore the planned educational tools and services designed to support students.",
"Intelligent educational assistance designed to help students understand lessons, practice computing and develop their skills.",
"ACADEMIC ASSISTANCE",
"CODE REVIEW",
"PRACTICAL EXERCISES",
"MULTILINGUAL ASSISTANCE",
"ACCESS CENTRAL AI CENTER",
"Prepare your future in technology",
"Explore your training program. The school's registration center is under development.",
"CHOOSE A PROGRAM",
"A school of PRO-MAX ACADÉMIE, integrated into the BSS1815 PRO-MAX DMP vision.",
"QUICK LINKS",
"All rights reserved.",
"EXPLORE PROGRAM",
"EXPLORE CENTER",
"This digital center is under development. Student access will become available after system integration.",
"Close"
],

es:[
"INICIO",
"LA ESCUELA",
"PROGRAMAS",
"CENTROS DIGITALES",
"INSCRIPCIÓN",
"ESCUELA DE INFORMÁTICA 100% EN LÍNEA",
"INFORMÁTICA • INNOVACIÓN • INTELIGENCIA ARTIFICIAL",
"Descubre una nueva generación de educación digital. Desarrolla tus habilidades en informática, tecnología e inteligencia artificial con PRO-MAX ACADÉMIE.",
"EXPLORAR PROGRAMAS",
"PROGRAMAS DE FORMACIÓN",
"IDIOMAS DE LA PLATAFORMA",
"FORMACIÓN EN LÍNEA",
"ASISTENCIA INTELIGENTE",
"Una nueva visión de la educación",
"Educación digital para preparar a la próxima generación.",
"Una escuela de informática diseñada para facilitar el aprendizaje tecnológico desde el nivel inicial hasta el avanzado.",
"La escuela forma parte de PRO-MAX ACADÉMIE dentro del ecosistema BSS1815 PRO-MAX DMP, al servicio de la educación digital y la comunidad.",
"NUESTRA MISIÓN",
"Hacer accesible el conocimiento tecnológico para todos.",
"NUESTRA VISIÓN",
"Preparar profesionales para la economía digital del futuro.",
"NUESTRO OBJETIVO",
"Combinar teoría, práctica, innovación e IA.",
"8 programas de formación",
"Elige tu especialidad y descubre el contenido de cada programa.",
"Centros digitales de la escuela",
"Descubre las herramientas y servicios educativos previstos para apoyar a los estudiantes.",
"Asistencia educativa inteligente diseñada para ayudar a los estudiantes a comprender las lecciones, practicar informática y desarrollar sus habilidades.",
"ASISTENCIA ACADÉMICA",
"REVISIÓN DE CÓDIGO",
"EJERCICIOS PRÁCTICOS",
"ASISTENCIA MULTILINGÜE",
"ACCEDER AL CENTRO IA CENTRAL",
"Prepara tu futuro en tecnología",
"Explora tu programa de formación. El centro de inscripción está en desarrollo.",
"ELEGIR UN PROGRAMA",
"Una escuela de PRO-MAX ACADÉMIE integrada en la visión BSS1815 PRO-MAX DMP.",
"ENLACES RÁPIDOS",
"Todos los derechos reservados.",
"EXPLORAR PROGRAMA",
"EXPLORAR CENTRO",
"Este centro digital está en desarrollo. El acceso estudiantil estará disponible después de la integración del sistema.",
"Cerrar"
]

};

const languages=Object.keys(rows);

const translations=Object.fromEntries(
languages.map(l=>[
l,
Object.fromEntries(
keys.map((k,i)=>[k,rows[l][i]])
)
])
);

/* 8 TRAINING PROGRAMS */

const programs=[

[
"computer",
["Enfòmatik fondamantal","Aprann itilize òdinatè ak zouti dijital nan lavi chak jou."],
["Informatique fondamentale","Apprenez à utiliser un ordinateur et les outils numériques."],
["Computer Fundamentals","Learn to use computers and everyday digital tools."],
["Informática fundamental","Aprende a utilizar computadoras y herramientas digitales."]
],

[
"office",
["Biwotik ak pwodiktivite","Metrize zouti travay biwo ak jesyon dokiman."],
["Bureautique et productivité","Maîtrisez les outils de bureau et la gestion documentaire."],
["Office and Productivity","Master office software and document management."],
["Ofimática y productividad","Domina las herramientas de oficina y gestión documental."]
],

[
"code",
["Pwogramasyon ak Web","Aprann ekri kòd, kreye sit entènèt ak aplikasyon."],
["Programmation et Web","Apprenez à coder et à créer des sites et applications."],
["Programming and Web","Learn coding and build websites and applications."],
["Programación y Web","Aprende a programar y crear sitios y aplicaciones."]
],

[
"ai",
["Entèlijans atifisyèl","Aprann itilize AI pou inovasyon ak pwodiktivite."],
["Intelligence artificielle","Exploitez l'IA pour l'innovation et la productivité."],
["Artificial Intelligence","Explore AI for innovation and productivity."],
["Inteligencia artificial","Utiliza la IA para la innovación y productividad."]
],

[
"shield",
["Sibèsekirite","Aprann pwoteje sistèm, kont ak enfòmasyon dijital."],
["Cybersécurité","Apprenez à protéger les systèmes, comptes et données."],
["Cybersecurity","Learn to protect systems, accounts and digital information."],
["Ciberseguridad","Aprende a proteger sistemas, cuentas y datos digitales."]
],

[
"tools",
["Antretyen enfòmatik","Aprann dyagnostike ak rezoud pwoblèm òdinatè."],
["Maintenance informatique","Apprenez à diagnostiquer et résoudre les problèmes informatiques."],
["Computer Maintenance","Learn to diagnose and resolve computer problems."],
["Mantenimiento informático","Aprende a diagnosticar y resolver problemas informáticos."]
],

[
"cloud",
["Rezo ak Cloud Computing","Dekouvri rezo, serveurs ak enfrastrikti Cloud."],
["Réseaux et Cloud Computing","Découvrez les réseaux, serveurs et infrastructures Cloud."],
["Networking and Cloud","Explore networks, servers and cloud infrastructure."],
["Redes y Cloud Computing","Descubre redes, servidores e infraestructura Cloud."]
],

[
"design",
["Design grafik ak miltimedya","Kreye logo, flyer, videyo ak kontni dijital."],
["Design graphique et multimédia","Créez des logos, flyers, vidéos et contenus numériques."],
["Graphic Design and Multimedia","Create logos, flyers, videos and digital content."],
["Diseño gráfico y multimedia","Crea logotipos, flyers, vídeos y contenido digital."]
]

];

/* DIGITAL CENTERS */

const centers=[

[
"REGISTRATION CENTER","user",
"Sant enskripsyon ak admisyon etidyan.",
"Centre d'inscription et d'admission des étudiants.",
"Student registration and admissions center.",
"Centro de inscripción y admisión estudiantil."
],

[
"STUDENT PORTAL","user",
"Espas pèsonèl pou aksè nan fòmasyon ak dosye etidyan.",
"Espace personnel pour les cours et dossiers étudiants.",
"Personal access to courses and student records.",
"Acceso personal a cursos y expedientes estudiantiles."
],

[
"STUDENT DASHBOARD","dashboard",
"Swiv pwogrè, rezilta ak aktivite akademik.",
"Suivi des progrès, résultats et activités académiques.",
"Track progress, results and academic activities.",
"Seguimiento del progreso y resultados académicos."
],

[
"VIRTUAL CLASSROOM","computer",
"Sal klas vityèl pou leson ak fòmasyon anliy.",
"Salle virtuelle pour les cours et formations en ligne.",
"Virtual classroom for online lessons and training.",
"Aula virtual para clases y formación en línea."
],

[
"PRACTICAL LAB","code",
"Laboratwa pou egzèsis enfòmatik ak pwojè pratik.",
"Laboratoire pour les exercices et projets informatiques.",
"Laboratory for computing exercises and practical projects.",
"Laboratorio de ejercicios y proyectos informáticos."
],

[
"DIGITAL LIBRARY","book",
"Resous edikatif, dokiman ak referans teknolojik.",
"Ressources éducatives, documents et références.",
"Educational resources, documents and technology references.",
"Recursos educativos, documentos y referencias."
],

[
"EXAM CENTER","exam",
"Sant egzamen, quiz ak evalyasyon akademik.",
"Centre d'examens, quiz et évaluations académiques.",
"Examinations, quizzes and academic assessments.",
"Centro de exámenes y evaluaciones académicas."
],

[
"CERTIFICATE CENTER","certificate",
"Sant sètifika finisman fòmasyon lekòl la.",
"Centre des certificats de fin de formation.",
"School course completion certificate center.",
"Centro de certificados de finalización de cursos."
],

[
"ADMIN DASHBOARD","dashboard",
"Jesyon administrasyon ak aktivite lekòl la.",
"Gestion administrative et activités de l'école.",
"School administration and activity management.",
"Administración de la escuela y sus actividades."
]

];

/* INTERFACE ICONS */

const icons={

computer:'<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5M7 21h10"/>',

office:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',

code:'<path d="m8 5-7 7 7 7M16 5l7 7-7 7M14 3l-4 18"/>',

ai:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/><circle cx="12" cy="12" r="3"/>',

shield:'<path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6z"/><path d="m8 12 3 3 5-6"/>',

tools:'<path d="m14 6 4-4 4 4-4 4M13 7l4 4L7 21l-4-4z"/><path d="m3 3 7 7M3 3l4 1-3 3z"/>',

cloud:'<path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5 5 0 0 1 0 11z"/><path d="M12 11v10m-3-3 3 3 3-3"/>',

design:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-5 4 4 3-5 5 6"/>',

user:'<circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>',

dashboard:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',

book:'<path d="M12 5C8 2 4 2 2 3v16c4-1 7 0 10 2 3-2 6-3 10-2V3c-2-1-6-1-10 2zM12 5v16"/>',

exam:'<rect x="4" y="3" width="16" height="19" rx="2"/><path d="m7 8 2 2 3-4M14 9h3M7 15h10M7 18h10"/>',

certificate:'<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M7 7h10M7 10h6"/><circle cx="16" cy="15" r="3"/><path d="m14 17-1 5 3-2 3 2-1-5"/>'

};

const svgIcon=name=>`

<svg viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
stroke-width="1.7"
stroke-linecap="round"
stroke-linejoin="round"
aria-hidden="true">

${icons[name]}

</svg>

`;

/* APPLICATION STATE */

let lang="ht";
let activeCenter=null;

const t=k=>translations[lang][k]||k;

const modal=$("infoModal");
const nav=$("navigation");
const menu=$("menuToggle");

/* RENDER PROGRAMS AND CENTERS */

function render(){

const i=languages.indexOf(lang);

$("programsGrid").innerHTML=programs.map((p,n)=>{

const num=String(n+1).padStart(2,"0");

const [title,desc]=p[i+1];

return `

<article class="program-card">

<div class="program-top">

<div class="program-icon">
${svgIcon(p[0])}
</div>

<span class="program-number">
${num}
</span>

</div>

<h3>${title}</h3>

<p>${desc}</p>

<a class="btn btn-outline btn-small"
href="course-${num}.html">

${t("discover")}

</a>

</article>

`;

}).join("");

$("centersGrid").innerHTML=centers.map((c,n)=>`

<article class="center-card">

<div class="center-icon">
${svgIcon(c[1])}
</div>

<h3>${c[0]}</h3>

<p>${c[i+2]}</p>

<button type="button"
class="btn btn-outline btn-small"
data-center="${n}">

${t("centerButton")}

</button>

</article>

`).join("");

if(modal.open&&activeCenter!==null){

updateModal();

}

}

/* DIGITAL CENTER INFORMATION */

function updateModal(){

const c=centers[activeCenter];

if(!c)return;

$("modalTitle").textContent=c[0];

$("modalContent").replaceChildren();

for(const s of [

c[languages.indexOf(lang)+2],

t("centerStatus")

]){

const p=document.createElement("p");

p.textContent=s;

$("modalContent").append(p);

}

}

function closeModal(){

if(modal.open){

modal.close();

}

activeCenter=null;

}

$("centersGrid").addEventListener("click",e=>{

const b=e.target.closest("[data-center]");

if(!b)return;

activeCenter=Number(b.dataset.center);

updateModal();

if(!modal.open){

modal.showModal();

}

});

$("closeModal").addEventListener(
"click",
closeModal
);

$("modalAction").addEventListener(
"click",
closeModal
);

modal.addEventListener("close",()=>{

activeCenter=null;

});

modal.addEventListener("click",e=>{

if(e.target!==modal)return;

const r=modal.getBoundingClientRect();

if(

e.clientX<r.left||

e.clientX>r.right||

e.clientY<r.top||

e.clientY>r.bottom

){

closeModal();

}

});

/* ACTIVE LANGUAGE SYSTEM */

function setLanguage(l){

if(!languages.includes(l))return;

lang=l;

document.documentElement.lang=l;

document.querySelectorAll("[data-i18n]")
.forEach(el=>{

el.textContent=t(el.dataset.i18n);

});

document.querySelectorAll(".lang-btn")
.forEach(b=>{

const on=b.dataset.lang===l;

b.classList.toggle("active",on);

b.setAttribute(
"aria-pressed",
String(on)
);

});

$("closeModal").setAttribute(
"aria-label",
t("close")
);

try{

localStorage.setItem(
"promax-technology-language",
l
);

}catch(e){}

render();

}

document.querySelectorAll(".lang-btn")
.forEach(b=>{

b.addEventListener("click",()=>{

setLanguage(b.dataset.lang);

});

});

/* RESPONSIVE MENU */

function closeMenu(){

nav.classList.remove("open");

menu.setAttribute(
"aria-expanded",
"false"
);

menu.textContent="☰";

}

menu.addEventListener("click",()=>{

const on=nav.classList.toggle("open");

menu.setAttribute(
"aria-expanded",
String(on)
);

menu.textContent=on?"×":"☰";

});

nav.querySelectorAll("a").forEach(a=>{

a.addEventListener(
"click",
closeMenu
);

});

document.addEventListener("keydown",e=>{

if(e.key==="Escape"){

closeMenu();

}

});

window.addEventListener("resize",()=>{

if(window.innerWidth>1200){

closeMenu();

}

});

/* INITIALIZATION */

$("year").textContent=new Date().getFullYear();

let saved="ht";

try{

saved=localStorage.getItem(
"promax-technology-language"
)||"ht";

}catch(e){}

setLanguage(
languages.includes(saved)?saved:"ht"
);

})();

/*
END JAVASCRIPT.JS

PRO-MAX SCHOOL OF TECHNOLOGY
PRO-MAX ACADÉMIE
BSS1815 PRO-MAX DMP

BATI POU JODI A, PARE POU DEMEN.
DEVAN DEVAN NÈT.
*/
