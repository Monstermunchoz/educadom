{
/* ---- À personnaliser ---- */
const CONFIG={prenom:"Sophie",nom:"Houriez",zone:"Bagnols-sur-Cèze, Pont-Saint-Esprit, Orange, Nord Vaucluse et Gard rhodanien",tel:"06 00 00 00 00",mail:"contact@exemple.fr",siret:"SIRET à compléter",adresse:"Adresse professionnelle à compléter",tauxLiberal:50,tauxCesu:40,mdpPro:"demo",mdpClient:"demo"};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const today=new Date();today.setHours(0,0,0,0);
const fd=s=>parse(s).toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
const fdl=s=>parse(s).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const eur=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const uid=()=>Math.random().toString(36).slice(2,9);
const stamp=()=>{const d=new Date();return iso(d)+' '+pad(d.getHours())+':'+pad(d.getMinutes())};
const fstamp=s=>{const[d,t]=s.split(' ');return (d===iso(new Date())?"aujourd'hui":fd(d))+(t?' à '+t.replace(':','h'):'')};
const fullName=()=>(CONFIG.prenom+' '+CONFIG.nom).trim();

/* config into page */
$$('.cf-name').forEach(e=>e.textContent=e.closest('.side')?CONFIG.prenom:fullName());
$$('.cf-full').forEach(e=>e.textContent=fullName());
$$('.cf-zone').forEach(e=>e.textContent=CONFIG.zone);
$$('.cf-tel').forEach(e=>e.textContent=CONFIG.tel);
$$('.cf-mail').forEach(e=>e.textContent=CONFIG.mail);
$('#yr').textContent=today.getFullYear();

/* ---- Données de démonstration ---- */
const KEY='educ-site-demo-v2';
function seed(){
 const D=n=>iso(addD(today,n));
 const monday=addD(today,-((today.getDay()+6)%7));
 const W=n=>iso(addD(monday,n));
 const c=[
  {id:'c1',nom:'Famille Martin',benef:'Léo, 9 ans',email:'martin@exemple.fr',tel:'06 11 22 33 44',adresse:'12 rue des Lilas',mode:'liberal'},
  {id:'c2',nom:'M. Bernard Petit',benef:'Lui-même, 42 ans',email:'b.petit@exemple.fr',tel:'06 55 66 77 88',adresse:'3 allée du Moulin',mode:'cesu'},
  {id:'c3',nom:'Famille Rousseau',benef:'Inès, 15 ans',email:'rousseau@exemple.fr',tel:'07 12 34 56 78',adresse:'8 place de l\'Église',mode:'cesu'}
 ];
 const r=[
  {id:uid(),c:'c1',d:W(0),h:'16:30',dur:2,o:'Routine du soir, devoirs'},
  {id:uid(),c:'c2',d:W(1),h:'09:30',dur:3,o:'Rendez-vous CAF puis courses'},
  {id:uid(),c:'c3',d:W(2),h:'14:00',dur:2,o:'Atelier autonomie transports'},
  {id:uid(),c:'c1',d:W(3),h:'16:30',dur:2,o:'Routine du soir'},
  {id:uid(),c:'c2',d:W(4),h:'10:00',dur:2,o:'Dossier MDPH, renouvellement'},
  {id:uid(),c:'c3',d:W(5),h:'10:00',dur:3,o:'Sortie piscine'},
  {id:uid(),c:'c1',d:W(7),h:'16:30',dur:2,o:'Routine du soir'},
  {id:uid(),c:'c2',d:W(8),h:'09:30',dur:2,o:'Médecin traitant'},
  {id:uid(),c:'c1',d:W(-7),h:'16:30',dur:2,o:'Routine du soir'},
  {id:uid(),c:'c2',d:W(-6),h:'09:30',dur:3,o:'Banque et courrier'}
 ];
 const pm=new Date(today.getFullYear(),today.getMonth()-1,1);
 const pml=pm.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
 const f=[
  {id:uid(),num:today.getFullYear()+'-014',c:'c1',d:D(-14),periode:pml,lignes:[{t:'Accompagnement éducatif à domicile',q:16,p:50}],type:'facture',statut:'payee'},
  {id:uid(),num:'CESU-'+today.getFullYear()+'-009',c:'c2',d:D(-13),periode:pml,lignes:[{t:'Accompagnement et démarches administratives',q:20,p:40}],type:'cesu',statut:'declaree'},
  {id:uid(),num:'CESU-'+today.getFullYear()+'-010',c:'c3',d:D(-13),periode:pml,lignes:[{t:'Accompagnement à l\'autonomie',q:12,p:40}],type:'cesu',statut:'attente'}
 ];
 const m=[
  {id:uid(),c:'c1',de:'client',t:'Bonjour, Léo a très bien dormi après la séance de mardi. Est-ce qu\'on peut décaler jeudi à 17h ?',d:D(-2)+' 19:12',lu:true},
  {id:uid(),c:'c1',de:'pro',t:'Bonsoir, oui sans problème, je note 17h jeudi. Bonne soirée à vous deux.',d:D(-2)+' 20:03',lu:true},
  {id:uid(),c:'c2',de:'client',t:'J\'ai reçu un courrier de la MDPH, je vous le montre lundi ?',d:D(-1)+' 11:40',lu:false},
  {id:uid(),c:'c3',de:'pro',t:'Le relevé d\'heures du mois dernier est disponible dans votre espace. N\'oubliez pas de le déclarer sur le site CESU.',d:D(-13)+' 18:20',lu:true}
 ];
 const q=[
  {id:uid(),d:D(0)+' 08:14',nom:'Claire Dumont',email:'claire.d@exemple.fr',tel:'06 98 76 54 32',mode:'cesu',statut:'nouvelle',
   msg:'Mon fils est autiste, en attente de place en SESSAD depuis un an. Les fins de journée sont très difficiles, surtout le retour de l\'école et le moment du bain. J\'aimerais aussi de l\'aide pour comprendre le dossier de renouvellement MDPH.',
   x:{lien:'Parent',rappel:['Midi','Soir'],bPrenom:'Hugo',bAge:'7',situation:['Autisme (TSA)'],mdph:'Oui',protection:'Aucune',vie:'En famille',commune:'Commune de démonstration',pros:'Orthophoniste le mercredi',aide:['Vie quotidienne à domicile','Démarches administratives','Répit des aidants'],demarches:'Renouvellement MDPH',freq:'Plusieurs fois par semaine',heures:'4',jours:['Lun','Jeu'],creneaux:['Fin de journée'],debut:'Dès que possible',aides:['AEEH'],source:'MDPH ou service social'}},
  {id:uid(),d:D(-1)+' 21:47',nom:'Jean-Marc Lefèvre',email:'jm.lefevre@exemple.fr',tel:'06 45 12 78 90',mode:'?',statut:'nouvelle',
   msg:'Ma sœur vit seule depuis le décès de notre mère. Elle se débrouille au quotidien mais les courriers s\'accumulent et elle a reçu une relance des impôts. Elle est d\'accord pour être aidée.',
   x:{lien:'Frère, sœur ou autre proche',rappel:['Soir'],bPrenom:'Sandrine',bAge:'38',situation:['Handicap mental'],mdph:'Oui',protection:'Curatelle',vie:'Seul ou seule',commune:'Commune de démonstration',pros:'',aide:['Démarches administratives','Autonomie'],demarches:'Impôts, CAF, classement du courrier',freq:'Une fois par semaine',heures:'2',jours:['Mar','Mer'],creneaux:['Matin'],debut:'Dans le mois',aides:['AAH'],source:'Recherche internet'}},
  {id:uid(),d:D(-5)+' 10:05',nom:'Nadia Benali',email:'nadia.b@exemple.fr',tel:'07 77 88 99 00',mode:'liberal',statut:'contactee',
   msg:'Je me déplace en fauteuil et j\'aurais besoin d\'aide pour mes rendez-vous médicaux, environ une fois par mois.',
   x:{lien:'La personne elle-même',rappel:['Matin'],bPrenom:'Nadia',bAge:'51',situation:['Handicap moteur'],mdph:'Oui',protection:'Aucune',vie:'Seul ou seule',commune:'Commune de démonstration',pros:'Infirmière à domicile',aide:['Rendez-vous médicaux','Sorties, courses, transports'],demarches:'',freq:'Ponctuelle',heures:'',jours:['Lun','Mar','Mer','Jeu','Ven'],creneaux:['Matin','Après-midi'],debut:'Dans le mois',aides:['PCH'],source:'Bouche-à-oreille'}}
 ];
 return {clients:c,rdv:r,factures:f,msgs:m,demandes:q,seq:15,seqC:11};
}
let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.clients)S=seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const cl=id=>S.clients.find(c=>c.id===id)||{nom:'Client supprimé',benef:'',mode:'liberal'};

