'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const email = 'jarbutina62@gmail.com';
$('#year').textContent = new Date().getFullYear();
function menu(show) {
  $('#menu').classList.toggle('open',show);
  $('.burger').setAttribute('aria-expanded',String(show));
  $('.burger').setAttribute('aria-label',show?'Fermer le menu':'Ouvrir le menu');
}
$('.burger').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if (!e.target.closest('.burger')) menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('#menu').classList.contains('open')){menu(false);$('.burger').focus()}});
matchMedia('(max-width:760px)').addEventListener('change',()=>menu(false));
const services={
  web:['Un site qui donne envie de vous contacter','Je structure vos pages autour de ce que vos visiteurs cherchent. Une galerie de réalisations, une prise de rendez-vous ou un catalogue peuvent compléter la présentation de votre activité.','epure',0],
  app:['Une application pour vos clients ou votre équipe','Vos clients suivent un dépannage ou réservent une visite sur leur téléphone. Côté équipe, le planning se met à jour dès qu’un créneau est choisi. Essayez ces fonctions dans les démos.','applications',1],
  soft:['Moins de ressaisie pour votre équipe','Je rassemble les données éparpillées dans vos fichiers. Vous pouvez suivre les dossiers, organiser les interventions et générer un bilan sans recopier les mêmes informations.','tempo',2],
  pc:['Montage, dépannage et entretien de PC','Pour gagner en fluidité, il suffit parfois de changer un composant. Je vérifie d’abord votre matériel, vos usages et ce qui peut être conservé.','atelier',4],
  jeu:['Votre communauté sur GTA V','De la première candidature au lancement de la ville, je prépare avec vous les métiers, les scripts, les accès et les outils de modération de votre serveur FiveM.','serveurs-gta',7]
};
const pane=$('.service-pane');
$$('[data-service]').forEach(btn=>btn.onclick=()=>{
  const opening=btn.getAttribute('aria-expanded')!=='true';
  $$('[data-service]').forEach(b=>b.setAttribute('aria-expanded',String(b===btn && opening)));
  pane.hidden=!opening;
  if(!opening)return;
  const [title,copy,project,index]=services[btn.dataset.service];
  $('h2',pane).textContent=title;$('p',pane).textContent=copy;
  const pc=project==='atelier', gaming=project==='serveurs-gta', link=$('a',pane);
  const apps=project==='applications';
  link.href=pc||gaming||apps?'#'+project:'#projets';
  link.textContent=pc?'Découvrir l’atelier':gaming?'Choisir le mode de jeu':apps?'Essayer les trois applis':'Voir un exemple';
  link.onclick=()=>{if(!pc&&!gaming&&!apps)showDemo(project)};
  $('[data-contact]',pane).textContent=pc?'Parler de mon PC':gaming?'Décrire mon serveur':'Décrire mon besoin';
  $('[data-contact]',pane).dataset.subject=pc?$('#pc-contact').dataset.subject:index;
  if(pane.getBoundingClientRect().bottom>innerHeight || btn.getBoundingClientRect().top<0)
    pane.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
});
const interventions={
  4:[$('.pc-detail h3').textContent,$('.pc-detail p').textContent,'Parler de ma configuration'],
  5:['Trouver la cause de la panne','Écran noir, démarrage impossible ou plantages répétés. Je recherche la cause et vous présente les solutions possibles avant tout remplacement de pièce.','Décrire ma panne'],
  6:['Prévenir les ralentissements','Je vérifie le refroidissement, nettoie les ventilateurs et les filtres, contrôle le stockage et fais le point sur les mises à jour et les sauvegardes.','Prévoir un entretien']
};
$$('[data-pc]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.pc,[title,body,cta]=interventions[id];
  $$('[data-pc]').forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
  $('.pc-detail h3').textContent=title;
  $('.pc-detail p').textContent=body;
  $('#pc-contact span').textContent=cta;
  $('#pc-contact').dataset.subject=id;
  if ($('[data-service="pc"][aria-expanded="true"]')) $('[data-contact]',pane).dataset.subject=id;
});
const scenes=[
  ['23 h 45','Site de recrutement','La ville recrute.','Noa veut ouvrir un garage. Il faut d’abord convaincre l’équipe de la ville.','Postuler avec Noa','serveurs','Le site présente la ville et recueille les candidatures des futurs joueurs.'],
  ['23 h 51','Application de gestion','Candidature de Noa','« Je veux dépanner les joueurs et former une équipe de mécaniciens. »','Valider la candidature','serveurs','L’application permet aux modérateurs de relire chaque dossier et de décider qui peut entrer.'],
  ['23 h 58','PC de diffusion','Derniers réglages.','Le PC de l’animateur est prêt à diffuser l’ouverture de la ville. Noa est sur la liste.','Ouvrir la ville','regie','Le PC de la régie fait tourner le jeu et la diffusion en direct. Le serveur, lui, est hébergé séparément.'],
  ['00 h 00','Serveur de jeu','Bienvenue, Noa.','Le serveur ouvre ses portes. Une voiture tombe en panne sur le quai. Le garage reçoit son premier appel.','Rejouer l’histoire','minuit','La candidature validée donne accès à la ville. Le script du garage attribue à Noa sa première intervention.']
];
let chapter=0;
function showChapter(n){
  chapter=n;
  const [time,step,title,copy,action,img,caption]=scenes[n];
  const story=$('#quai');
  story.dataset.scene=n;
  $('.clock',story).textContent=time;
  $('.chapter',story).textContent='0'+(n+1)+' / 04 · '+step;
  $('h3',story).textContent=title;
  $('p',story).textContent=copy;
  $('.scene-next',story).textContent=action;
  $('img',story).src=''+img+'.webp?v=3';
  $$('.steps button',story).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===n)));
  $('#demo-caption').textContent=caption;
}
$('.scene-next').onclick=()=>showChapter((chapter+1)%scenes.length);
$$('.steps button').forEach((btn,i)=>btn.onclick=()=>showChapter(i));
const serverModes=[
 ['Une ville à faire vivre','Vos joueurs créent leur personnage et choisissent un métier. Je configure les garages, les commerces et l’économie de jeu pour que chaque rôle ait sa place.'],
 ['Une communauté sur sélection','Comme dans Quai Minuit, les joueurs présentent leur personnage. Je relie le formulaire de candidature aux décisions de vos modérateurs et à la liste des accès autorisés.'],
 ['Un terrain de jeu entre amis','Vous préférez rouler en groupe ou organiser des courses ? Je prépare les points de départ, les événements et les accès privés ou publics.']
];
let serverMode=1;
function chooseMode(i){
  serverMode=i;
  $$('.game-choices button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
  $('.game-detail h3').textContent=serverModes[i][0];
  $('.game-detail p').textContent=serverModes[i][1];
  $('[name="styleJeu"]').selectedIndex=i;
}
$$('[data-server]').forEach((b,i)=>b.onclick=()=>chooseMode(i));
chooseMode(serverMode);
const descriptions={
  epure:'Visitez la villa Solène du salon à la terrasse, puis essayez Halo pour régler la lumière.',
  altitude:'Choisissez un sentier, gardez vos favoris et réservez une sortie fictive avec un guide.',
  tempo:'Cochez les tâches de la ville. Ajoutez un rendez-vous depuis Créneau pour le voir arriver dans Tempo.'
};
function showDemo(project){
  $$('.work-tabs button').forEach(btn=>btn.setAttribute('aria-pressed',String(project===btn.dataset.d)));
  $$('.demo').forEach(demo=>demo.hidden=demo.id!==project);
  const first=project==='quai';
  $('#demo-caption').textContent=first?scenes[chapter][6]:descriptions[project];
  $('.mini').dataset.film=first?'studio-ja':project;
  $('.mini').lastChild.textContent=first?'Voir le film du studio':'Voir la démo vidéo';
  const actions={quai:'Suivre le dépannage',epure:'Régler la lumière',altitude:'Réserver un guide',tempo:'Gérer un créneau'};
  $('.next-demo span').textContent=actions[project];
}
$$('[data-d]').forEach(btn=>btn.onclick=()=>showDemo(btn.dataset.d));
function switches(target,onChoose){
  const btns=$$(target+' .switch button');
  btns.forEach((b,index)=>b.onclick=()=>{
    btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    onChoose(index);
  });
}
switches('#epure',i=>$$('#epure .salon,#epure>img').forEach((img,index)=>img.setAttribute('aria-hidden',String(index!==i))));
const routes=[
  ['Le grand balcon','12,4 km','4 h 10','+ 680 m','M2 59 12 49 23 50 31 37 41 45 67 19 80 38 96 10 108 18 115 16 124 31 137 25 145 33 160 30 180 52 190 44 198 55'],
  ['Le tour du lac','5,2 km','1 h 35','+ 95 m','M2 56 13 53 24 56 38 42 46 49 65 46 76 41 92 43 112 39 134 50 148 45 167 39 190 55 198 57'],
  ['La crête blanche','18,6 km','6 h 20','+ 1 140 m','M2 58 22 49 27 35 33 41 52 19 59 21 65 8 74 13 80 7 87 20 93 9 100 19 118 10 131 15 144 37 157 27 172 49 180 45 198 58']
];
let activeRoute=0;
const liked=new Set();
function updateHeart(){
  const pressed=liked.has(activeRoute);
  $('#favori').setAttribute('aria-pressed',String(pressed));
  $('#favori').setAttribute('aria-label',pressed?'Retirer le parcours des favoris':'Ajouter le parcours aux favoris');
}
$('#favori').onclick=()=>{liked.has(activeRoute)?liked.delete(activeRoute):liked.add(activeRoute);updateHeart()};
switches('#altitude',i=>{
  activeRoute=i;updateHeart();
  $('#altitude h3').textContent=routes[i][0];
  $$('.a-values b').forEach((b,j)=>b.textContent=routes[i][j+1]);
  const path=$('.trace path'),next=path.cloneNode(false);
  next.setAttribute('d',routes[i][4]);path.replaceWith(next);
});
function dayProgress(){
  const checked=$$('.tasks input:checked').length,total=$$('.tasks input').length;
  $('.t-progress span').textContent=checked+' sur '+total;
  $('.t-progress i').style.width=(checked/total*100)+'%';
}
$('.tasks').onchange=dayProgress;
$('.reset').onclick=()=>{$$('.tasks input').forEach(b=>b.checked=b.defaultChecked);dayProgress()};
dayProgress();
const film=$('#film'), video=$('video',film), brief=$('#brief'), legal=$('#legal');
const movies={
  'studio-ja':['Le film du studio','De l’ouverture du garage aux hauteurs de la baie, découvrez en 59 secondes les sites et les applications de Quai Minuit.'],
  serveurs:['Serveurs de jeu','Trois approches pour votre communauté sur FiveM. RP ouvert, accès sur candidature ou jeu libre.',7],
  atelier:['Atelier PC','Configuration sur mesure, diagnostic et entretien des ordinateurs.',4],
  epure:['Épure · Site internet','Une visite de la villa, du salon à la terrasse. Essayez le changement de vue dans la démo.',0],
  altitude:['Altitude · Application','D’un parcours à l’autre, la distance, le dénivelé et la durée se mettent à jour.',1],
  tempo:['Tempo · Logiciel métier','Un créneau réservé apparaît dans le planning de l’équipe, qui suit ensuite les tâches terminées.',2]
};
function openDialog(dialog){
  menu(false);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
$$('dialog').forEach(d=>{
  $('.close',d).onclick=()=>d.close();
  d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  });
});
$('[data-legal]').onclick=()=>openDialog(legal);
$$('[data-film]').forEach(button=>button.onclick=()=>{
  const key=button.dataset.film;
  const [title,summary,subject=3]=movies[key];
  $('#film-title').textContent=title;$('#film-text').textContent=summary;
  $('[data-contact]',film).dataset.subject=key==='atelier'?$('#pc-contact').dataset.subject:subject;
  video.setAttribute('aria-label',title+'. Film sans son. '+summary);
  video.poster=(key==='studio-ja'?'serveurs':key==='tempo'?'minuit':key)+'.webp?v=3';
  video.src=key+'.mp4?v=3';
  openDialog(film);
  video.play().catch(()=>{});
});
video.addEventListener('error',()=>{if(video.hasAttribute('src'))$('#film-text').textContent='La vidéo n’a pas pu être lue. Vous pouvez essayer les démonstrations sur cette page.'});
film.onclose=()=>{video.pause();video.removeAttribute('src');video.load()};
const form=$('#project-form'), fields=form.elements;
const paris=new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function nowParis(){
  const p=Object.fromEntries(paris.formatToParts(new Date()).map(t=>[t.type,t.value]));
  return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute;
}
const questions=[
  ['Votre projet de site','Par exemple, j’aimerais présenter mon atelier et montrer mes réalisations…','Je souhaite créer un site internet.'],
  ['Votre projet d’application','Par exemple, mes clients aimeraient suivre une commande sur leur téléphone…','J’ai un projet d’application.'],
  ['La tâche à simplifier','Par exemple, je recopie des devis dans deux fichiers différents…','Je souhaite développer un logiciel métier.'],
  ['Quelques mots sur votre idée','Par exemple, j’aimerais gérer les réservations de mon atelier…','J’aimerais vous parler de mon projet.'],
  ['Vos usages et votre budget','Je fais du montage vidéo et je souhaite conserver mes deux écrans…','J’aimerais monter ou faire évoluer mon PC.'],
  ['La panne rencontrée','Mon PC s’allume mais l’écran reste noir depuis hier…','Mon PC a besoin d’un diagnostic.'],
  ['L’entretien souhaité','Mon portable fait du bruit et chauffe dès le démarrage…','Je souhaite prévoir un entretien pour mon PC.'],
  ['Les fonctionnalités souhaitées','Par exemple, une ville avec garage, dépanneurs, commerces et liste blanche…','J’aimerais créer un serveur GTA V avec FiveM.']
];
function changeSubject(){
  const index=fields.sujet.selectedIndex;
  $('#question').textContent=questions[index][0];
  fields.message.placeholder=questions[index][1];
  const isGame=index===7;
  const reference=index===1 && fields.exemple.value!=='';
  $('.example-ref').hidden=!reference;
  fields.exemple.disabled=!reference;
  $('#pc-note').hidden=index<4||isGame;
  $('#game-note').hidden=!isGame;
  $('.game-fields').hidden=!isGame;
  $('.game-fields').disabled=!isGame;
}
const drafts=new Map();
fields.sujet.onchange=changeSubject;
fields.styleJeu.onchange=()=>{const i=fields.styleJeu.selectedIndex;if(i<3)chooseMode(i)};
function method(){
  const call=fields.mode.value==='visio';
  $('.date',brief).hidden=!call;
  fields.quand.required=call;
  fields.quand.disabled=!call;
  fields.quand.min=nowParis();
  fields.quand.setCustomValidity('');
}
function preview(ready){
  $('.ready').hidden=!ready;form.hidden=ready;
  $('#brief-title').innerHTML=ready?'Votre <em>message.</em>':'Votre <em>projet.</em>';
  brief.scrollTop=0;
}
$$('[name="mode"]').forEach(r=>r.onchange=method);
$$('[data-contact]').forEach(b=>b.onclick=()=>{
  if(film.open)film.close();
  fields.mode.value=b.dataset.contact==='visio'?'visio':'mail';
  drafts.set(fields.sujet.selectedIndex, fields.message.value);
  fields.sujet.selectedIndex=Number(b.dataset.subject??3);
  fields.exemple.value=b.dataset.reference||'';
  fields.exemple.checked=!!b.dataset.reference;
  $('.example-ref span').textContent='Citer l’exemple '+fields.exemple.value+' dans mon message';
  if(fields.sujet.selectedIndex===7 && fields.styleJeu.selectedIndex!==3)fields.styleJeu.selectedIndex=serverMode;
  fields.message.value=drafts.get(fields.sujet.selectedIndex)??'';
  fields.message.setCustomValidity('');
  changeSubject();method();preview(false);openDialog(brief);
});
for (const el of [fields.message,fields.prenom,fields.quand]){
  el.addEventListener('input',()=>el.setCustomValidity(''));
}
$('#edit-brief').onclick=()=>{preview(false);fields.message.focus()};
form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(form), visio=data.get('mode')==='visio';
  const date=fields.quand.value;
  for(const el of [fields.message,fields.prenom]){
    if(!el.value.trim()){el.setCustomValidity('Veuillez compléter ce champ.');el.reportValidity();return;}
  }
  let meeting='';
  if(visio){
    if(date<=nowParis()){fields.quand.setCustomValidity('Veuillez proposer un créneau à venir.');fields.quand.reportValidity();return}
    const [day,hm]=date.split('T');
    meeting='Je vous propose une visio le '+day.split('-').reverse().join('/')+' à '+hm.replace(':',' h ')+' (heure de Paris). Ce créneau vous convient-il ?';
  }
  const subject='Studio JA · '+(visio?'Demande de visio · ':'')+data.get('sujet');
  const purpose=questions[fields.sujet.selectedIndex][2];
  const options=data.has('styleJeu')?['Mode de jeu souhaité — '+data.get('styleJeu')+'\nJoueurs en simultané — '+(data.get('joueurs')||'À définir ensemble')]:[];
  if(data.has('exemple'))options.push('L’exemple qui m’intéresse sur votre site est '+data.get('exemple')+'.');
  const body=['Bonjour Jonathan,',purpose+' '+data.get('message').trim(),...options,meeting||'Je souhaite échanger par e-mail.','Merci,\n'+data.get('prenom').trim()].join('\n\n');
  $('.ready pre').textContent=body;
  $('#mail-link').href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  $('#gmail').href='https://mail.google.com/mail/?'+new URLSearchParams({view:'cm',fs:1,to:email,su:subject,body});
  preview(true);
  $('#mail-link').focus({preventScroll:true});
});
let timer;
async function copy(value,button){
  let ok=false;
  try {await navigator.clipboard.writeText(value);ok=true}
  catch{
    const temp=document.createElement('textarea');temp.value=value;
    temp.style.cssText='position:fixed;opacity:0;top:0;left:0';
    (button.closest('dialog')||document.body).append(temp);temp.select();
    try{ok=document.execCommand('copy')}catch{}
    temp.remove();button.focus({preventScroll:true});
  }
  if(button.id==='copy-brief'){
    button.textContent=ok?'Message copié':'Sélectionnez le texte ci-dessus';
    setTimeout(()=>button.textContent='Copier le message',2500);
  }else{
    $('#notice').textContent=ok?'Adresse copiée':email;
    clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',2400);
  }
}
$('#copy-brief').onclick=e=>copy($('.ready pre').textContent,e.currentTarget);
$('.copy-email').onclick=e=>copy(email,e.currentTarget);
