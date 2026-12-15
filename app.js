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
const dlg=$('#dlg');
const openDlg=h=>{$('#dlg-in').innerHTML=h;dlg.showModal()};
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});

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
 if(h==='pro'){ if(sess.pro){show('pro');renderPro()}else{loginFor='pro';showLogin()} window.scrollTo(0,0);return}
 if(h==='client'){ if(sess.client){show('client');renderCli()}else{loginFor='client';showLogin()} window.scrollTo(0,0);return}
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
$$('[data-out]').forEach(b=>b.addEventListener('click',()=>{sess={pro:false,client:null};saveSess();location.hash='accueil'}));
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

/* ---- Espace pro ---- */
let tab='apercu',weekOff=0,conv=null;
$$('#v-pro [data-t]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.t;renderPro();window.scrollTo(0,0)}));
const modeLbl=m=>m==='cesu'?'CESU':m==='liberal'?'Libéral':'À définir';
const stLbl={nouvelle:['Nouvelle','new'],contactee:['Recontactée','warn'],acceptee:['Devenue cliente','ok'],refusee:['Classée','']};
const fStat={brouillon:['Brouillon',''],envoyee:['Envoyée','warn'],payee:['Payée','ok'],attente:['À déclarer','warn'],declaree:['Déclarée','ok']};
const tot=f=>f.lignes.reduce((a,l)=>a+l.q*l.p,0);
const unread=()=>S.msgs.filter(m=>m.de==='client'&&!m.lu).length;
const DEMO='<p class="demo">Données de démonstration, enregistrées seulement dans ce navigateur.</p>';

function renderPro(){
 $$('#v-pro [data-t]').forEach(b=>b.setAttribute('aria-current',b.dataset.t===tab));
 const nd=S.demandes.filter(d=>d.statut==='nouvelle').length,nu=unread();
 $('#b-dem').textContent=nd||'';$('#b-dem').hidden=!nd;
 $('#b-msg').textContent=nu||'';$('#b-msg').hidden=!nu;
 const M=$('#pro-main');
 M.innerHTML=({apercu:pApercu,demandes:pDemandes,agenda:pAgenda,clients:pClients,factures:pFactures,messages:pMessages})[tab]();
 if(tab==='messages'){const b=M.querySelector('.msgs');if(b)b.scrollTop=b.scrollHeight}
}
const X=d=>d.x||{};
const list=a=>(a&&a.length)?a.join(', '):'';
function reqCard(d,full){
 const [l,c]=stLbl[d.statut],x=X(d);
 const who=x.bPrenom?`${x.bPrenom}${x.bAge?', '+x.bAge+' ans':''}`:'';
 return `<div class="req"><div class="h"><b>${esc(d.nom)}</b><span class="pill ${c}">${l}</span><span class="meta">${esc(fstamp(d.d))}</span></div>
 <div class="meta">${esc([who&&'Pour '+who,list(x.aide),x.freq,modeLbl(d.mode)].filter(Boolean).join(' · '))}</div>
 <div>${esc(d.msg.length>170&&!full?d.msg.slice(0,170)+'…':d.msg)}</div>
 <div class="acts"><button class="sm ghost" data-act="voirdem" data-id="${esc(d.id)}">Demande complète</button>${d.statut!=='acceptee'?`<button class="sm" data-act="accept" data-id="${esc(d.id)}">Créer la fiche client</button>`:''}
 ${d.statut==='nouvelle'?`<button class="sm ghost" data-act="contact" data-id="${esc(d.id)}">Marquer recontactée</button>`:''}
 ${full&&d.statut!=='refusee'&&d.statut!=='acceptee'?`<button class="sm ghost" data-act="refuse" data-id="${esc(d.id)}">Classer</button>`:''}</div></div>`;
}
function viewDem(id){
 const d=S.demandes.find(d=>d.id===id),x=X(d);
 const dl=rows=>`<dl class="dl">${rows.filter(r=>r[1]).map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>`;
 openDlg(`<h2>Demande de ${esc(d.nom)}</h2><p class="demo">Reçue ${esc(fstamp(d.d))} par le formulaire du site</p>
 <h3>Le demandeur</h3>${dl([['Demande pour',x.pour],['Nom',d.nom],['Lien',x.lien],['Téléphone',d.tel],['E-mail',d.email],['Rappeler plutôt',list(x.rappel)],['Nous a connue par',x.source]])}
 <h3>La personne accompagnée</h3>${dl([['Prénom',x.bPrenom],['Âge',x.bAge?x.bAge+' ans':''],['Situation',list(x.situation)],['Notification MDPH',x.mdph],['Protection',x.protection],['Lieu de vie',x.vie],['Commune',x.commune],['Autres intervenants',x.pros]])}
 <h3>Le besoin</h3>${dl([['Type d\'aide',list(x.aide)],['Démarches',x.demarches],['Fréquence',x.freq],['Heures par semaine',x.heures?x.heures+' h':''],['Jours possibles',list(x.jours)],['Moments',list(x.creneaux)],['Début souhaité',x.debut]])}
 <h3>Financement</h3>${dl([['Règlement envisagé',modeLbl(d.mode)],['Aides perçues',list(x.aides)]])}
 <h3>Message</h3><p>${esc(d.msg)}</p>
 <div class="foot"><button class="ghost" data-close>Fermer</button>${d.statut!=='acceptee'?`<button data-dlgaccept="${esc(d.id)}">Créer la fiche client</button>`:''}</div>`);
 const b=dlg.querySelector('[data-dlgaccept]');if(b)b.addEventListener('click',()=>{dlg.close();acceptDem(id)});
}
function acceptDem(id){const d=S.demandes.find(d=>d.id===id),x=X(d);
 clientForm({nom:d.nom,email:d.email,tel:d.tel,mode:d.mode==='cesu'?'cesu':'liberal',benef:x.bPrenom?x.bPrenom+(x.bAge?', '+x.bAge+' ans':''):'',adresse:x.commune||''},id)}
function evRow(r){const c=cl(r.c);return `<div class="ev ${c.mode==='cesu'?'cesu':''}"><b>${esc(r.h.replace(':','h'))} · ${esc(c.nom)}</b>${esc(r.o)}<br><span style="color:var(--mute)">${r.dur} h · ${esc(modeLbl(c.mode))}</span></div>`}
function pApercu(){
 const nd=S.demandes.filter(d=>d.statut==='nouvelle');
 const t=iso(today),w=iso(addD(today,7));
 const next=S.rdv.filter(r=>r.d>=t&&r.d<w).sort((a,b)=>(a.d+a.h).localeCompare(b.d+b.h));
 const imp=S.factures.filter(f=>f.statut==='envoyee'||f.statut==='attente');
 const mk=today.getFullYear()+'-'+pad(today.getMonth()+1);
 const hrs=S.rdv.filter(r=>r.d.startsWith(mk)).reduce((a,r)=>a+r.dur,0);
 const ca=S.rdv.filter(r=>r.d.startsWith(mk)).reduce((a,r)=>a+r.dur*(cl(r.c).mode==='cesu'?CONFIG.tauxCesu:CONFIG.tauxLiberal),0);
 const h=new Date().getHours();
 return `<h1>${h<18?'Bonjour':'Bonsoir'} ${esc(CONFIG.prenom)}</h1>${DEMO}
 <div class="kpis">
  <div class="kpi hot"><b>${nd.length}</b><span>nouvelle${nd.length>1?'s':''} demande${nd.length>1?'s':''}</span></div>
  <div class="kpi"><b>${next.length}</b><span>rendez-vous dans les 7 jours</span></div>
  <div class="kpi"><b>${hrs} h</b><span>prévues ce mois-ci, soit ${eur(ca)}</span></div>
  <div class="kpi"><b>${imp.length}</b><span>facture${imp.length>1?'s':''} ou relevé${imp.length>1?'s':''} en attente</span></div>
 </div>
 <div class="cols">
  <div class="panel"><h2>Demandes reçues par le site <button class="sm ghost sp" data-go="demandes">Tout voir</button></h2>
   ${nd.length?nd.map(d=>reqCard(d)).join(''):'<p class="empty">Aucune nouvelle demande. Elles arrivent ici dès qu\'un visiteur remplit le formulaire.</p>'}</div>
  <div class="panel"><h2>Cette semaine <button class="sm ghost sp" data-go="agenda">Agenda</button></h2>
   ${next.length?next.map(r=>`<div class="dayl">${esc(fdl(r.d))}</div>${evRow(r)}`).join(''):'<p class="empty">Rien de prévu.</p>'}</div>
 </div>`;
}
function pDemandes(){
 const o=['nouvelle','contactee','acceptee','refusee'];
 const list=[...S.demandes].sort((a,b)=>o.indexOf(a.statut)-o.indexOf(b.statut)||b.d.localeCompare(a.d));
 return `<h1>Demandes</h1>${DEMO}<div class="panel">${list.length?list.map(d=>reqCard(d,true)).join(''):'<p class="empty">Aucune demande pour le moment.</p>'}</div>`;
}
function pAgenda(){
 const mon=addD(today,-((today.getDay()+6)%7)+weekOff*7);
 const days=[...Array(7)].map((_,i)=>addD(mon,i));
 const lab=`Semaine du ${mon.toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}`;
 return `<h1>Agenda</h1>${DEMO}
 <div class="toolbar"><span class="lbl">${esc(lab)}</span><button class="sm ghost" data-wk="-1" aria-label="Semaine précédente">←</button><button class="sm ghost" data-wk="0">Aujourd'hui</button><button class="sm ghost" data-wk="1" aria-label="Semaine suivante">→</button><button class="sm" data-act="newrdv">Ajouter un rendez-vous</button></div>
 <div class="week">${days.map(d=>{const k=iso(d);const ev=S.rdv.filter(r=>r.d===k).sort((a,b)=>a.h.localeCompare(b.h));
  return `<div class="day ${k===iso(today)?'today':''}"><h4>${esc(d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'}))}</h4>${ev.map(r=>evRow(r).replace('</div>',`<br><button data-act="delrdv" data-id="${esc(r.id)}">Supprimer</button></div>`)).join('')}</div>`}).join('')}</div>
 <p class="demo" style="margin-top:14px">Trait bleu : libéral. Trait corail : CESU.</p>`;
}
function pClients(){
 return `<h1>Clients</h1>${DEMO}<div class="toolbar"><span class="lbl">${S.clients.length} personnes accompagnées</span><button class="sm" data-act="newclient">Nouveau client</button></div>
 <div class="panel scroll"><table class="stack"><thead><tr><th>Client</th><th>Personne accompagnée</th><th>Contact</th><th>Mode</th><th></th></tr></thead><tbody>
 ${S.clients.map(c=>`<tr><td><b>${esc(c.nom)}</b><br><span style="color:var(--mute)">${esc(c.adresse)}</span></td><td>${esc(c.benef)}</td><td>${esc(c.email)}<br>${esc(c.tel)}</td><td><span class="pill">${esc(modeLbl(c.mode))}</span></td><td><button class="sm ghost" data-act="write" data-id="${esc(c.id)}">Écrire</button></td></tr>`).join('')}
 </tbody></table></div>`;
}
function pFactures(){
 const fs=[...S.factures].sort((a,b)=>b.d.localeCompare(a.d));
 return `<h1>Factures et relevés CESU</h1>${DEMO}
 <div class="toolbar"><span class="lbl">En libéral, une facture. En CESU, un relevé d'heures que le client déclare.</span><button class="sm" data-act="newfac">Préparer depuis l'agenda</button></div>
 <div class="panel scroll"><table class="stack"><thead><tr><th>Numéro</th><th>Client</th><th>Période</th><th>Montant</th><th>Statut</th><th></th></tr></thead><tbody>
 ${fs.map(f=>{const[l,c]=fStat[f.statut];return `<tr><td>${esc(f.num)}<br><span style="color:var(--mute)">${f.type==='cesu'?'Relevé CESU':'Facture'}</span></td><td>${esc(cl(f.c).nom)}</td><td>${esc(f.periode)}</td><td>${eur(tot(f))}</td><td><span class="pill ${c}">${l}</span></td>
 <td style="white-space:nowrap"><button class="sm ghost" data-act="viewfac" data-id="${esc(f.id)}">Voir</button> ${f.statut==='brouillon'?`<button class="sm" data-act="sendfac" data-id="${esc(f.id)}">Envoyer</button>`:''}${f.statut==='envoyee'?`<button class="sm" data-act="paid" data-id="${esc(f.id)}">Payée</button>`:''}</td></tr>`}).join('')}
 </tbody></table></div>`;
}
function chatBox(cid,me){
 const ms=S.msgs.filter(m=>m.c===cid).sort((a,b)=>a.d.localeCompare(b.d));
 return `<div class="thread"><div class="msgs">${ms.length?ms.map(m=>`<div class="m ${m.de===me?'me':''}">${esc(m.t)}<time>${esc(fstamp(m.d))}</time></div>`).join(''):'<p class="empty">Pas encore de message.</p>'}</div>
 <form class="send" data-send="${esc(cid)}" data-me="${me}"><input name="t" aria-label="Votre message" placeholder="Écrire un message…" autocomplete="off"><button>Envoyer</button></form></div>`;
}
function pMessages(){
 if(!conv)conv=S.clients[0]?.id;
 S.msgs.forEach(m=>{if(m.c===conv&&m.de==='client')m.lu=true});save();
 const last=cid=>S.msgs.filter(m=>m.c===cid).sort((a,b)=>b.d.localeCompare(a.d))[0];
 setTimeout(()=>{$('#b-msg').textContent=unread()||'';$('#b-msg').hidden=!unread()});
 return `<h1>Messages</h1>${DEMO}<div class="chat"><div class="convs">${S.clients.map(c=>{const l=last(c.id);const u=S.msgs.some(m=>m.c===c.id&&m.de==='client'&&!m.lu);
  return `<button data-conv="${esc(c.id)}" aria-current="${c.id===conv}">${u?'<span class="pill new" style="float:right">Nouveau</span>':''}${esc(c.nom)}<small>${l?esc(l.t):'Aucun message'}</small></button>`}).join('')}</div>${conv?chatBox(conv,'pro'):''}</div>`;
}

/* actions pro */
$('#pro-main').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.go){tab=b.dataset.go;renderPro();return}
 if(b.dataset.wk!==undefined){weekOff=b.dataset.wk==='0'?0:weekOff+Number(b.dataset.wk);renderPro();return}
 if(b.dataset.conv){conv=b.dataset.conv;renderPro();return}
 const a=b.dataset.act,id=b.dataset.id;
 if(a==='contact'){S.demandes.find(d=>d.id===id).statut='contactee';save();renderPro();toast('Demande marquée recontactée')}
 if(a==='refuse'){S.demandes.find(d=>d.id===id).statut='refusee';save();renderPro()}
 if(a==='accept')acceptDem(id);
 if(a==='voirdem')viewDem(id);
 if(a==='newclient')clientForm({});
 if(a==='write'){conv=id;tab='messages';renderPro()}
 if(a==='newrdv')rdvForm();
 if(a==='delrdv'){S.rdv=S.rdv.filter(r=>r.id!==id);save();renderPro();toast('Rendez-vous supprimé')}
 if(a==='newfac')facForm();
 if(a==='viewfac')viewFac(id,true);
 if(a==='sendfac'){const f=S.factures.find(f=>f.id===id);f.statut=f.type==='cesu'?'attente':'envoyee';S.msgs.push({id:uid(),c:f.c,de:'pro',t:(f.type==='cesu'?'Votre relevé d\'heures CESU ':'Votre facture ')+f.num+' est disponible dans votre espace client.',d:stamp(),lu:true});save();renderPro();toast('Envoyé dans l\'espace client')}
 if(a==='paid'){S.factures.find(f=>f.id===id).statut='payee';save();renderPro();toast('Facture marquée payée')}
});
document.addEventListener('submit',e=>{
 const f=e.target;if(!f.dataset.send)return;e.preventDefault();
 const t=f.t.value.trim();if(!t)return;
 S.msgs.push({id:uid(),c:f.dataset.send,de:f.dataset.me,t,d:stamp(),lu:f.dataset.me==='client'?false:true});save();
 f.dataset.me==='pro'?renderPro():renderCli();
 const i=document.querySelector(`[data-send="${CSS.escape(f.dataset.send)}"] input`);if(i)i.focus();
});

function clientForm(v,fromReq){
 openDlg(`<h2>${fromReq?'Créer la fiche client':'Nouveau client'}</h2><form id="fc">
 <div class="row2"><label>Nom du client<input name="nom" required value="${esc(v.nom)}"></label><label>Personne accompagnée<input name="benef" value="${esc(v.benef)}" placeholder="Prénom, âge"></label></div>
 <div class="row2"><label>E-mail<input name="email" type="email" value="${esc(v.email)}"></label><label>Téléphone<input name="tel" value="${esc(v.tel)}"></label></div>
 <label>Adresse d'intervention<input name="adresse" value="${esc(v.adresse)}"></label>
 <label>Mode de règlement<select name="mode"><option value="liberal" ${v.mode!=='cesu'?'selected':''}>Libéral (${CONFIG.tauxLiberal} €/h)</option><option value="cesu" ${v.mode==='cesu'?'selected':''}>CESU (${CONFIG.tauxCesu} €/h)</option></select></label>
 <div class="foot"><button type="button" class="ghost" data-close>Annuler</button><button>Enregistrer</button></div></form>`);
 $('#fc').addEventListener('submit',e=>{e.preventDefault();const x=Object.fromEntries(new FormData(e.target));if(!x.nom.trim())return;
  S.clients.push({id:'c'+uid(),...x});if(fromReq)S.demandes.find(d=>d.id===fromReq).statut='acceptee';save();dlg.close();renderPro();toast('Fiche client créée, accès à l\'espace client ouvert')});
}
function rdvForm(){
 openDlg(`<h2>Nouveau rendez-vous</h2><form id="fr">
 <label>Client<select name="c">${S.clients.map(c=>`<option value="${esc(c.id)}">${esc(c.nom)}</option>`).join('')}</select></label>
 <div class="row2"><label>Date<input type="date" name="d" required value="${iso(today)}"></label><label>Heure<input type="time" name="h" required value="09:00"></label></div>
 <div class="row2"><label>Durée (heures)<input type="number" name="dur" min="0.5" step="0.5" value="2"></label><label>Objet<input name="o" placeholder="Ex. rendez-vous CAF"></label></div>
 <div class="foot"><button type="button" class="ghost" data-close>Annuler</button><button>Ajouter</button></div></form>`);
 $('#fr').addEventListener('submit',e=>{e.preventDefault();const x=Object.fromEntries(new FormData(e.target));if(!x.d)return;
  S.rdv.push({id:uid(),c:x.c,d:x.d,h:x.h,dur:Number(x.dur)||1,o:x.o||'Accompagnement'});
  const mon=addD(today,-((today.getDay()+6)%7));weekOff=Math.floor((parse(x.d)-mon)/(7*864e5));
  save();dlg.close();renderPro();toast('Rendez-vous ajouté')});
}
function facForm(){
 const pm=new Date(today.getFullYear(),today.getMonth()-1,1),cm=new Date(today.getFullYear(),today.getMonth(),1);
 const opt=d=>`<option value="${d.getFullYear()}-${pad(d.getMonth()+1)}">${d.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</option>`;
 openDlg(`<h2>Préparer une facture</h2><form id="ff">
 <label>Client<select name="c">${S.clients.map(c=>`<option value="${esc(c.id)}">${esc(c.nom)} (${esc(modeLbl(c.mode))})</option>`).join('')}</select></label>
 <label>Mois<select name="m">${opt(cm)}${opt(pm)}</select></label>
 <p class="demo" id="ff-h"></p>
 <div class="row2"><label>Heures<input type="number" name="q" min="0" step="0.5"></label><label>Libellé<input name="t" value="Accompagnement éducatif à domicile"></label></div>
 <div class="foot"><button type="button" class="ghost" data-close>Annuler</button><button>Créer le brouillon</button></div></form>`);
 const F=$('#ff');
 const upd=()=>{const c=cl(F.c.value);const h=S.rdv.filter(r=>r.c===F.c.value&&r.d.startsWith(F.m.value)).reduce((a,r)=>a+r.dur,0);F.q.value=h;
  $('#ff-h').textContent=`${h} h trouvées dans l'agenda pour ce mois. ${c.mode==='cesu'?'Client en CESU : un relevé d\'heures sera créé à '+CONFIG.tauxCesu+' €/h.':'Client en libéral : facture à '+CONFIG.tauxLiberal+' €/h.'}`};
 F.c.addEventListener('change',upd);F.m.addEventListener('change',upd);upd();
 F.addEventListener('submit',e=>{e.preventDefault();const c=cl(F.c.value),cesu=c.mode==='cesu';const q=Number(F.q.value)||0;if(!q)return;
  const [y,mo]=F.m.value.split('-').map(Number);
  const n=cesu?'CESU-'+y+'-'+pad3(S.seqC++):y+'-'+pad3(S.seq++);
  const f={id:uid(),num:n,c:F.c.value,d:iso(today),periode:new Date(y,mo-1,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'}),lignes:[{t:F.t.value||'Accompagnement',q,p:cesu?CONFIG.tauxCesu:CONFIG.tauxLiberal}],type:cesu?'cesu':'facture',statut:'brouillon'};
  S.factures.push(f);save();renderPro();viewFac(f.id,true)});
}
const pad3=n=>String(n).padStart(3,'0');
function viewFac(id,pro){
 const f=S.factures.find(f=>f.id===id),c=cl(f.c),cesu=f.type==='cesu';
 openDlg(`<div class="inv"><div class="hd"><div><h3>${cesu?'Relevé d\'heures CESU':'Facture'}</h3>N° ${esc(f.num)}<br>Le ${esc(fd(f.d))}<br>Période : ${esc(f.periode)}</div>
 <div><b>${esc(fullName())}</b><br>Éducatrice spécialisée<br>${esc(CONFIG.adresse)}<br>${esc(CONFIG.siret)}</div></div>
 <p><b>${esc(c.nom)}</b><br>${esc(c.adresse||'')}${c.benef?'<br>Personne accompagnée : '+esc(c.benef):''}</p>
 <table><thead><tr><th>Prestation</th><th>Heures</th><th>Taux</th><th>Total</th></tr></thead><tbody>
 ${f.lignes.map(l=>`<tr><td>${esc(l.t)}</td><td>${l.q}</td><td>${eur(l.p)}</td><td>${eur(l.q*l.p)}</td></tr>`).join('')}</tbody></table>
 <div class="tot">${cesu?'Salaire net à déclarer : ':'Total : '}${eur(tot(f))}</div>
 <p class="note">${cesu?'Ce relevé n\'est pas une facture. Merci de déclarer ces heures et ce salaire net sur cesu.urssaf.fr : l\'Urssaf prélève les cotisations et vous délivre l\'attestation fiscale.':'TVA non applicable, article 293 B du CGI (à confirmer selon le statut). Règlement à réception par virement ou chèque.'}</p></div>
 <div class="foot"><button class="ghost" data-close>Fermer</button>${pro&&f.statut==='brouillon'?`<button data-sendnow="${esc(f.id)}">Envoyer au client</button>`:''}</div>`);
 const s=dlg.querySelector('[data-sendnow]');
 if(s)s.addEventListener('click',()=>{dlg.close();$('#pro-main').insertAdjacentHTML('beforeend',`<button hidden data-act="sendfac" data-id="${esc(f.id)}" id="tmpb"></button>`);$('#tmpb').click()});
}

/* ---- Espace client ---- */
let ctab='accueil';
$$('#v-client [data-c]').forEach(b=>b.addEventListener('click',()=>{ctab=b.dataset.c;renderCli();window.scrollTo(0,0)}));
function renderCli(){
 const c=S.clients.find(c=>c.id===sess.client);
 if(!c){sess.client=null;saveSess();route();return}
 $$('#v-client [data-c]').forEach(b=>b.setAttribute('aria-current',b.dataset.c===ctab));
 const M=$('#cli-main'),t=iso(today);
 const fs=S.factures.filter(f=>f.c===c.id&&f.statut!=='brouillon').sort((a,b)=>b.d.localeCompare(a.d));
 const next=S.rdv.filter(r=>r.c===c.id&&r.d>=t).sort((a,b)=>(a.d+a.h).localeCompare(b.d+b.h)).slice(0,5);
 const facT=`<div class="panel scroll"><table class="stack"><thead><tr><th>Document</th><th>Période</th><th>Montant</th><th>Statut</th><th></th></tr></thead><tbody>
  ${fs.map(f=>{const[l,k]=fStat[f.statut];return `<tr><td>${f.type==='cesu'?'Relevé CESU':'Facture'} ${esc(f.num)}</td><td>${esc(f.periode)}</td><td>${eur(tot(f))}</td><td><span class="pill ${k}">${l}</span></td><td><button class="sm ghost" data-vf="${esc(f.id)}">Voir</button></td></tr>`}).join('')||'<tr><td colspan="5" class="empty">Aucun document pour le moment.</td></tr>'}</tbody></table></div>`;
 if(ctab==='accueil')M.innerHTML=`<h1>Bonjour, ${esc(c.nom)}</h1>${DEMO}
  <div class="cols"><div class="panel"><h2>Prochains rendez-vous</h2>${next.length?next.map(r=>`<div class="dayl">${esc(fdl(r.d))}</div><div class="ev ${c.mode==='cesu'?'cesu':''}"><b>${esc(r.h.replace(':','h'))}, ${r.dur} h</b>${esc(r.o)}</div>`).join(''):'<p class="empty">Aucun rendez-vous prévu.</p>'}</div>
  <div class="panel"><h2>En bref</h2><p>Personne accompagnée : <b>${esc(c.benef||'non précisé')}</b><br>Mode de règlement : <b>${esc(modeLbl(c.mode))}</b> (${c.mode==='cesu'?CONFIG.tauxCesu:CONFIG.tauxLiberal} €/h)</p>
  <p>Une question, un changement d'horaire ? <button class="sm" data-cgo="messages">Écrire à ${esc(CONFIG.prenom)}</button></p></div></div>
  <h2 style="font-size:24px">Derniers documents</h2>${facT}`;
 if(ctab==='messages'){M.innerHTML=`<h1>Messages</h1>${DEMO}<div class="chat" style="grid-template-columns:1fr">${chatBox(c.id,'client')}</div>`;const b=M.querySelector('.msgs');b.scrollTop=b.scrollHeight}
 if(ctab==='factures')M.innerHTML=`<h1>Mes factures et relevés</h1>${DEMO}${c.mode==='cesu'?'<p class="intro" style="font-size:16px">En CESU, chaque relevé indique les heures et le salaire net à déclarer sur cesu.urssaf.fr.</p>':''}${facT}`;
}
$('#cli-main').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.vf)viewFac(b.dataset.vf,false);
 if(b.dataset.cgo){ctab=b.dataset.cgo;renderCli()}});

{const lab=()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}};
 ['#pro-main','#cli-main'].forEach(q=>new MutationObserver(lab).observe($(q),{childList:true,subtree:true}))}
{const t=$('.top'),b=$('.burger');b.addEventListener('click',()=>{const o=t.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
 $$('#mnav a').forEach(a=>a.addEventListener('click',()=>{t.classList.remove('open');b.setAttribute('aria-expanded','false')}))}
route();
{const t=$('.top');const f=()=>t.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',f,{passive:true});f()}
try{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 [...document.querySelectorAll('.grid3,.tags')].forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=(i*90)+'ms'));
 $$('.bcard,.svc,.about .ph,.about .txt,.pc,.faq details,.quote figure').forEach(el=>{el.classList.add('rv');io.observe(el)});
 const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}}),{threshold:.3});
 $$('.steps,.hv').forEach(el=>io2.observe(el))}catch(e){$$('.steps,.hv').forEach(el=>el.classList.add('in'))}
{const m=$('#mcta'),h=$('.hero'),c=$('#contact');let a=false,b=false;const u=()=>m.classList.toggle('on',a&&!b&&!$('#v-site').hidden);
 try{new IntersectionObserver(([e])=>{a=!e.isIntersecting;u()}).observe(h);new IntersectionObserver(([e])=>{b=e.isIntersecting;u()}).observe(c)}catch(e){}}
}