let toastT;
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2200)};

/* ---- Session ---- */
let sess={pro:false,client:null};
try{sess=JSON.parse(sessionStorage.getItem('educ-sess'))||sess}catch(e){}
const saveSess=()=>{try{sessionStorage.setItem('educ-sess',JSON.stringify(sess))}catch(e){}};

/* ---- Routage ---- */
const views=['site','mentions','login','pro','client'];
const show=v=>{views.forEach(x=>$('#v-'+x).hidden=x!==v);document.body.dataset.v=v};
let loginFor='pro';
function route(){
 const h=location.hash.slice(1);
 if(h==='pro'){ if(sess.pro){show('pro');loadDash().then(()=>DASH.pro())}else{loginFor='pro';showLogin()} window.scrollTo(0,0);return}
 if(h==='client'){ if(sess.client){show('client');loadDash().then(()=>DASH.client())}else{loginFor='client';showLogin()} window.scrollTo(0,0);return}
 if(h==='mentions'){show('mentions');window.scrollTo(0,0);return}
 const wasHidden=$('#v-site').hidden;
 show('site');
 if(wasHidden){const t=h&&document.getElementById(h);t?t.scrollIntoView():window.scrollTo(0,0)}
}
function showLogin(){
 show('login');
 const isC=loginFor==='client';
 $('#l-title').textContent=isC?'Espace client':'Espace professionnel';
 $('#l-sub').textContent=isC?'Compte de démonstration : identifiant « demo@educadom.fr », mot de passe « demo ».':'Aperçu de démonstration : le mot de passe est « '+CONFIG.mdpPro+' ».';
 $('#l-client').hidden=!isC;

 $('#l-pw').value='';$('#l-err').hidden=true;
}
$('#f-login').addEventListener('submit',e=>{
 e.preventDefault();
 const pw=$('#l-pw').value.trim();
 if(loginFor==='pro'){if(pw!==CONFIG.mdpPro){$('#l-err').hidden=false;return}sess.pro=true}
 else{if(pw!==CONFIG.mdpClient||$('#l-mail').value.trim().toLowerCase()!=='demo@educadom.fr'){$('#l-err').hidden=false;return}sess.client='c1'}
 saveSess();route();
});
window.addEventListener('hashchange',route);

