/* Tableau de bord de Sophie et espace client. Chargé seulement à l'ouverture de ces espaces. */
(()=>{
const E=window.EDU;
const {CONFIG,esc,pad,iso,parse,addD,today,fd,fdl,eur,uid,stamp,fstamp,fullName,toast}=E;
const S=()=>E.S;const save=()=>E.save();const cl=id=>E.cl(id);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mq=q=>matchMedia(q).matches;

/* ---------- icônes ---------- */
const I=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ic={
 home:I('<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/>'),
 inbox:I('<path d="M4 13h4l1.5 3h5L16 13h4"/><path d="M5.5 5h13L20 13v6H4v-6z"/>'),
 cal:I('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'),
 users:I('<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.6-3.2 2.9-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.5 14.6c2.2.2 3.6 1.8 4 4.4"/>'),
 euro:I('<path d="M17.5 6.5A7 7 0 1 0 17.5 17.5"/><path d="M4 10h9M4 14h9"/>'),
 doc:I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
 tag:I('<path d="M3.5 12.2V4.5h7.7l9.3 9.3-7.7 7.7z"/><circle cx="8" cy="9" r="1.4"/>'),
 chat:I('<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4A8 8 0 1 1 20 12z"/>'),
 out:I('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 16l-4-4 4-4M6 12h10"/>'),
 globe:I('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>'),
 chev:I('<path d="M15 6l-6 6 6 6"/>'),
 menu:I('<path d="M4 7h16M4 12h16M4 17h16"/>'),
 plus:I('<path d="M12 5v14M5 12h14"/>'),
 left:I('<path d="M15 6l-6 6 6 6"/>'),right:I('<path d="M9 6l6 6-6 6"/>'),
 dl:I('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
 send:I('<path d="M4 12 20 4l-6 16-3-7z"/>'),
 check:I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
 edit:I('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
 x:I('<path d="M6 6l12 12M18 6 6 18"/>'),
 clock:I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
 spark:I('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
 swap:I('<path d="M7 7h11l-3-3M17 17H6l3 3"/>')
};

/* ---------- migration des données ---------- */
const COLS=[['#2f4be0','Bleu'],['#ff8a65','Pêche'],['#22a06b','Menthe'],['#7c62e8','Lilas'],['#1f9bd1','Ciel'],['#e0558f','Rose'],['#e0892b','Ambre'],['#56607f','Ardoise']];
const UNITS={h:'heure',forfait:'forfait',km:'km',seance:'séance'};
function migrate(){const s=S();
 s.rdv.forEach(r=>{if(!r.col)r.col=r.c&&cl(r.c).mode==='cesu'?'#ff8a65':'#2f4be0';if(r.note===undefined)r.note='';if(!r.c)r.c=''});
 if(!s.presta)s.presta=[
  {id:uid(),t:'Accompagnement éducatif à domicile',u:'h',p:CONFIG.tauxLiberal},
  {id:uid(),t:'Accompagnement aux démarches administratives',u:'h',p:CONFIG.tauxLiberal},
  {id:uid(),t:'Accompagnement sortie ou rendez-vous médical',u:'h',p:CONFIG.tauxLiberal},
  {id:uid(),t:'Heure d\'accompagnement CESU (salaire net)',u:'h',p:CONFIG.tauxCesu},
  {id:uid(),t:'Frais de déplacement hors secteur',u:'km',p:0.6}];
 s.factures.forEach(f=>{f.lignes.forEach(l=>{if(!l.u)l.u='h'});
  if(f.statut==='attente')f.statut='envoyee';if(f.statut==='declaree'){f.statut='payee';f.paidM=f.paidM||'CESU'}
  if(f.statut==='payee'&&!f.paidD){f.paidD=f.d;f.paidM=f.paidM||(f.type==='cesu'?'CESU':'Virement')}
  if(!f.objet)f.objet=f.periode?'Accompagnement, '+f.periode:'Accompagnement'});
 if(!s.devis){const y=today.getFullYear();s.seqD=3;s.devis=[
  {id:uid(),num:'D-'+y+'-001',c:'c2',d:iso(addD(today,-20)),valid:30,objet:'Accompagnement administratif, 3 mois',lignes:[{t:'Accompagnement aux démarches administratives',q:24,u:'h',p:CONFIG.tauxLiberal}],statut:'accepte',note:''},
  {id:uid(),num:'D-'+y+'-002',c:'',cn:'Mme Nadia Benali',ca:'Commune de démonstration',d:iso(addD(today,-3)),valid:30,objet:'Accompagnement aux rendez-vous médicaux',lignes:[{t:'Accompagnement sortie ou rendez-vous médical',q:3,u:'h',p:CONFIG.tauxLiberal},{t:'Frais de déplacement hors secteur',q:40,u:'km',p:0.6}],statut:'envoye',note:''}]}
 if(!s.seqD)s.seqD=1;
 save();
}
migrate();

const tot=d=>d.lignes.reduce((a,l)=>a+(Number(l.q)||0)*(Number(l.p)||0),0);
const unread=()=>S().msgs.filter(m=>m.de==='client'&&!m.lu).length;
const modeLbl=m=>m==='cesu'?'CESU':m==='liberal'?'Libéral':'À définir';
const DEMO='<p class="demo">Données de démonstration, enregistrées seulement dans ce navigateur.</p>';
const hh=h=>h?h.replace(':','h'):'';
const endH=r=>{if(!r.h)return'';const[a,b]=r.h.split(':').map(Number);const m=a*60+b+Math.round(r.dur*60);return pad(Math.floor(m/60)%24)+':'+pad(m%60)};
const fdate=s=>parse(s).toLocaleDateString('fr-FR');

/* ---------- dialogue ---------- */
let dlg=$('#dlg2');
if(!dlg){document.body.insertAdjacentHTML('beforeend','<dialog class="dlg" id="dlg2"><div class="in" id="dlg2-in"></div></dialog>');dlg=$('#dlg2')}
const openDlg=(h,big)=>{$('#dlg2-in').innerHTML=h;dlg.classList.toggle('big',!!big);if(!dlg.open)dlg.showModal();$('#dlg2-in').scrollTop=0};
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});

/* ---------- coque (menu latéral) ---------- */
function shell(root,kind,items){
 const mini=localStorage.getItem('educ-side')==='1';
 root.classList.toggle('mini',mini);
 root.innerHTML=`<aside class="side" aria-label="${kind==='pro'?'Menu professionnel':'Menu client'}">
  <div class="sh"><span class="nm"><b>${kind==='pro'?esc(fullName()):'Espace client'}</b><small>${kind==='pro'?'Tableau de bord':esc(fullName())}</small></span>
  <button class="tog" type="button" aria-label="Replier le menu" title="Replier ou déplier le menu">${ic.chev}</button></div>
  <nav>${items.map(([k,l,i,b])=>`<button class="it" type="button" data-t="${k}" title="${l}">${ic[i]}<span class="lb">${l}</span>${b?`<span class="badge" id="b-${k}" hidden></span>`:''}</button>`).join('')}</nav>
  <div class="bottom"><div class="sep"></div>
   <button class="it" type="button" data-site title="Voir le site">${ic.globe}<span class="lb">Voir le site</span></button>
   <button class="it" type="button" data-logout title="Se déconnecter">${ic.out}<span class="lb">Se déconnecter</span></button></div>
 </aside><div class="shade2" data-drawer></div>
 <div><div class="mbar"><button class="ham" type="button" aria-label="Ouvrir le menu" data-drawer>${ic.menu}</button><b id="${kind}-ttl"></b></div>
 <main class="main" id="${kind}-main"></main></div>`;
 root.querySelector('.tog').addEventListener('click',()=>{const m=root.classList.toggle('mini');localStorage.setItem('educ-side',m?'1':'0')});
 root.querySelectorAll('[data-drawer]').forEach(b=>b.addEventListener('click',()=>root.classList.toggle('drawer')));
 root.querySelector('[data-site]').addEventListener('click',()=>{location.hash='accueil'});
 root.querySelector('[data-logout]').addEventListener('click',()=>E.logout());
}
const setNav=(root,cur,items,kind)=>{root.querySelectorAll('.side [data-t]').forEach(b=>b.setAttribute('aria-current',b.dataset.t===cur));
 const t=items.find(i=>i[0]===cur);$('#'+kind+'-ttl').textContent=t?t[1]:'';root.classList.remove('drawer')};

/* =========================================================
   ESPACE PRO
   ========================================================= */
const PI=[['apercu','Aperçu','home'],['demandes','Demandes','inbox',1],['agenda','Agenda','cal'],['clients','Clients','users'],['factures','Factures','euro'],['devis','Devis','doc'],['presta','Prestations','tag'],['messages','Messages','chat',1]];
let tab='apercu',conv=null,calView=null,calRef=new Date(today),selDay=iso(today),fFilter='all';
let proReady=false;
function pro(){
 const R=$('#v-pro');
 if(!proReady){shell(R,'pro',PI);proReady=true;
  R.querySelectorAll('.side [data-t]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.t;renderPro();window.scrollTo(0,0)}));
  $('#pro-main').addEventListener('click',proClick);
  $('#pro-main').addEventListener('change',proChange)}
 renderPro();
}
function renderPro(){
 const R=$('#v-pro');setNav(R,tab,PI,'pro');
 const nd=S().demandes.filter(d=>d.statut==='nouvelle').length,nu=unread();
 const bd=$('#b-demandes'),bm=$('#b-messages');bd.textContent=nd;bd.hidden=!nd;bm.textContent=nu;bm.hidden=!nu;
 const M=$('#pro-main');
 M.innerHTML=({apercu:pApercu,demandes:pDemandes,agenda:pAgenda,clients:pClients,factures:pFactures,devis:pDevis,presta:pPresta,messages:pMessages})[tab]();
 if(tab==='messages'){const b=M.querySelector('.msgs');if(b)b.scrollTop=b.scrollHeight}
 if(tab==='agenda'){const n=M.querySelector('.wk');if(n){const s=n.querySelector('.grid');const y=(Math.max(7,Math.min(new Date().getHours(),18))-7-1)*52;const w=M.querySelector('.wk .scr');if(w)w.scrollTop=y}}
}

/* ---- aperçu ---- */
const X=d=>d.x||{};const list=a=>(a&&a.length)?a.join(', '):'';
const stLbl={nouvelle:['Nouvelle','new'],contactee:['Recontactée','warn'],acceptee:['Devenue cliente','ok'],refusee:['Classée','']};
function evCard(r,withDate){const c=r.c?cl(r.c):null;
 return `<button class="evc" type="button" style="--c:${esc(r.col)}" data-ev="${esc(r.id)}"><span class="tm">${r.h?hh(r.h):'Journée'}</span><span style="flex:1;min-width:0"><b>${esc(r.o)}</b><span>${withDate?esc(fdl(r.d))+(c?' · ':''):''}${c?esc(c.nom):(withDate?'':'Personnel')}${r.h?' · '+hh(r.h)+' à '+hh(endH(r)):''}</span>${r.note?`<span class="nt">${esc(r.note)}</span>`:''}</span></button>`}
function pApercu(){
 const s=S(),nd=s.demandes.filter(d=>d.statut==='nouvelle');
 const t=iso(today),w=iso(addD(today,7));
 const next=s.rdv.filter(r=>r.d>=t&&r.d<w).sort((a,b)=>(a.d+(a.h||'')).localeCompare(b.d+(b.h||'')));
 const mk=t.slice(0,7);
 const enc=s.factures.filter(f=>f.statut==='payee'&&(f.paidD||f.d).startsWith(mk)).reduce((a,f)=>a+tot(f),0);
 const att=s.factures.filter(f=>f.statut==='envoyee');
 const hrs=s.rdv.filter(r=>r.d.startsWith(mk)&&r.c).reduce((a,r)=>a+r.dur,0);
 const h=new Date().getHours();
 return `<div class="hero2"><div><h1>${h<18?'Bonjour':'Bonsoir'} ${esc(CONFIG.prenom)}</h1><p>${esc(fdl(t))}. ${nd.length?nd.length+' nouvelle'+(nd.length>1?'s demandes vous attendent':' demande vous attend')+'.':'Aucune nouvelle demande.'}</p></div>
 <div class="act"><button data-act="newev">${ic.plus}Événement</button><button data-act="newfac">${ic.euro}Facture</button><button data-act="newdev">${ic.doc}Devis</button></div></div>
 ${DEMO}
 <div class="kpis">
  <div class="kpi"><i>${ic.inbox}</i><b>${nd.length}</b><span>nouvelle${nd.length>1?'s':''} demande${nd.length>1?'s':''}</span></div>
  <div class="kpi"><i>${ic.clock}</i><b>${hrs} h</b><span>d'accompagnement ce mois-ci</span></div>
  <div class="kpi"><i>${ic.check}</i><b>${eur(enc)}</b><span>encaissés ce mois-ci</span></div>
  <div class="kpi"><i>${ic.euro}</i><b>${eur(att.reduce((a,f)=>a+tot(f),0))}</b><span>en attente de paiement (${att.length})</span></div>
 </div>
 <div class="cols">
  <div class="panel"><h2>Demandes reçues par le site <button class="sm ghost sp" data-go="demandes">Tout voir</button></h2>
   ${nd.length?nd.map(d=>reqCard(d)).join(''):'<p class="empty">Aucune nouvelle demande. Elles arrivent ici dès qu\'un visiteur remplit le formulaire.</p>'}</div>
  <div class="panel"><h2>Les 7 prochains jours <button class="sm ghost sp" data-go="agenda">Agenda</button></h2>
   ${next.length?next.map(r=>evCard(r,true)).join(''):'<p class="empty">Rien de prévu.</p>'}</div>
 </div>`;
}
function reqCard(d,full){
 const [l,c]=stLbl[d.statut],x=X(d);
 const who=x.bPrenom?`${x.bPrenom}${x.bAge?', '+x.bAge+' ans':''}`:'';
 return `<div class="req"><div class="h"><b>${esc(d.nom)}</b><span class="pill ${c}">${l}</span><span class="meta">${esc(fstamp(d.d))}</span></div>
 <div class="meta">${esc([x.pour,who&&'Pour '+who,list(x.aide),x.freq,modeLbl(d.mode)].filter(Boolean).join(' · '))}</div>
 <div>${esc(d.msg.length>170&&!full?d.msg.slice(0,170)+'…':d.msg)}</div>
 <div class="acts"><button class="sm ghost" data-act="voirdem" data-id="${esc(d.id)}">Demande complète</button>${d.statut!=='acceptee'?`<button class="sm" data-act="accept" data-id="${esc(d.id)}">Créer la fiche client</button>`:''}
 ${d.statut==='nouvelle'?`<button class="sm ghost" data-act="contact" data-id="${esc(d.id)}">Marquer recontactée</button>`:''}
 ${full&&d.statut!=='acceptee'?`<button class="sm ghost" data-act="devfromdem" data-id="${esc(d.id)}">Faire un devis</button>`:''}
 ${full&&d.statut!=='refusee'&&d.statut!=='acceptee'?`<button class="sm ghost" data-act="refuse" data-id="${esc(d.id)}">Classer</button>`:''}</div></div>`;
}
function pDemandes(){
 const o=['nouvelle','contactee','acceptee','refusee'];
 const l=[...S().demandes].sort((a,b)=>o.indexOf(a.statut)-o.indexOf(b.statut)||b.d.localeCompare(a.d));
 return `<h1>Demandes</h1>${DEMO}<div class="panel">${l.length?l.map(d=>reqCard(d,true)).join(''):'<p class="empty">Aucune demande pour le moment.</p>'}</div>`;
}
function viewDem(id){
 const d=S().demandes.find(d=>d.id===id),x=X(d);
 const dl=rows=>`<dl class="dl">${rows.filter(r=>r[1]).map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>`;
 openDlg(`<h2>Demande de ${esc(d.nom)}</h2><p class="demo">Reçue ${esc(fstamp(d.d))} par le formulaire du site</p>
 <h3>Le demandeur</h3>${dl([['Demande pour',x.pour],['Nom',d.nom],['Lien',x.lien],['Téléphone',d.tel],['E-mail',d.email],['Rappeler plutôt',list(x.rappel)],['Nous a connue par',x.source]])}
 <h3>La personne accompagnée</h3>${dl([['Prénom',x.bPrenom],['Âge',x.bAge?x.bAge+' ans':''],['Situation',list(x.situation)],['Notification MDPH',x.mdph],['Protection',x.protection],['Lieu de vie',x.vie],['Commune',x.commune],['Autres intervenants',x.pros]])}
 <h3>Le besoin</h3>${dl([['Type d\'aide',list(x.aide)],['Démarches',x.demarches],['Fréquence',x.freq],['Heures par semaine',x.heures?x.heures+' h':''],['Jours possibles',list(x.jours)],['Moments',list(x.creneaux)],['Début souhaité',x.debut]])}
 <h3>Financement</h3>${dl([['Règlement envisagé',modeLbl(d.mode)],['Aides perçues',list(x.aides)]])}
 <h3>Message</h3><p>${esc(d.msg)}</p>
 <div class="foot"><button class="ghost" data-close>Fermer</button><button class="ghost" data-x="dev">Faire un devis</button>${d.statut!=='acceptee'?`<button data-x="acc">Créer la fiche client</button>`:''}</div>`);
 dlg.querySelector('[data-x=dev]').onclick=()=>devFromDem(id);
 const b=dlg.querySelector('[data-x=acc]');if(b)b.onclick=()=>acceptDem(id);
}
function acceptDem(id){const d=S().demandes.find(d=>d.id===id),x=X(d);
 clientForm({nom:d.nom,email:d.email,tel:d.tel,mode:d.mode==='cesu'?'cesu':'liberal',benef:x.bPrenom?x.bPrenom+(x.bAge?', '+x.bAge+' ans':''):'',adresse:x.commune||''},id)}
function devFromDem(id){const d=S().demandes.find(d=>d.id===id),x=X(d);
 const p=S().presta[0];const h=Number(x.heures)||2;
 docEditor('devis',{c:'',cn:d.nom,ca:x.commune||'',objet:'Accompagnement éducatif'+(x.bPrenom?' de '+x.bPrenom:''),lignes:[{t:p.t,q:h*4,u:p.u,p:p.p}]})}

/* ---- clients ---- */
function pClients(){
 return `<div class="ph1"><div><h1>Clients</h1><p class="demo">${S().clients.length} personnes accompagnées. Données de démonstration.</p></div><button data-act="newclient">${ic.plus}Nouveau client</button></div>
 <div class="rows">${S().clients.map(c=>`<div class="row" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) auto auto"><div class="n"><b>${esc(c.nom)}</b><span>${esc(c.benef||'')}</span></div><div class="c"><span>${esc(c.email)}<br>${esc(c.tel)}</span></div><span class="st pill ${c.mode==='cesu'?'ko':'new'}">${esc(modeLbl(c.mode))}</span>
 <div class="ac"><button class="sm ghost" data-act="write" data-id="${esc(c.id)}">${ic.chat}Écrire</button><button class="sm ghost" data-act="facfor" data-id="${esc(c.id)}">${ic.euro}Facturer</button></div></div>`).join('')}</div>`;
}
function clientForm(v,fromReq){
 openDlg(`<h2>${fromReq?'Créer la fiche client':'Nouveau client'}</h2><form id="fc">
 <div class="r2"><label>Nom du client<input name="nom" required value="${esc(v.nom)}"></label><label>Personne accompagnée<input name="benef" value="${esc(v.benef)}" placeholder="Prénom, âge"></label></div>
 <div class="r2"><label>E-mail<input name="email" type="email" value="${esc(v.email)}"></label><label>Téléphone<input name="tel" value="${esc(v.tel)}"></label></div>
 <label>Adresse d'intervention<input name="adresse" value="${esc(v.adresse)}"></label>
 <label>Mode de règlement<select name="mode"><option value="liberal" ${v.mode!=='cesu'?'selected':''}>Libéral (${CONFIG.tauxLiberal} €/h)</option><option value="cesu" ${v.mode==='cesu'?'selected':''}>CESU (${CONFIG.tauxCesu} €/h)</option></select></label>
 <div class="foot"><button type="button" class="ghost" data-close>Annuler</button><button>Enregistrer</button></div></form>`);
 $('#fc').addEventListener('submit',e=>{e.preventDefault();const x=Object.fromEntries(new FormData(e.target));if(!x.nom.trim())return;
  S().clients.push({id:'c'+uid(),...x});if(fromReq)S().demandes.find(d=>d.id===fromReq).statut='acceptee';save();dlg.close();renderPro();toast('Fiche client créée')});
}

/* ---- agenda ---- */
const DN=['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'];
const monday=d=>addD(d,-((d.getDay()+6)%7));
const evsOn=k=>S().rdv.filter(r=>r.d===k).sort((a,b)=>(a.h||'').localeCompare(b.h||''));
function pAgenda(){
 if(!calView)calView=mq('(max-width:760px)')?'mois':'mois';
 const isM=calView==='mois';
 const lab=isM?calRef.toLocaleDateString('fr-FR',{month:'long',year:'numeric'}):(()=>{const m=monday(calRef),s=addD(m,6);return `${m.getDate()} ${m.getMonth()!==s.getMonth()?m.toLocaleDateString('fr-FR',{month:'short'})+' ':''}au ${s.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}`})();
 return `<div class="ph1"><div><h1>Agenda</h1><p class="demo">Ajoutez ce que vous voulez : rendez-vous, rappels, notes. Une couleur par usage.</p></div><button data-act="newev">${ic.plus}Nouvel événement</button></div>
 <div class="toolbar"><span class="lbl">${esc(lab)}</span>
  <button class="sm ghost ic" data-nav="-1" aria-label="Précédent">${ic.left}</button><button class="sm ghost" data-nav="0">Aujourd'hui</button><button class="sm ghost ic" data-nav="1" aria-label="Suivant">${ic.right}</button>
  <span class="seg" role="group" aria-label="Affichage"><button type="button" data-view="mois" aria-pressed="${isM}">Mois</button><button type="button" data-view="semaine" aria-pressed="${!isM}">Semaine</button></span></div>
 ${isM?monthHTML():weekHTML()}
 <button class="fab" data-act="newev" aria-label="Nouvel événement">${ic.plus}</button>`;
}
function monthHTML(){
 const f=new Date(calRef.getFullYear(),calRef.getMonth(),1),start=monday(f);
 const cells=[...Array(42)].map((_,i)=>addD(start,i));
 const t=iso(today);
 const body=cells.map(d=>{const k=iso(d),ev=evsOn(k),out=d.getMonth()!==f.getMonth();
  return `<div class="cell ${out?'out':''} ${k===t?'today':''} ${k===selDay?'sel':''}" data-day="${k}"><span class="num">${d.getDate()}</span>
  ${ev.slice(0,3).map(r=>`<button type="button" class="chip ${r.h?'':'full'}" style="--c:${esc(r.col)}" data-ev="${esc(r.id)}" title="${esc(r.o)}">${r.h?hh(r.h)+' ':''}${esc(r.o)}</button>`).join('')}
  ${ev.length>3?`<span class="more">+${ev.length-3} autre${ev.length>4?'s':''}</span>`:''}
  <span class="dots">${ev.slice(0,4).map(r=>`<i style="--c:${esc(r.col)}"></i>`).join('')}</span></div>`}).join('');
 const sd=evsOn(selDay);
 return `<div class="cal"><div class="dn">${DN.map(n=>`<span>${n}</span>`).join('')}</div><div class="month">${body}</div></div>
 <div class="dayp"><div class="panel"><h2>${esc(fdl(selDay))}<button class="sm sp" data-act="newev" data-d="${selDay}">${ic.plus}Ajouter</button></h2>${sd.length?sd.map(r=>evCard(r)).join(''):'<p class="empty">Rien ce jour-là. Touchez « Ajouter » pour noter quelque chose.</p>'}</div></div>`;
}
const mins=h=>{const[a,b]=h.split(':').map(Number);return a*60+b};
function lanes(ev){const out=[];let grp=[],end=0;const flush=()=>{const n=Math.max(1,...grp.map(g=>g.l+1));grp.forEach(g=>{g.n=n;out.push(g)});grp=[]};
 ev.forEach(r=>{const s=mins(r.h),e=s+r.dur*60;if(grp.length&&s>=end){flush();end=0}
  const used=grp.filter(g=>mins(g.r.h)+g.r.dur*60>s).map(g=>g.l);let l=0;while(used.includes(l))l++;grp.push({r,l});end=Math.max(end,e)});
 if(grp.length)flush();return out}
function weekHTML(){
 const m=monday(calRef),days=[...Array(7)].map((_,i)=>addD(m,i)),t=iso(today);
 const H0=7,H1=21,PX=52;
 const now=new Date(),nm=(now.getHours()+now.getMinutes()/60-H0)*PX;
 return `<div class="cal wk"><div class="in">
 <div class="hd"><span></span>${days.map(d=>`<span class="${iso(d)===t?'t':''}">${d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'})}</span>`).join('')}</div>
 <div class="ad"><span>Journée</span>${days.map(d=>`<div data-day="${iso(d)}">${evsOn(iso(d)).filter(r=>!r.h).map(r=>`<button type="button" class="chip full" style="--c:${esc(r.col)}" data-ev="${esc(r.id)}">${esc(r.o)}</button>`).join('')}</div>`).join('')}</div>
 <div class="grid"><div class="hrs">${[...Array(H1-H0)].map((_,i)=>`<span>${H0+i}h</span>`).join('')}</div>
 ${days.map(d=>{const k=iso(d);return `<div class="col ${k===t?'t':''}" data-slot="${k}" style="height:${(H1-H0)*PX}px">
  ${lanes(evsOn(k).filter(r=>r.h)).map(({r,l,n})=>{const[a,b]=r.h.split(':').map(Number);const top=Math.max(0,(a+b/60-H0)*PX),hgt=Math.max(24,r.dur*PX-3);const c=r.c?cl(r.c).nom:'';
   return `<button type="button" class="blk" style="--c:${esc(r.col)};top:${top}px;height:${hgt}px;left:calc(${l/n*100}% + 3px);width:calc(${100/n}% - 6px);right:auto" data-ev="${esc(r.id)}"><b>${esc(r.o)}</b>${hh(r.h)} à ${hh(endH(r))}${c?'<br>'+esc(c):''}</button>`}).join('')}
  ${k===t&&nm>0&&nm<(H1-H0)*PX?`<div class="now" style="top:${nm}px"></div>`:''}</div>`}).join('')}</div></div></div>
 <div class="legend">Cliquez sur un créneau vide pour ajouter un événement à cette heure.</div>`;
}
function evForm(r,preset){
 const s=S(),isNew=!r;r=r||{id:uid(),c:'',d:preset?.d||selDay||iso(today),h:preset?.h??'09:00',dur:1,o:'',col:COLS[0][0],note:''};
 const allday=!r.h;
 openDlg(`<h2>${isNew?'Nouvel événement':'Modifier l\'événement'}</h2><form id="fe">
 <label>Titre<input name="o" required value="${esc(r.o)}" placeholder="Ex. Routine du soir chez Léo, appel MDPH, rappel…"></label>
 <div class="r2"><label>Date<input type="date" name="d" required value="${esc(r.d)}"></label>
 <label>Client (facultatif)<select name="c"><option value="">Aucun, événement personnel</option>${s.clients.map(c=>`<option value="${esc(c.id)}" ${c.id===r.c?'selected':''}>${esc(c.nom)}</option>`).join('')}</select></label></div>
 <label class="tg"><input type="checkbox" name="allday" ${allday?'checked':''}> Toute la journée</label>
 <div class="r2" id="fe-h" ${allday?'hidden':''}><label>Début<input type="time" name="h" value="${esc(r.h||'09:00')}"></label><label>Fin<input type="time" name="e" value="${esc(r.h?endH(r):'10:00')}"></label></div>
 <div class="swt">Couleur</div><div class="sw" role="radiogroup" aria-label="Couleur">${COLS.map(([c,n])=>`<label title="${n}"><input type="radio" name="col" value="${c}" ${c===r.col?'checked':''} aria-label="${n}"><i style="--c:${c}"></i></label>`).join('')}</div>
 <label>Note<textarea name="note" placeholder="Ce qu'il faut retenir, préparer, apporter…">${esc(r.note)}</textarea></label>
 <div class="foot">${isNew?'':`<button type="button" class="danger l" data-del>Supprimer</button>`}<button type="button" class="ghost" data-close>Annuler</button><button>${isNew?'Ajouter':'Enregistrer'}</button></div></form>`);
 const F=$('#fe');
 F.allday.addEventListener('change',()=>{$('#fe-h').hidden=F.allday.checked});
 F.c.addEventListener('change',()=>{if(isNew&&F.c.value&&!F.o.value)F.o.value='Accompagnement'});
 const del=F.querySelector('[data-del]');if(del)del.onclick=()=>{s.rdv=s.rdv.filter(x=>x.id!==r.id);save();dlg.close();renderPro();toast('Événement supprimé')};
 F.addEventListener('submit',e=>{e.preventDefault();const x=Object.fromEntries(new FormData(F));if(!x.o.trim()||!x.d)return;
  let h='',dur=0;if(!F.allday.checked){h=x.h||'09:00';const[a,b]=h.split(':').map(Number),[c,d]=(x.e||h).split(':').map(Number);dur=Math.max(.25,((c*60+d)-(a*60+b))/60)}
  Object.assign(r,{o:x.o.trim(),d:x.d,c:x.c,h,dur:Math.round(dur*4)/4,col:x.col||COLS[0][0],note:x.note.trim()});
  if(isNew)s.rdv.push(r);selDay=r.d;calRef=parse(r.d);save();dlg.close();renderPro();toast(isNew?'Événement ajouté':'Événement mis à jour')});
}

/* ---- documents : factures et devis ---- */
const fSt={brouillon:['Brouillon',''],envoyee:['En attente de paiement','warn'],payee:['Acquittée','ok']};
const dSt={brouillon:['Brouillon',''],envoye:['Envoyé','warn'],accepte:['Accepté','ok'],refuse:['Refusé','ko']};
const who=d=>d.c?cl(d.c).nom:(d.cn||'Sans nom');
function pFactures(){
 const s=S(),all=[...s.factures].sort((a,b)=>b.d.localeCompare(a.d)||b.num.localeCompare(a.num));
 const fs=fFilter==='all'?all:all.filter(f=>f.statut===fFilter);
 const sum=st=>all.filter(f=>f.statut===st).reduce((a,f)=>a+tot(f),0);
 return `<div class="ph1"><div><h1>Factures</h1><p class="demo">Ajoutez vos prestations, téléchargez le PDF, marquez la facture acquittée une fois réglée.</p></div><button data-act="newfac">${ic.plus}Nouvelle facture</button></div>
 <div class="kpis"><div class="kpi"><i>${ic.edit}</i><b>${all.filter(f=>f.statut==='brouillon').length}</b><span>brouillon(s)</span></div><div class="kpi"><i>${ic.clock}</i><b>${eur(sum('envoyee'))}</b><span>en attente de paiement</span></div><div class="kpi"><i>${ic.check}</i><b>${eur(sum('payee'))}</b><span>acquittées au total</span></div></div>
 <div class="toolbar"><span class="seg" role="group" aria-label="Filtrer">${[['all','Toutes'],['brouillon','Brouillons'],['envoyee','En attente'],['payee','Acquittées']].map(([k,l])=>`<button type="button" data-ff="${k}" aria-pressed="${fFilter===k}">${l}</button>`).join('')}</span></div>
 <div class="rows">${fs.map(f=>{const[l,c]=fSt[f.statut];return `<div class="row"><div class="n"><b>${esc(f.num)}</b><span>${f.type==='cesu'?'Relevé CESU':'Facture'} du ${esc(fdate(f.d))}</span></div><div class="c"><b>${esc(who(f))}</b><br><span>${esc(f.objet||'')}</span></div>
 <span class="st pill ${c}">${l}</span><span class="amt">${eur(tot(f))}</span>
 <div class="ac">${f.statut==='brouillon'?`<button class="sm ghost" data-act="editfac" data-id="${esc(f.id)}">${ic.edit}Modifier</button>`:`<button class="sm ghost" data-act="viewfac" data-id="${esc(f.id)}">Voir</button>`}
 <button class="sm ghost ic" data-act="pdffac" data-id="${esc(f.id)}" aria-label="Télécharger le PDF" title="Télécharger le PDF">${ic.dl}</button>
 ${f.statut==='brouillon'?`<button class="sm" data-act="sendfac" data-id="${esc(f.id)}">${ic.send}Envoyer</button>`:''}${f.statut==='envoyee'?`<button class="sm okb" data-act="paid" data-id="${esc(f.id)}">${ic.check}Acquitter</button>`:''}</div></div>`}).join('')||'<p class="empty">Aucune facture ici.</p>'}</div>`;
}
function pDevis(){
 const ds=[...S().devis].sort((a,b)=>b.d.localeCompare(a.d)||b.num.localeCompare(a.num));
 return `<div class="ph1"><div><h1>Devis</h1><p class="demo">Choisissez parmi vos prestations ou écrivez vos propres lignes. Un devis accepté devient une facture en un clic.</p></div><button data-act="newdev">${ic.plus}Nouveau devis</button></div>
 <div class="rows">${ds.map(d=>{const[l,c]=dSt[d.statut];return `<div class="row"><div class="n"><b>${esc(d.num)}</b><span>Du ${esc(fdate(d.d))}, valable ${d.valid} jours</span></div><div class="c"><b>${esc(who(d))}</b><br><span>${esc(d.objet||'')}</span></div>
 <span class="st pill ${c}">${l}</span><span class="amt">${eur(tot(d))}</span>
 <div class="ac"><button class="sm ghost" data-act="editdev" data-id="${esc(d.id)}">${ic.edit}${d.statut==='brouillon'?'Modifier':'Voir'}</button><button class="sm ghost ic" data-act="pdfdev" data-id="${esc(d.id)}" aria-label="Télécharger le PDF" title="Télécharger le PDF">${ic.dl}</button>
 ${d.statut==='brouillon'?`<button class="sm" data-act="senddev" data-id="${esc(d.id)}">${ic.send}Envoyer</button>`:''}
 ${d.statut==='envoye'?`<button class="sm okb" data-act="accdev" data-id="${esc(d.id)}">${ic.check}Accepté</button>`:''}
 ${d.statut==='accepte'?`<button class="sm" data-act="dev2fac" data-id="${esc(d.id)}">${ic.swap}Facturer</button>`:''}</div></div>`}).join('')||'<p class="empty">Aucun devis pour le moment.</p>'}</div>`;
}
function pPresta(){
 return `<div class="ph1"><div><h1>Mes prestations</h1><p class="demo">Elles apparaissent en un clic dans vos factures et devis. Les montants sont des exemples à ajuster.</p></div><button data-act="newpr">${ic.plus}Ajouter</button></div>
 <div id="prl">${S().presta.map(p=>prRow(p)).join('')}</div>`;
}
const prRow=p=>`<form class="pr" data-pr="${esc(p.id)}"><input class="t" name="t" value="${esc(p.t)}" aria-label="Intitulé" required><select name="u" aria-label="Unité">${Object.entries(UNITS).map(([k,v])=>`<option value="${k}" ${k===p.u?'selected':''}>Par ${v}</option>`).join('')}</select>
 <input name="p" type="number" step="0.01" min="0" value="${p.p}" aria-label="Prix en euros"><div class="ac"><button class="sm">Enregistrer</button><button type="button" class="sm danger ic" data-act="delpr" data-id="${esc(p.id)}" aria-label="Supprimer">${ic.x}</button></div></form>`;

/* éditeur */
function nextNum(kind,type){const s=S(),y=today.getFullYear(),p3=n=>String(n).padStart(3,'0');
 if(kind==='devis')return 'D-'+y+'-'+p3(s.seqD++);
 return type==='cesu'?'CESU-'+y+'-'+p3(s.seqC++):y+'-'+p3(s.seq++)}
function docEditor(kind,src,id){
 const s=S(),isF=kind==='facture';
 const ex=id?(isF?s.factures:s.devis).find(x=>x.id===id):null;
 const d=JSON.parse(JSON.stringify(ex||{id:uid(),num:'',type:'facture',c:s.clients[0]?.id||'',cn:'',ca:'',d:iso(today),valid:30,objet:isF?'Accompagnement, '+today.toLocaleDateString('fr-FR',{month:'long',year:'numeric'}):'Accompagnement éducatif à domicile',lignes:[],statut:'brouillon',note:'',...(src||{})}));
 const ro=ex&&ex.statut!=='brouillon';
 if(ro){viewDoc(kind,ex.id);return}
 const mOpt=[0,-1,-2].map(n=>{const m=new Date(today.getFullYear(),today.getMonth()+n,1);return `<option value="${m.getFullYear()}-${pad(m.getMonth()+1)}">${m.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</option>`}).join('');
 openDlg(`<h2>${ex?'Modifier':'Nouveau'}${isF?(ex?' la facture':'lle facture'):(ex?' le devis':' devis')}</h2>
 <div class="ed"><form id="fd" autocomplete="off">
  <div class="box"><b>Pour qui</b>
   <label>Client<select name="c"><option value="">Autre personne (saisir)</option>${s.clients.map(c=>`<option value="${esc(c.id)}" ${c.id===d.c?'selected':''}>${esc(c.nom)}</option>`).join('')}</select></label>
   <div class="r2" id="fd-o" ${d.c?'hidden':''}><label>Nom<input name="cn" value="${esc(d.cn)}" placeholder="Ex. Mme Dupont"></label><label>Adresse<input name="ca" value="${esc(d.ca)}"></label></div>
  </div>
  <div class="box"><b>Le document</b>
   ${isF?`<div class="r2"><label>Type<select name="type"><option value="facture" ${d.type!=='cesu'?'selected':''}>Facture</option><option value="cesu" ${d.type==='cesu'?'selected':''}>Relevé d'heures CESU</option></select></label><label>Date<input type="date" name="d" value="${esc(d.d)}"></label></div>`
   :`<div class="r2"><label>Date<input type="date" name="d" value="${esc(d.d)}"></label><label>Validité<select name="valid">${[15,30,60,90].map(n=>`<option value="${n}" ${n==d.valid?'selected':''}>${n} jours</option>`).join('')}</select></label></div>`}
   <label style="margin-bottom:0">Objet<input name="objet" value="${esc(d.objet)}"></label>
  </div>
  <div class="box"><b>Prestations</b>
   <div class="cat">${s.presta.map(p=>`<button type="button" data-addp="${esc(p.id)}">${ic.plus}${esc(p.t)} <em>${eur(p.p)}/${UNITS[p.u]}</em></button>`).join('')}<button type="button" data-addp="">${ic.edit}Ligne libre</button></div>
   ${isF?`<div class="r2" style="align-items:end;margin-bottom:10px"><label style="margin:0">Importer les heures de l'agenda<select name="im">${mOpt}</select></label><button type="button" class="ghost" data-imp>${ic.cal}Importer</button></div>`:''}
   <div class="lh"><span>Désignation</span><span>Qté</span><span>Unité</span><span>Prix unit.</span><span></span></div>
   <div id="lines"></div>
   <div class="tots"><div><small>Total</small><small>TVA non applicable, art. 293 B du CGI</small></div><b id="fd-t">0 €</b></div>
  </div>
  <label>Note sur le document (facultatif)<textarea name="note" placeholder="${isF?'Ex. règlement par virement sous 15 jours':'Ex. séances le mardi et le jeudi en fin de journée'}">${esc(d.note||'')}</textarea></label>
  <div class="foot"><button type="button" class="ghost l" data-close>Annuler</button><button type="button" class="ghost" data-pdf>${ic.dl}PDF</button><button type="button" class="ghost" data-save>Enregistrer</button><button type="button" data-send>${ic.send}Enregistrer et envoyer</button></div>
 </form>
 <div class="pv"><div class="lab">Aperçu en direct</div><div id="fd-pv"></div></div></div>`,true);
 const F=$('#fd'),L=$('#lines');
 const draw=()=>{L.innerHTML=d.lignes.map((l,i)=>`<div class="ln" data-i="${i}"><input class="d" data-k="t" value="${esc(l.t)}" aria-label="Désignation" placeholder="Désignation"><input data-k="q" type="number" step="0.25" min="0" value="${l.q}" aria-label="Quantité"><select data-k="u" aria-label="Unité">${Object.entries(UNITS).map(([k,v])=>`<option value="${k}" ${k===l.u?'selected':''}>${v}</option>`).join('')}</select><input data-k="p" type="number" step="0.01" min="0" value="${l.p}" aria-label="Prix unitaire"><button type="button" class="x" data-rm="${i}" aria-label="Retirer la ligne">${ic.x}</button></div>`).join('')||'<p class="empty" style="padding:8px 0 14px">Touchez une prestation ci-dessus pour l\'ajouter.</p>';upd()};
 const read=()=>{const x=Object.fromEntries(new FormData(F));d.c=x.c;d.cn=x.cn||'';d.ca=x.ca||'';d.d=x.d||iso(today);d.objet=x.objet;d.note=x.note;if(isF)d.type=x.type;else d.valid=Number(x.valid)||30};
 const upd=()=>{read();$('#fd-t').textContent=eur(tot(d));$('#fd-o').hidden=!!d.c;$('#fd-pv').innerHTML=docHTML(kind,{...d,num:d.num||'(numéro attribué à l\'enregistrement)'})};
 L.addEventListener('input',e=>{const r=e.target.closest('.ln');if(!r)return;const l=d.lignes[r.dataset.i],k=e.target.dataset.k;l[k]=k==='q'||k==='p'?Number(e.target.value):e.target.value;upd()});
 L.addEventListener('change',e=>{const r=e.target.closest('.ln');if(r&&e.target.dataset.k==='u'){d.lignes[r.dataset.i].u=e.target.value;upd()}});
 L.addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){d.lignes.splice(Number(b.dataset.rm),1);draw()}});
 F.addEventListener('input',e=>{if(!e.target.closest('.ln'))upd()});
 F.addEventListener('change',e=>{if(e.target.name==='c'||e.target.name==='type'){read();if(e.target.name==='c'&&isF&&d.c){d.type=cl(d.c).mode==='cesu'?'cesu':'facture';F.type.value=d.type}upd()}});
 F.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.addp!==undefined){const p=s.presta.find(p=>p.id===b.dataset.addp);d.lignes.push(p?{t:p.t,q:1,u:p.u,p:p.p}:{t:'',q:1,u:'forfait',p:0});draw();const ins=L.querySelectorAll('.ln');const last=ins[ins.length-1];if(last)last.querySelector(p?'[data-k=q]':'[data-k=t]').focus()}
  if(b.hasAttribute('data-imp')){read();if(!d.c){toast('Choisissez d\'abord un client');return}
   const m=F.im.value,h=s.rdv.filter(r=>r.c===d.c&&r.d.startsWith(m)&&r.h).reduce((a,r)=>a+r.dur,0);
   if(!h){toast('Aucune heure trouvée dans l\'agenda pour ce mois');return}
   const c=cl(d.c),lbl=new Date(m+'-01T12:00').toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
   d.lignes.push({t:'Accompagnement éducatif à domicile, '+lbl,q:h,u:'h',p:c.mode==='cesu'?CONFIG.tauxCesu:CONFIG.tauxLiberal});d.objet='Accompagnement, '+lbl;F.objet.value=d.objet;draw();toast(h+' h importées')}
  if(b.hasAttribute('data-pdf')){read();pdfDoc(kind,{...d,num:d.num||'Brouillon'})}
  if(b.hasAttribute('data-save')||b.hasAttribute('data-send')){read();
   d.lignes=d.lignes.filter(l=>l.t.trim()||l.p);if(!d.lignes.length){toast('Ajoutez au moins une prestation');return}
   if(!d.c&&!d.cn.trim()){toast('Indiquez pour qui est le document');F.cn.focus();return}
   const arr=isF?s.factures:s.devis;
   if(!d.num)d.num=nextNum(kind,d.type);
   const i=arr.findIndex(x=>x.id===d.id);if(i>=0)arr[i]=d;else arr.push(d);
   if(b.hasAttribute('data-send'))sendDoc(kind,d);
   save();dlg.close();tab=isF?'factures':'devis';renderPro();toast(b.hasAttribute('data-send')?(d.c?'Envoyé dans l\'espace client':'Enregistré, pensez à transmettre le PDF'):'Enregistré')}
 });
 draw();
}
function sendDoc(kind,d){const s=S();
 if(kind==='facture'){d.statut='envoyee'}else d.statut='envoye';
 if(d.c)s.msgs.push({id:uid(),c:d.c,de:'pro',t:(kind==='devis'?'Votre devis ':d.type==='cesu'?'Votre relevé d\'heures CESU ':'Votre facture ')+d.num+' est disponible dans votre espace, rubrique Documents.',d:stamp(),lu:true});
}
function paidForm(id){const f=S().factures.find(f=>f.id===id);
 openDlg(`<h2>Facture acquittée</h2><p class="demo">${esc(f.num)}, ${esc(who(f))}, ${eur(tot(f))}. Le PDF portera la mention « Acquittée ».</p><form id="fp">
 <div class="r2"><label>Payée le<input type="date" name="pd" value="${iso(today)}" required></label><label>Moyen de paiement<select name="pm">${['Virement','Chèque','Espèces','CESU','Carte bancaire'].map(m=>`<option ${f.type==='cesu'&&m==='CESU'?'selected':''}>${m}</option>`).join('')}</select></label></div>
 <div class="foot"><button type="button" class="ghost" data-close>Annuler</button><button class="okb">${ic.check}Marquer acquittée</button></div></form>`);
 $('#fp').addEventListener('submit',e=>{e.preventDefault();const x=Object.fromEntries(new FormData(e.target));f.statut='payee';f.paidD=x.pd;f.paidM=x.pm;
  if(f.c)S().msgs.push({id:uid(),c:f.c,de:'pro',t:'Merci, votre règlement de la facture '+f.num+' est bien reçu. La facture acquittée est dans votre espace.',d:stamp(),lu:true});
  save();dlg.close();renderPro();toast('Facture acquittée')});
}
function docHTML(kind,d){
 const isF=kind==='facture',cesu=isF&&d.type==='cesu',c=d.c?cl(d.c):null;
 const title=isF?(cesu?'Relevé d\'heures CESU':'Facture'):'Devis';
 return `<div class="doc">${isF&&d.statut==='payee'?`<div class="stamp">ACQUITTÉE<small>le ${esc(fdate(d.paidD||d.d))}${d.paidM?', '+esc(d.paidM.toLowerCase()):''}</small></div>`:''}
 <div class="top2"><div class="who"><div><b>${esc(fullName())}</b><br>Éducatrice spécialisée libérale<br>${esc(CONFIG.adresse)}<br>${esc(CONFIG.tel)} · ${esc(CONFIG.mail)}<br>${esc(CONFIG.siret)}</div></div>
 <div class="ttl"><b>${title}</b>N° ${esc(d.num)}<br>Date : ${esc(fdate(d.d))}${!isF?'<br>Valable jusqu\'au '+esc(fdate(iso(addD(parse(d.d),d.valid||30)))):''}</div></div>
 <div class="to"><b>${esc(c?c.nom:(d.cn||'Destinataire'))}</b><br>${esc(c?c.adresse||'':d.ca||'')}${c&&c.benef?'<br>Personne accompagnée : '+esc(c.benef):''}</div>
 ${d.objet?`<p><b>Objet :</b> ${esc(d.objet)}</p>`:''}
 <table><thead><tr><th>Désignation</th><th class="r">Qté</th><th class="r">Prix unit.</th><th class="r">Total</th></tr></thead><tbody>
 ${d.lignes.map(l=>`<tr><td>${esc(l.t)}</td><td class="r">${l.q} ${UNITS[l.u]==='heure'?'h':esc(UNITS[l.u]||'')}</td><td class="r">${eur(Number(l.p)||0)}</td><td class="r">${eur((Number(l.q)||0)*(Number(l.p)||0))}</td></tr>`).join('')||'<tr><td colspan="4" style="color:#8a92ad">Aucune ligne</td></tr>'}</tbody></table>
 <div class="sum"><div>${cesu?'Salaire net à déclarer':'Total'} : ${eur(tot(d))}</div></div>
 ${d.note?`<p class="nt" style="color:#16224a">${esc(d.note)}</p>`:''}
 <p class="nt">${cesu?'Ce relevé n\'est pas une facture : déclarez ces heures et ce salaire net sur cesu.urssaf.fr.':'TVA non applicable, article 293 B du CGI.'+(isF?' Paiement à réception. En cas de retard, indemnité forfaitaire pour frais de recouvrement de 40 €.':'')}</p>
 ${!isF?'<div class="sig">Bon pour accord. Date et signature :</div>':''}</div>`;
}
function viewDoc(kind,id,client){
 const s=S(),isF=kind==='facture',d=(isF?s.factures:s.devis).find(x=>x.id===id);
 const acts=client?(kind==='devis'&&d.statut==='envoye'?`<button class="ghost" data-x="ref">Refuser</button><button class="okb" data-x="acc">${ic.check}Accepter le devis</button>`:'')
  :(isF?(d.statut==='envoyee'?`<button class="okb" data-x="paid">${ic.check}Acquitter</button>`:''):(d.statut==='envoye'?`<button class="okb" data-x="acc">${ic.check}Marquer accepté</button>`:d.statut==='accepte'?`<button data-x="fac">${ic.swap}Transformer en facture</button>`:''));
 openDlg(`${docHTML(kind,d)}<div class="foot"><button class="ghost l" data-close>Fermer</button><button class="ghost" data-x="pdf">${ic.dl}Télécharger le PDF</button>${acts}</div>`);
 const on=(k,f)=>{const b=dlg.querySelector(`[data-x=${k}]`);if(b)b.onclick=f};
 on('pdf',()=>pdfDoc(kind,d));
 on('paid',()=>paidForm(d.id));
 on('acc',()=>{d.statut='accepte';if(client)s.msgs.push({id:uid(),c:d.c,de:'client',t:'J\'accepte le devis '+d.num+'. Merci !',d:stamp(),lu:false});save();dlg.close();client?renderCli():renderPro();toast('Devis accepté')});
 on('ref',()=>{d.statut='refuse';s.msgs.push({id:uid(),c:d.c,de:'client',t:'Je ne donne pas suite au devis '+d.num+' pour le moment.',d:stamp(),lu:false});save();dlg.close();renderCli();toast('Réponse envoyée')});
 on('fac',()=>dev2fac(d.id));
}
function dev2fac(id){const d=S().devis.find(x=>x.id===id);
 docEditor('facture',{c:d.c,cn:d.cn,ca:d.ca,objet:d.objet,lignes:JSON.parse(JSON.stringify(d.lignes)),note:'Suite au devis '+d.num+'.',type:d.c&&cl(d.c).mode==='cesu'?'cesu':'facture'})}

/* ---- PDF ---- */
let jsp;
const loadPdf=()=>jsp||(jsp=new Promise((res,rej)=>{const s=document.createElement('script');s.src='vendor/jspdf.umd.min.js';s.onload=()=>res(window.jspdf.jsPDF);s.onerror=rej;document.head.appendChild(s)}));
const pe=n=>(Number(n)||0).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/[  ]/g,' ')+' €';
async function pdfDoc(kind,d){
 toast('Préparation du PDF…');
 let J;try{J=await loadPdf()}catch(e){toast('PDF indisponible hors connexion');return}
 const isF=kind==='facture',cesu=isF&&d.type==='cesu',c=d.c?cl(d.c):null;
 const doc=new J({unit:'mm',format:'a4'});const W=210,M=18;
 const B=[47,75,224],INK=[22,34,74],MU=[86,96,127],LN=[227,232,244],SKY=[243,246,255],PE=[255,138,101];
 const T=(t,x,y,o)=>doc.text(String(t),x,y,o);
 doc.setFillColor(...B);doc.rect(0,0,W,4,'F');doc.setFillColor(...PE);doc.rect(W-40,0,40,4,'F');
 doc.setFont('helvetica','bold');doc.setTextColor(...INK);doc.setFontSize(14);T(fullName(),M,21);

 doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor(...MU);
 [ 'Éducatrice spécialisée libérale',CONFIG.adresse,CONFIG.tel+'  ·  '+CONFIG.mail,CONFIG.siret].forEach((l,i)=>T(l,M,26.5+i*4.4));
 const title=isF?(cesu?'Relevé d\'heures CESU':'Facture'):'Devis';
 doc.setFont('helvetica','bold');doc.setFontSize(cesu?17:24);doc.setTextColor(...B);T(title,W-M,24,{align:'right'});
 doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.setTextColor(...INK);
 const meta=['N° '+d.num,'Date : '+fdate(d.d)];if(!isF)meta.push('Valable jusqu\'au '+fdate(iso(addD(parse(d.d),d.valid||30))));
 meta.forEach((l,i)=>T(l,W-M,31+i*4.8,{align:'right'}));
 // destinataire
 let y=52;const bx=W-M-82;
 const dest=[c?c.nom:(d.cn||'Destinataire'),c?(c.adresse||''):(d.ca||''),c&&c.benef?'Personne accompagnée : '+c.benef:''].filter(Boolean);
 doc.setFillColor(...SKY);doc.roundedRect(bx,y,82,8+dest.length*5,3,3,'F');
 doc.setFontSize(8);doc.setTextColor(...MU);T(isF?'Facturé à':'Destinataire',bx+5,y+5.5);
 doc.setFontSize(10);doc.setTextColor(...INK);dest.forEach((l,i)=>{doc.setFont('helvetica',i?'normal':'bold');T(doc.splitTextToSize(l,72)[0],bx+5,y+11+i*5)});
 y+=14+dest.length*5;
 if(d.objet){doc.setFont('helvetica','bold');doc.setFontSize(10);T('Objet : ',M,y);doc.setFont('helvetica','normal');T(d.objet,M+14,y);y+=8}
 // tableau
 const cx=[M,128,152,W-M];
 doc.setFillColor(...B);doc.roundedRect(M,y,W-2*M,9,2,2,'F');
 doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(9);
 T('Désignation',M+4,y+6);T('Qté',cx[1]+12,y+6,{align:'right'});T('Prix unit.',cx[2]+20,y+6,{align:'right'});T('Total',W-M-4,y+6,{align:'right'});
 y+=9;doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.setTextColor(...INK);
 d.lignes.forEach((l,i)=>{const lines=doc.splitTextToSize(l.t||'',100);const h=Math.max(9,lines.length*4.6+4.4);
  if(y+h>250){doc.addPage();y=20}
  if(i%2){doc.setFillColor(...SKY);doc.rect(M,y,W-2*M,h,'F')}
  T(lines,M+4,y+6);const u=l.u==='h'?'h':(UNITS[l.u]||'');
  T((String(l.q).replace('.',','))+' '+u,cx[1]+12,y+6,{align:'right'});T(pe(l.p),cx[2]+20,y+6,{align:'right'});T(pe((Number(l.q)||0)*(Number(l.p)||0)),W-M-4,y+6,{align:'right'});y+=h});
 doc.setDrawColor(...LN);doc.line(M,y,W-M,y);y+=6;
 // total
 doc.setFillColor(...INK);doc.roundedRect(W-M-78,y,78,13,3,3,'F');doc.setTextColor(255,255,255);doc.setFontSize(9.5);
 T(cesu?'Salaire net à déclarer':'Total à payer',W-M-74,y+8.3);doc.setFont('helvetica','bold');doc.setFontSize(13);T(pe(tot(d)),W-M-4,y+8.6,{align:'right'});
 y+=21;doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(...MU);
 const notes=[];if(d.note)notes.push(d.note);
 notes.push(cesu?'Ce relevé n\'est pas une facture : déclarez ces heures et ce salaire net sur cesu.urssaf.fr. L\'Urssaf prélève les cotisations et délivre l\'attestation fiscale.':'TVA non applicable, article 293 B du CGI.');
 if(isF&&!cesu)notes.push('Paiement à réception. En cas de retard de paiement, indemnité forfaitaire pour frais de recouvrement de 40 € (art. D441-5 du Code de commerce).');
 notes.forEach(n=>{const t=doc.splitTextToSize(n,W-2*M);doc.setTextColor(...(n===d.note?INK:MU));T(t,M,y);y+=t.length*4+2});
 if(!isF){y+=4;doc.setDrawColor(201,209,232);doc.setLineDashPattern([1.5,1.5],0);doc.roundedRect(W-M-90,y,90,30,3,3,'S');doc.setLineDashPattern([],0);doc.setTextColor(...MU);T('Bon pour accord. Date et signature :',W-M-86,y+6)}
 if(isF&&d.statut==='payee'){
  doc.saveGraphicsState&&doc.saveGraphicsState();
  const sx=W-M-62,sy=104;doc.setDrawColor(23,112,77);doc.setLineWidth(.9);doc.setTextColor(23,112,77);
  doc.roundedRect(sx,sy,62,19,3,3,'S');doc.setFont('helvetica','bold');doc.setFontSize(16);T('ACQUITTÉE',sx+31,sy+9,{align:'center'});
  doc.setFont('helvetica','normal');doc.setFontSize(8.5);T('le '+fdate(d.paidD||d.d)+(d.paidM?', par '+d.paidM.toLowerCase():''),sx+31,sy+15,{align:'center'});doc.setLineWidth(.2);
 }
 // pied
 doc.setDrawColor(...LN);doc.line(M,282,W-M,282);doc.setFontSize(7.5);doc.setTextColor(...MU);
 T(fullName()+', éducatrice spécialisée libérale  ·  '+CONFIG.siret+'  ·  '+CONFIG.mail,W/2,287,{align:'center'});
 const name=(isF?(cesu?'releve-cesu-':'facture-'):'devis-')+String(d.num).replace(/[^\w-]+/g,'-')+(isF&&d.statut==='payee'?'-acquittee':'')+'.pdf';
 doc.save(name);toast('PDF téléchargé');
}

/* ---- messages ---- */
function chatBox(cid,me){
 const ms=S().msgs.filter(m=>m.c===cid).sort((a,b)=>a.d.localeCompare(b.d));
 return `<div class="thread"><div class="msgs">${ms.length?ms.map(m=>`<div class="m ${m.de===me?'me':''}">${esc(m.t)}<time>${esc(fstamp(m.d))}</time></div>`).join(''):'<p class="empty">Pas encore de message.</p>'}</div>
 <form class="send" data-send="${esc(cid)}" data-me="${me}"><input name="t" aria-label="Votre message" placeholder="Écrire un message…" autocomplete="off"><button aria-label="Envoyer">${ic.send}</button></form></div>`;
}
function pMessages(){
 const s=S();if(!conv)conv=s.clients[0]?.id;
 s.msgs.forEach(m=>{if(m.c===conv&&m.de==='client')m.lu=true});save();
 const last=cid=>s.msgs.filter(m=>m.c===cid).sort((a,b)=>b.d.localeCompare(a.d))[0];
 setTimeout(()=>{const b=$('#b-messages');if(b){b.textContent=unread();b.hidden=!unread()}});
 return `<h1>Messages</h1>${DEMO}<div class="chat"><div class="convs">${s.clients.map(c=>{const l=last(c.id);const u=s.msgs.some(m=>m.c===c.id&&m.de==='client'&&!m.lu);
  return `<button data-conv="${esc(c.id)}" aria-current="${c.id===conv}">${u?'<span class="pill new" style="float:right">Nouveau</span>':''}${esc(c.nom)}<small>${l?esc(l.t):'Aucun message'}</small></button>`}).join('')}</div>${conv?chatBox(conv,'pro'):''}</div>`;
}
document.addEventListener('submit',e=>{
 const f=e.target;if(f.dataset.send){e.preventDefault();
  const t=f.t.value.trim();if(!t)return;
  S().msgs.push({id:uid(),c:f.dataset.send,de:f.dataset.me,t,d:stamp(),lu:f.dataset.me!=='client'});save();
  f.dataset.me==='pro'?renderPro():renderCli();
  const i=document.querySelector(`[data-send="${CSS.escape(f.dataset.send)}"] input`);if(i)i.focus();return}
 if(f.dataset.pr){e.preventDefault();const p=S().presta.find(p=>p.id===f.dataset.pr),x=Object.fromEntries(new FormData(f));p.t=x.t.trim()||p.t;p.u=x.u;p.p=Number(x.p)||0;save();toast('Prestation enregistrée')}
});

/* ---- actions pro ---- */
function proClick(e){
 const s=S();
 const evb=e.target.closest('[data-ev]');if(evb){e.stopPropagation();evForm(s.rdv.find(r=>r.id===evb.dataset.ev));return}
 const b=e.target.closest('button');
 if(!b){const cell=e.target.closest('[data-day]');if(cell&&tab==='agenda'){const k=cell.dataset.day;
   if(mq('(max-width:760px)')){selDay=k;if(parse(k).getMonth()!==calRef.getMonth())calRef=parse(k);renderPro()}else{selDay=k;evForm(null,{d:k,h:cell.closest('.ad')?'':'09:00'})}return}
  const col=e.target.closest('[data-slot]');if(col){const y=e.offsetY,h=Math.min(20.5,7+Math.floor(y/26)/2);const hs=pad(Math.floor(h))+':'+(h%1?'30':'00');evForm(null,{d:col.dataset.slot,h:hs});return}
  return}
 if(b.dataset.go){tab=b.dataset.go;renderPro();return}
 if(b.dataset.nav!==undefined){const n=Number(b.dataset.nav);if(!n){calRef=new Date(today);selDay=iso(today)}else if(calView==='mois')calRef=new Date(calRef.getFullYear(),calRef.getMonth()+n,1);else calRef=addD(calRef,7*n);renderPro();return}
 if(b.dataset.view){calView=b.dataset.view;renderPro();return}
 if(b.dataset.ff){fFilter=b.dataset.ff;renderPro();return}
 if(b.dataset.conv){conv=b.dataset.conv;renderPro();return}
 const a=b.dataset.act,id=b.dataset.id;
 const F=()=>s.factures.find(f=>f.id===id),D=()=>s.devis.find(d=>d.id===id);
 switch(a){
  case 'contact':s.demandes.find(d=>d.id===id).statut='contactee';save();renderPro();toast('Demande marquée recontactée');break;
  case 'refuse':s.demandes.find(d=>d.id===id).statut='refusee';save();renderPro();break;
  case 'accept':acceptDem(id);break;
  case 'voirdem':viewDem(id);break;
  case 'devfromdem':devFromDem(id);break;
  case 'newclient':clientForm({});break;
  case 'write':conv=id;tab='messages';renderPro();break;
  case 'facfor':docEditor('facture',{c:id,type:cl(id).mode==='cesu'?'cesu':'facture'});break;
  case 'newev':evForm(null,b.dataset.d?{d:b.dataset.d}:null);break;
  case 'newfac':docEditor('facture');break;
  case 'editfac':docEditor('facture',null,id);break;
  case 'viewfac':viewDoc('facture',id);break;
  case 'pdffac':pdfDoc('facture',F());break;
  case 'sendfac':sendDoc('facture',F());save();renderPro();toast(F().c?'Envoyée dans l\'espace client':'Marquée envoyée');break;
  case 'paid':paidForm(id);break;
  case 'newdev':docEditor('devis');break;
  case 'editdev':docEditor('devis',null,id);break;
  case 'pdfdev':pdfDoc('devis',D());break;
  case 'senddev':sendDoc('devis',D());save();renderPro();toast(D().c?'Envoyé dans l\'espace client':'Marqué envoyé');break;
  case 'accdev':D().statut='accepte';save();renderPro();toast('Devis accepté');break;
  case 'dev2fac':dev2fac(id);break;
  case 'newpr':{const p={id:uid(),t:'Nouvelle prestation',u:'h',p:CONFIG.tauxLiberal};s.presta.push(p);save();renderPro();const i=$(`[data-pr="${p.id}"] input`);if(i){i.focus();i.select()}break}
  case 'delpr':s.presta=s.presta.filter(p=>p.id!==id);save();renderPro();toast('Prestation supprimée');break;
 }
}
function proChange(){}

/* =========================================================
   ESPACE CLIENT
   ========================================================= */
const CI=[['accueil','Mon accueil','home'],['rdv','Mes rendez-vous','cal'],['messages','Messages','chat'],['docs','Documents','doc']];
let ctab='accueil',cliReady=false;
function client(){
 const R=$('#v-client');
 if(!cliReady){shell(R,'cli',CI);cliReady=true;
  R.querySelectorAll('.side [data-t]').forEach(b=>b.addEventListener('click',()=>{ctab=b.dataset.t;renderCli();window.scrollTo(0,0)}));
  $('#cli-main').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.vf)viewDoc('facture',b.dataset.vf,true);
   if(b.dataset.vd)viewDoc('devis',b.dataset.vd,true);
   if(b.dataset.pf)pdfDoc('facture',S().factures.find(f=>f.id===b.dataset.pf));
   if(b.dataset.cgo){ctab=b.dataset.cgo;renderCli()}})}
 renderCli();
}
function renderCli(){
 const s=S(),c=s.clients.find(c=>c.id===E.sess().client);
 if(!c){E.logout();return}
 const R=$('#v-client');setNav(R,ctab,CI,'cli');
 R.querySelector('.sh .nm b').textContent=c.nom;
 const M=$('#cli-main'),t=iso(today);
 const fs=s.factures.filter(f=>f.c===c.id&&f.statut!=='brouillon').sort((a,b)=>b.d.localeCompare(a.d));
 const ds=s.devis.filter(d=>d.c===c.id&&d.statut!=='brouillon').sort((a,b)=>b.d.localeCompare(a.d));
 const next=s.rdv.filter(r=>r.c===c.id&&r.d>=t).sort((a,b)=>(a.d+(a.h||'')).localeCompare(b.d+(b.h||'')));
 const docRows=`<div class="rows">${ds.map(d=>{const[l,k]=dSt[d.statut];return `<div class="row"><div class="n"><b>Devis ${esc(d.num)}</b><span>Du ${esc(fdate(d.d))}</span></div><div class="c"><span>${esc(d.objet||'')}</span></div><span class="st pill ${k}">${l}</span><span class="amt">${eur(tot(d))}</span><div class="ac"><button class="sm ${d.statut==='envoye'?'':'ghost'}" data-vd="${esc(d.id)}">${d.statut==='envoye'?'Voir et répondre':'Voir'}</button></div></div>`}).join('')}
  ${fs.map(f=>{const[l,k]=fSt[f.statut];return `<div class="row"><div class="n"><b>${f.type==='cesu'?'Relevé CESU':'Facture'} ${esc(f.num)}</b><span>Du ${esc(fdate(f.d))}</span></div><div class="c"><span>${esc(f.objet||'')}</span></div><span class="st pill ${k}">${l}</span><span class="amt">${eur(tot(f))}</span><div class="ac"><button class="sm ghost" data-vf="${esc(f.id)}">Voir</button><button class="sm ghost ic" data-pf="${esc(f.id)}" aria-label="Télécharger le PDF" title="Télécharger le PDF">${ic.dl}</button></div></div>`}).join('')}</div>${!fs.length&&!ds.length?'<p class="empty">Aucun document pour le moment.</p>':''}`;
 const rdvList=a=>a.length?a.map(r=>`<div class="evc" style="--c:${esc(r.col)}"><span class="tm">${r.h?hh(r.h):'Journée'}</span><span style="flex:1"><b>${esc(r.o)}</b><span>${esc(fdl(r.d))}${r.h?', '+hh(r.h)+' à '+hh(endH(r)):''}</span></span></div>`).join(''):'<p class="empty">Aucun rendez-vous prévu.</p>';
 if(ctab==='accueil')M.innerHTML=`<div class="hero2"><div><h1>Bonjour, ${esc(c.nom)}</h1><p>Votre espace avec ${esc(fullName())} : rendez-vous, messages et documents.</p></div><div class="act"><button data-cgo="messages">${ic.chat}Écrire à ${esc(CONFIG.prenom)}</button></div></div>${DEMO}
  <div class="cols"><div class="panel"><h2>Prochains rendez-vous<button class="sm ghost sp" data-cgo="rdv">Tout voir</button></h2>${rdvList(next.slice(0,3))}</div>
  <div class="panel"><h2>En bref</h2><dl class="dl"><dt>Personne accompagnée</dt><dd><b>${esc(c.benef||'non précisé')}</b></dd><dt>Mode de règlement</dt><dd><b>${esc(modeLbl(c.mode))}</b> (${c.mode==='cesu'?CONFIG.tauxCesu:CONFIG.tauxLiberal} €/h)</dd><dt>Votre éducatrice</dt><dd>${esc(fullName())}<br>${esc(CONFIG.tel)}</dd></dl></div></div>
  <h2>Derniers documents</h2>${docRows}`;
 if(ctab==='rdv')M.innerHTML=`<h1>Mes rendez-vous</h1>${DEMO}<div class="panel">${rdvList(next)}</div>`;
 if(ctab==='messages'){s.msgs.forEach(m=>{if(m.c===c.id&&m.de==='pro')m.lu=true});M.innerHTML=`<h1>Messages</h1>${DEMO}<div class="chat" style="grid-template-columns:1fr">${chatBox(c.id,'client')}</div>`;const b=M.querySelector('.msgs');b.scrollTop=b.scrollHeight}
 if(ctab==='docs')M.innerHTML=`<h1>Mes documents</h1>${DEMO}${c.mode==='cesu'?'<p class="demo" style="font-size:15px;color:var(--ink)">En CESU, chaque relevé indique les heures et le salaire net à déclarer sur cesu.urssaf.fr.</p>':''}${docRows}`;
}

window.DASH={pro,client};
})();