/* ---- Formulaire public ---- */
const FC=$('#f-contact'),steps=[...FC.querySelectorAll('fieldset')];let st=0;
function goStep(n){st=n;steps.forEach((f,i)=>f.hidden=i!==n);
 $('#f-bar').style.width=((n+1)/steps.length*100)+'%';
 $$('.stepper li').forEach((l,i)=>l.classList.toggle('on',i<=n));
 $('#f-stepn').textContent='Étape '+(n+1)+' sur '+steps.length+' : '+steps[n].dataset.step;
 $('#f-prev').hidden=n===0;$('#f-next').hidden=n===steps.length-1;$('#f-send').hidden=n!==steps.length-1;$('#f-err').hidden=true}
function okStep(){let ok=true;steps[st].querySelectorAll('[required]').forEach(i=>{
 const bad=i.type==='checkbox'?!i.checked:i.type==='email'?!/\S+@\S+\.\S+/.test(i.value):!i.value.trim();
 i.classList.toggle('bad',bad);if(bad)ok=false});$('#f-err').hidden=ok;return ok}
const mob=()=>matchMedia('(max-width:700px)').matches;
const top0=()=>{if(mob())FC.scrollTo({top:0,behavior:'smooth'});else FC.scrollIntoView({behavior:'smooth',block:'start'})};
$('#f-next').addEventListener('click',()=>{if(okStep()){goStep(st+1);top0()}});
$('#f-prev').addEventListener('click',()=>{goStep(st-1);top0()});
{const open=()=>{document.body.classList.add('sheet');setTimeout(()=>FC.querySelector('input:checked,input')?.focus({preventScroll:true}),450)},close=()=>document.body.classList.remove('sheet');
 $$('[data-sheet]').forEach(b=>b.addEventListener('click',open));
 $$('[data-close-sheet]').forEach(b=>b.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.addEventListener('click',e=>{const a=e.target.closest('a[href="#contact"]');if(a&&mob()&&!$('#v-site').hidden){e.preventDefault();open()}});}
goStep(0);
FC.addEventListener('submit',e=>{
 e.preventDefault();if(!okStep())return;
 const fd=new FormData(FC),g=k=>(fd.get(k)||'').toString().trim(),ga=k=>fd.getAll(k).map(String);
 const x={};['pour','lien','bPrenom','bAge','mdph','protection','vie','commune','pros','demarches','freq','heures','debut','source'].forEach(k=>x[k]=g(k));
 ['rappel','situation','aide','jours','creneaux','aides'].forEach(k=>x[k]=ga(k));
 S.demandes.unshift({id:uid(),d:stamp(),nom:g('prenom')+' '+g('nom'),email:g('email'),tel:g('tel'),mode:g('mode'),msg:g('message'),statut:'nouvelle',x});
 save();FC.reset();goStep(0);$('#f-ok').hidden=false;
 steps.forEach(f=>f.hidden=true);$('.fnav').hidden=true;$('#f-stepn').textContent='Demande envoyée';$('#f-bar').style.width='100%';
});

/* ---- Espaces pro et client : chargés à la demande ---- */
window.EDU={CONFIG,esc,pad,iso,parse,addD,today,fd,fdl,eur,uid,stamp,fstamp,fullName,toast,
 get S(){return S},save,cl,sess:()=>sess,
 logout(){sess={pro:false,client:null};saveSess();location.hash='accueil'}};
let dashP;
const loadDash=()=>dashP||(dashP=Promise.all([
 new Promise((r,j)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='dash.css?v=6';l.onload=r;l.onerror=j;document.head.appendChild(l)}),
 new Promise((r,j)=>{const x=document.createElement('script');x.src='dash.js?v=6';x.onload=r;x.onerror=j;document.head.appendChild(x)})]));
{const t=$('.top'),b=$('.burger');b.addEventListener('click',()=>{const o=t.classList.toggle('open');document.body.classList.toggle('menu',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
 $$('#mnav a').forEach(a=>a.addEventListener('click',()=>{t.classList.remove('open');document.body.classList.remove('menu');b.setAttribute('aria-expanded','false')}))}
route();
{const t=$('.top');const f=()=>t.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',f,{passive:true});f()}
try{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 [...document.querySelectorAll('.grid3,.tags')].forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=(i*90)+'ms'));
 $$('.bcard,.svc,.about .ph,.about .txt,.pc,.faq details,.quote figure').forEach(el=>{el.classList.add('rv');io.observe(el)});
 const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}}),{threshold:.3});
 $$('.steps,.hv').forEach(el=>io2.observe(el))}catch(e){$$('.steps,.hv').forEach(el=>el.classList.add('in'))}
{const m=$('#mcta'),h=$('.hero');let past=false,n=0;const seen=new WeakMap();
 const u=()=>m.classList.toggle('on',past&&n===0&&!$('#v-site').hidden);
 try{new IntersectionObserver(([e])=>{past=!e.isIntersecting&&e.boundingClientRect.top<0;u()}).observe(h);
  const io=new IntersectionObserver(es=>{es.forEach(e=>{const w=!!seen.get(e.target);if(e.isIntersecting!==w){seen.set(e.target,e.isIntersecting);n+=e.isIntersecting?1:-1}});u()});
  $$('#v-site main a[href="#contact"],#v-site main [data-sheet],#f-contact').forEach(el=>io.observe(el))}catch(e){}}
}
