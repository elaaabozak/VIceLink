// Site panel. Rights are checked by visocial.mjs at every request: hiding a page here is only comfort.
(async()=>{
'use strict';
let language='fr';
try{language=localStorage.getItem('vimp-language')||'fr'}catch{}
const L=(fr,en)=>language==='fr'?fr:en;
document.documentElement.lang=language==='fr'?'fr':'en';
const $=id=>document.getElementById(id);
const codes=['fr','en','ru','it','es','de'],names={fr:'Français',en:'English',ru:'Русский',it:'Italiano',es:'Español',de:'Deutsch'};
function el(tag,props={},...kids){
 const n=document.createElement(tag);
 for(const [k,v] of Object.entries(props)){
   if(v===undefined||v===null)continue;
   if(k==='text')n.textContent=v;else if(k==='class')n.className=v;else if(k.startsWith('on'))n[k]=v;
   else if(k in n&&k!=='list')n[k]=v;else n.setAttribute(k,v)
 }
 n.append(...kids.filter(k=>k!==null&&k!==undefined&&k!==false));return n
}
const button=(text,onclick,cls='')=>el('button',{type:'button',text,class:cls,onclick});
let toastTimer;
function toast(text,bad){
 const t=$('toast');t.textContent=text;t.className=bad?'bad':'';t.hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,bad?6000:2800)
}
async function call(action,body){
 const res=await fetch('/api/visocial/'+action,body?{method:'POST',headers:{'Content-Type':'application/json','X-VIMP':'visocial'},body:JSON.stringify(body)}:{cache:'no-store'});
 if(!res.ok)throw Object.assign(Error(),{status:res.status});
 return res.json()
}
const problem=e=>({400:L('Vérifie les champs : un texte est vide, trop long ou contient un caractère refusé.','Check the fields: a text is empty, too long or has a refused character.'),
 401:L('Ta session a expiré. Reconnecte-toi sur VIceLink.','Your session expired. Sign in on VIceLink again.'),403:L('Tu n’as pas ce droit.','You do not have this right.'),
 404:L('Introuvable. Recharge la page.','Not found. Reload the page.'),409:L('Impossible : déjà traité, déjà utilisé ou limite atteinte.','Not possible: already handled, in use or limit reached.'),
 429:L('Trop de changements d’un coup. Attends une minute.','Too many changes at once. Wait a minute.')})[e.status]||L('Le service ne répond pas. Rien n’a été enregistré.','The service does not answer. Nothing was saved.');
let data,query='',ready=false;
const load=async()=>{data=await call('panel?q='+encodeURIComponent(query));if(ready){menu();count()}};
// Saves, reloads what the page shows, and says so. The form stays as typed when the save fails.
async function save(body,done=L('Enregistré.','Saved.'),action='panel'){
 try{await call(action,body);await load();toast(done);return true}catch(e){toast(problem(e),true);return false}
}
$('title').textContent=L('Panneau du site','Site panel');$('to-site').textContent=L('Voir le site','View site');
const page=$('page');
try{await load()}catch(e){
 page.replaceChildren(el('section',{class:'gate'},el('h2',{text:e.status===403?L('Accès réservé','Restricted'):e.status===401?L('Connexion nécessaire','Sign in needed'):L('Service indisponible','Service unavailable')}),
  el('p',{text:e.status===403?L('Ton compte n’a pas accès au panneau. Le propriétaire du site peut te l’ouvrir.','Your account has no access to the panel. The site owner can open it for you.'):
   e.status===401?L('Connecte-toi avec ton compte VIceLink, puis reviens ici.','Sign in with your VIceLink account, then come back here.'):L('Réessaie dans un instant.','Try again shortly.')}),
  el('a',{class:'main',href:'/visocial',text:L('Ouvrir VIceLink','Open VIceLink')})));
 $('menu').hidden=true;return
}
$('who').textContent=data.me.name;
// The owner sees on every page how many people VIceLink has.
const total=el('b',{class:'total'}),count=()=>{if(data.total)total.textContent=data.total.members.toLocaleString()+L(' membres',' members')+' · '+data.total.online+L(' en ligne',' online')};
if(data.total){$('who').before(total);count();setInterval(async()=>{if(document.hidden)return;try{data.total=(await call('panel?q='+encodeURIComponent(query))).total;count()}catch{}},60000)}
const has=a=>data.me.view||data.areas.includes(a),boss=()=>data.me.owner||data.me.view;
// Visitor: everything is shown, nothing can be used except search, filters and the menu. The server refuses anyway.
if(data.me.view){
 const lock=()=>{for(const c of page.querySelectorAll('button,input,select,textarea'))if((c.tagName==='BUTTON'||!c.closest('.filters'))&&!c.disabled)c.disabled=true};
 new MutationObserver(lock).observe(page,{childList:true,subtree:true});
 $('who').textContent+=L(' · visiteur',' · visitor');$('who').title=L('Tu vois tout, tu ne modifies rien.','You see everything and change nothing.')
}
const base=async path=>{const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error();return r.text()};
let files;
const siteFiles=()=>files??=Promise.all([base('/app.js'),base('/index.html')]).then(([app,html])=>({app,doc:new DOMParser().parseFromString(html,'text/html')}));

const pages=[
 ['devblog',L('Devblog','Devblog'),()=>has('devblog'),blogPage],
 ['ideas',L('Suggestions','Suggestions'),()=>has('devblog'),ideasPage],
 ['site',L('Annonce, menu, Noël','Announcement, menu, Christmas'),()=>has('site'),sitePage],
 ['texts',L('Textes','Texts'),()=>has('site'),textsPage],
 ['links',L('Liens','Links'),boss,linksPage],
 ['legal',L('Mentions légales','Legal notice'),boss,legalPage],
 ['bench',L('Benchmarks','Benchmarks'),()=>has('bench'),benchPage],
 ['members',L('Membres','Members'),()=>has('members'),membersPage],
 ['rooms',L('Salons','Channels'),()=>has('rooms'),roomsPage],
 ['roles',L('Rôles','Roles'),boss,rolesPage],
 ['servers',L('Serveurs','Servers'),()=>has('servers'),serversPage],
 ['team',L('Équipe','Team'),boss,teamPage],
 ['maintenance',L('Maintenance','Maintenance'),boss,maintenancePage],
 ['log',L('Journal','Log'),boss,logPage]];
const areaNames={devblog:L('Devblog et suggestions','Devblog and suggestions'),site:L('Annonce, menu, thème de Noël et textes du site','Announcement, menu, Christmas theme and site texts'),bench:'Benchmarks',
 members:L('Membres : couper, expulser, bannir','Members: mute, kick, ban'),rooms:L('Salons VIceLink','VIceLink channels'),servers:L('Bloquer des serveurs','Block servers'),dev:L('Développeur : réserver et envoyer le code source','Developer: reserve and send source code'),view:L('Visiteur : voit tout, ne modifie rien','Visitor: sees everything, changes nothing')};
const route=()=>location.hash.slice(1).split('/')[0];
function menu(){
 const open=pages.filter(p=>p[2]()),now=open.some(p=>p[0]===route())?route():open[0][0];
 $('menu').replaceChildren(...open.map(([id,title])=>{
   const a=el('a',{href:'#'+id,text:title});if(id===now)a.setAttribute('aria-current','page');
   if(id==='ideas'&&data.suggestions.length)a.append(el('b',{text:String(data.suggestions.length)}));
   return a
 }))
}
async function draw(){
 menu();const open=pages.filter(p=>p[2]()),entry=open.find(p=>p[0]===route())||open[0];
 try{await entry[3]()}catch{page.replaceChildren(el('p',{text:L('Impossible de charger cette page. Recharge-la.','Could not load this page. Reload it.')}))}
}
// Another helper may have changed something: each page starts from fresh data.
addEventListener('hashchange',async()=>{try{await load()}catch(e){toast(problem(e),true)}draw();page.focus({preventScroll:true});scrollTo(0,0)});
const head=(title,text,...tools)=>el('div',{class:'head'},el('div',{},el('h2',{text:title}),text?el('p',{text}):null),...tools);
const field=(label,input,hint)=>el('label',{class:'field'},el('span',{text:label}),input,hint?el('small',{text:hint}):null);
const check=(label,checked,value)=>{const i=el('input',{type:'checkbox',checked,value:value??'on'});return {box:el('label',{class:'check'},i,el('span',{text:label})),i}};
const pickList=(options,value)=>{const s=el('select');for(const [v,t] of options)s.add(new Option(t,v));s.value=value;return s};
const day=ts=>new Date(ts).toLocaleString(document.documentElement.lang,{dateStyle:'short',timeStyle:'short'});
// The five translations, folded: French is enough to publish.
function translations(make,filled){
 const box=el('details',{class:'translations',open:!!filled});
 box.append(el('summary',{text:L('Traductions','Translations')}),el('p',{class:'hint',text:L('Facultatif. Sans traduction, le site montre l’anglais, puis le français.','Optional. Without one, the site shows English, then French.')}));
 for(const c of codes.slice(1))box.append(el('fieldset',{},el('legend',{text:names[c]}),...make(c)));
 return box
}

// --- Devblog -------------------------------------------------------------------------------------
const states=[['test',L('À tester','To test')],['idea','Suggestion'],['done',L('Suggestion appliquée','Suggestion applied')],['ok',L('Fonctionne','Works')],['ko',L('Ne fonctionne pas','Does not work')],['fix',L('Résolu','Fixed')]];
const dateKey=d=>d.split('/').reverse().join('');
const today=()=>new Date().toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric'});
async function blogBase(){
 const {app}=await siteFiles(),m=/const devblog = `([^`]*)`/.exec(app);
 return (m?m[1]:'').split(/\r?\n/).filter(Boolean).map(line=>{
   const [date,state,title,text]=line.replace(/\\\\/g,'\\').split('|');
   const known=typeof phrases==='object'?[phrases[title],phrases[text]]:[];
   const i18n={};if(known[0]||known[1])codes.slice(1).forEach((c,i)=>i18n[c]=[known[0]?.[i]||'',known[1]?.[i]||'']);
   return {date,state,title,text,i18n,origin:date+'|'+title}
 })
}
let blogFilter='',blogSearch='',blogLimit=40;
async function blogPage(){
 const base=await blogBase(),own=new Map(data.blog.filter(e=>e.origin).map(e=>[e.origin,e]));
 const all=[...data.blog.filter(e=>!e.origin),...base.map(e=>own.get(e.origin)?{...(own.get(e.origin).hidden?{...e,hidden:1}:own.get(e.origin)),changed:true}:e)]
   .sort((a,b)=>dateKey(b.date).localeCompare(dateKey(a.date)));
 const list=el('div',{class:'rows'}),more=button(L('Afficher plus','Show more'),()=>{blogLimit+=40;paint()});
 const search=el('input',{type:'search',value:blogSearch,placeholder:L('Rechercher dans le devblog','Search the devblog')});
 search.setAttribute('aria-label',search.placeholder);
 const filter=pickList([['',L('Tous les états','All states')],...states,['hidden',L('Masquées','Hidden')]],blogFilter);filter.setAttribute('aria-label',L('État','State'));
 search.oninput=()=>{blogSearch=search.value;blogLimit=40;paint()};filter.onchange=()=>{blogFilter=filter.value;blogLimit=40;paint()};
 function paint(){
   const q=blogSearch.trim().toLowerCase();
   const rows=all.filter(e=>(blogFilter==='hidden'?e.hidden:!e.hidden&&(!blogFilter||e.state===blogFilter))&&(!q||(e.title+' '+e.text).toLowerCase().includes(q)));
   more.hidden=rows.length<=blogLimit;
   list.replaceChildren(...rows.slice(0,blogLimit).map(e=>{
     const state=pickList(states,e.state);state.className='state '+e.state;state.setAttribute('aria-label',L('État de ','State of ')+e.title);
     state.onchange=async()=>{if(await save({op:'entry',...pack(e),state:state.value}))draw();else state.value=e.state};
     return el('article',{class:'row'+(e.hidden?' off':'')},e.hidden?el('span',{class:'tag',text:L('Masquée','Hidden')}):state,
       el('div',{},el('strong',{text:e.title}),el('p',{text:e.text}),el('small',{text:e.date+(e.author?' · '+L('proposé par ','suggested by ')+e.author:'')})),
       el('div',{class:'tools'},e.hidden?null:button(L('Modifier','Edit'),()=>blogEditor(e)),
         e.changed?button(e.hidden?L('Afficher de nouveau','Show again'):L('Rétablir l’original','Restore original'),async()=>{if(await save({op:'restoreEntry',origin:e.origin}))draw()}):null,
         e.hidden?null:button(e.origin?L('Masquer','Hide'):L('Supprimer','Delete'),async()=>{
           if(!e.origin&&!confirm(L('Supprimer définitivement cette entrée ?','Delete this entry for good?')))return;
           if(await save({op:'dropEntry',...(e.origin?{origin:e.origin}:{id:e.id})}))draw()
         },'risk')))
   }),...(rows.length?[]:[el('p',{class:'empty',text:L('Aucune entrée.','No entries.')})]))
 }
 paint();
 page.replaceChildren(head('Devblog',L('Change un état directement dans la liste. Les visiteurs voient le changement au prochain chargement de la page.','Change a state right in the list. Visitors see it when they next load the page.'),button(L('Nouvelle entrée','New entry'),()=>blogEditor(),'main')),
   el('div',{class:'filters'},search,filter),list,more)
}
// What the service needs to save an entry again: only an entry from the site's files has an origin.
const pack=e=>({...(e.origin?{origin:e.origin}:e.id?{id:e.id}:{}),date:e.date,state:e.state,title:e.title,text:e.text,i18n:e.i18n||{}});
function blogEditor(e={},suggestion){
 const start=suggestion?{date:today(),state:'idea',title:suggestion.title,text:suggestion.text,i18n:{}}:{date:today(),state:'test',title:'',text:'',i18n:{},...e};
 const date=el('input',{type:'date',value:start.date.split('/').reverse().join('-'),required:true}),state=pickList(states,start.state);
 const title=el('input',{maxLength:140,required:true,value:start.title}),text=el('textarea',{maxLength:2000,rows:6,required:true,value:start.text}),i18n={};
 const form=el('form',{class:'editor'},el('div',{class:'pair'},field(L('Date','Date'),date),field(L('État','State'),state)),field(L('Titre en français','Title in French'),title),field(L('Texte en français','Text in French'),text),
   translations(c=>{
     const a=el('input',{maxLength:160,value:start.i18n[c]?.[0]||''}),b=el('textarea',{maxLength:2400,rows:3,value:start.i18n[c]?.[1]||''});i18n[c]=[a,b];
     return [field(L('Titre','Title'),a),field(L('Texte','Text'),b)]
   },false),
   el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:suggestion?L('Publier la suggestion','Publish suggestion'):e.title?L('Enregistrer','Save'):L('Publier','Publish')}),button(L('Annuler','Cancel'),draw)));
 form.onsubmit=async ev=>{
   ev.preventDefault();
   const body={op:'entry',...(suggestion?{suggestion:suggestion.id}:e.origin?{origin:e.origin}:e.id?{id:e.id}:{}),date:date.value.split('-').reverse().join('/'),state:state.value,title:title.value,text:text.value,
     i18n:Object.fromEntries(codes.slice(1).map(c=>[c,i18n[c].map(x=>x.value)]))};
   if(await save(body,L('Publié sur le site.','Published on the site.')))draw()
 };
 page.replaceChildren(head(suggestion?L('Accepter la suggestion','Accept suggestion'):e.title?L('Modifier l’entrée','Edit entry'):L('Nouvelle entrée','New entry'),suggestion?L('Proposée par ','Suggested by ')+suggestion.author:''),form);title.focus()
}
function ideasPage(){
 page.replaceChildren(head(L('Suggestions reçues','Suggestions received'),L('Une suggestion acceptée apparaît dans le devblog avec le pseudo de son auteur. Change ensuite son état quand elle avance.','An accepted suggestion appears in the devblog with its author’s name. Change its state later as it moves on.')),
  el('div',{class:'rows'},...data.suggestions.map(s=>el('article',{class:'row plain'},el('div',{},el('strong',{text:s.title}),el('p',{text:s.text}),el('small',{text:s.author+' · '+day(s.ts)})),
    el('div',{class:'tools'},button(L('Accepter','Accept'),()=>blogEditor({},s),'main'),button(L('Refuser','Refuse'),async()=>{if(confirm(L('Refuser et effacer cette suggestion ?','Refuse and erase this suggestion?'))&&await save({op:'refuse',id:s.id},L('Suggestion refusée.','Suggestion refused.')))draw()},'risk')))),
   ...(data.suggestions.length?[]:[el('p',{class:'empty',text:L('Aucune suggestion en attente.','No suggestions waiting.')})])))
}

// --- Maintenance: closes the pages, never the launchers, the servers or the downloads
function maintenancePage(){
 const m=data.site.maintenance,text=el('textarea',{rows:3,maxLength:300,value:m.text});
 const send=async on=>{
   if(on&&!m.on&&!confirm(L('Fermer le site aux joueurs maintenant ?','Close the site to players now?')))return;
   if(await save({op:'maintenance',on,text:text.value}))draw()
 };
 page.replaceChildren(head(L('Maintenance','Maintenance'),m.on?L('Le site est fermé. Les joueurs voient la page de maintenance.','The site is closed. Players see the maintenance page.'):L('Le site est ouvert.','The site is open.')),
  el('section',{class:'editor'},el('p',{class:'hint',text:L('Le site et VIceLink se ferment pour les joueurs. Toi et les personnes de la page Équipe gardez l’accès, visiteurs compris. Le jeu, les serveurs, la liste et les téléchargements continuent.','The site and VIceLink close for players. You and the people on the Team page keep access, visitors included. The game, the servers, the list and downloads keep working.')}),
   field(L('Message aux joueurs (facultatif)','Message to players (optional)'),text,L('Affiché tel quel dans toutes les langues. Vide : un texte déjà traduit.','Shown as it is in every language. Empty: a text that is already translated.')),
   el('div',{class:'actions'},m.on?button(L('Rouvrir le site','Reopen the site'),()=>send(false),'main'):button(L('Mettre en maintenance','Start maintenance'),()=>send(true),'risk'),m.on?button(L('Enregistrer le message','Save message'),()=>send(true)):null)))
}
// --- Legal notice: everything typed here is public
function legalPage(){
 const g=data.site.legal||{},status=pickList([['',L('Pas encore rempli','Not filled in yet')],['person',L('Particulier, sans activité commerciale','Private individual, no business')],['pro',L('Professionnel, association ou société','Business, association or company')]],g.status||'');
 const f=(k,hint)=>el('input',{maxLength:200,value:g[k]||'',placeholder:hint||''}),name=f('name'),address=f('address'),phone=f('phone'),number=f('number','SIRET, RCS, TVA'),director=f('director'),host=f('host'),hostAddress=f('hostAddress'),hostPhone=f('hostPhone'),email=f('email','contact@');
 const own=el('div',{class:'editor'},field(L('Société, ou nom et prénom','Company, or full name'),name,L('Pour une société : nom, forme et capital. Exemple : Exemple SAS au capital de 1 000 €.','For a company: name, form and capital. Example: Example SAS, share capital €1,000.')),field(L('Adresse du siège','Registered address'),address),field(L('Téléphone','Phone'),phone),field(L('Immatriculation et numéro de TVA, s’il y en a','Registration and VAT number, if any'),number),field(L('Directeur de la publication','Publication director'),director,L('Une personne : nom et prénom. Pour une société, en général son dirigeant.','A person: full name. For a company, usually its head.')));
 const show=()=>{own.hidden=status.value!=='pro'};status.onchange=show;show();
 const form=el('form',{class:'editor'},field(L('Qui édite le site','Who publishes the site'),status,L('Un particulier peut rester anonyme si l’hébergeur connaît son identité : son nom n’est pas publié. Ventes, abonnements, publicité ou site tenu par une entreprise : choisis Professionnel.','A private individual may stay anonymous if the host knows their identity: their name is not published. Sales, paid plans, ads or a site run by a company: choose Business.')),own,
   field(L('Hébergeur : nom de la société','Host: company name'),host,L('L’entreprise qui te loue la machine. Son nom et son adresse sont sur sa facture.','The company that rents you the machine. Its name and address are on its invoice.')),field(L('Adresse de l’hébergeur','Host address'),hostAddress),field(L('Téléphone de l’hébergeur','Host phone'),hostPhone),
   field(L('E-mail de contact, public','Contact e-mail, public'),email,L('Pour les demandes sur les données et les signalements. Choisis une adresse que tu relèves.','For data requests and reports. Pick an address you check.')),
   el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Publier','Publish')}),el('a',{href:'/legal.html',target:'_blank',text:L('Voir la page','See the page')})));
 form.onsubmit=async e=>{e.preventDefault();if(await save({op:'legal',status:status.value,name:name.value,address:address.value,phone:phone.value,number:number.value,director:director.value,host:host.value,hostAddress:hostAddress.value,hostPhone:hostPhone.value,email:email.value}))draw()};
 page.replaceChildren(head(L('Mentions légales','Legal notice'),L('La loi demande de dire qui édite et qui héberge le site. Tout ce que tu écris ici est public.','The law asks who publishes and who hosts the site. Everything you write here is public.')),form)
}

// --- Announcement, menu, snow ----------------------------------------------------------------------
function sitePage(){
 const a=data.site.announce||{on:false,kind:'info',text:['','','','','',''],link:''};
 const kind=pickList([['info',L('Information','Information')],['update',L('Mise à jour','Update')],['warn',L('Avertissement','Warning')]],a.kind);
 const inputs=codes.map((c,i)=>el('textarea',{rows:2,maxLength:300,value:a.text[i]})),link=el('input',{value:a.link,maxLength:300,placeholder:'#download'});
 const send=on=>save({op:'announce',on,kind:kind.value,text:inputs.map(x=>x.value),link:link.value.trim()},on?L('Annonce publiée.','Announcement published.'):L('Annonce retirée.','Announcement removed.')).then(ok=>ok&&draw());
 const announce=el('form',{class:'editor'},el('h3',{text:L('Annonce en haut du site','Announcement at the top of the site')}),
   el('p',{class:'hint',text:a.on?L('En ligne en ce moment.','Online now.'):L('Aucune annonce en ligne.','No announcement online.')}),
   field(L('Texte en français','Text in French'),inputs[0]),el('div',{class:'pair'},field(L('Type','Type'),kind),field(L('Lien au clic','Link on click'),link,data.me.owner?L('Facultatif. #download, #wiki/devblog ou https://…','Optional. #download, #wiki/devblog or https://…'):L('Facultatif. Une page du site, par exemple #download.','Optional. A page of the site, for example #download.'))),
   translations(c=>[field(L('Texte','Text'),inputs[codes.indexOf(c)])],a.text.slice(1).some(Boolean)),
   el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Publier','Publish')}),a.on?button(L('Retirer l’annonce','Remove announcement'),()=>send(false),'risk'):null));
 announce.onsubmit=e=>{e.preventDefault();send(true)};
 const tabs=[['servers',L('Serveurs','Servers')],['project',L('Projet','Project')],['download',L('Télécharger','Download')],['wiki','Wiki'],['bench',L('Votre PC est-il prêt ?','Is your PC ready?')]].map(([id,t])=>check(t,!data.site.hidden.includes(id),id));
 const nav=el('section',{class:'editor'},el('h3',{text:L('Onglets du site','Site tabs')}),el('p',{class:'hint',text:L('Un onglet décoché disparaît du menu. Son adresse directe reste accessible.','An unticked tab leaves the menu. Its direct address still works.')}),
   ...tabs.map(t=>t.box),el('div',{class:'actions'},button(L('Enregistrer les onglets','Save tabs'),()=>save({op:'tabs',hidden:tabs.filter(t=>!t.i.checked).map(t=>t.i.value)}),'main')));
 const theme=data.site.snow,mode=pickList([['auto',L('Automatique, chaque année','Automatic, every year')],['on',L('Activé maintenant','On now')],['off',L('Désactivé','Off')]],theme.mode);
 // The year in these fields only serves the date picker: the service keeps the day and the month.
 const year=new Date().getFullYear(),from=el('input',{type:'date',required:true,value:year+'-'+theme.from}),to=el('input',{type:'date',required:true,value:(theme.to<theme.from?year+1:year)+'-'+theme.to});
 const dates=el('div',{class:'pair'},field(L('Premier jour','First day'),from),field(L('Dernier jour','Last day'),to)),showDates=()=>dates.hidden=mode.value!=='auto';
 mode.onchange=showDates;showDates();
 const snow=el('form',{class:'editor'},el('h3',{text:L('Thème de Noël','Christmas theme')}),el('p',{class:'hint',text:L('Neige et flocons sur le site et VIceLink. Chaque visiteur peut les couper avec le bouton ❄.','Snow and flakes on the site and VIceLink. Each visitor can turn them off with the ❄ button.')}),
   field(L('Activation','Activation'),mode),dates,el('p',{class:'hint',text:L('En automatique, le thème revient chaque année aux mêmes jours. L’année choisie ne compte pas.','When automatic, the theme returns on the same days every year. The year you pick does not matter.')}),
   el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Enregistrer le thème','Save theme')})));
 snow.onsubmit=e=>{e.preventDefault();save({op:'snow',mode:mode.value,from:from.value.slice(5)||theme.from,to:to.value.slice(5)||theme.to})};
 page.replaceChildren(head(L('Annonce, menu, Noël','Announcement, menu, Christmas')),announce,nav,snow)
}

// --- Texts -----------------------------------------------------------------------------------------
let textSearch='',textChanged=false;
async function textsPage(){
 const {doc,app}=await siteFiles(),blog=new Set((/const devblog = `([^`]*)`/.exec(app)?.[1]||'').split(/\r?\n/).flatMap(l=>l.replace(/\\\\/g,'\\').split('|').slice(2)));
 const keys=new Set(Object.keys(data.site.texts)),walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
   const n=walker.currentNode,t=n.data.trim();
   if(t.length>1&&/\p{L}/u.test(t)&&!n.parentElement.closest('script,style,select')&&t.length<=4000)keys.add(t)
 }
 if(typeof phrases==='object')for(const k of Object.keys(phrases))if(!blog.has(k)&&k.trim()===k&&k.length<=4000)keys.add(k);
 const all=[...keys],list=el('div',{class:'rows'});
 const search=el('input',{type:'search',value:textSearch,placeholder:L('Tape quelques mots du texte à changer','Type a few words of the text to change')});search.setAttribute('aria-label',search.placeholder);
 const only=check(L('Déjà modifiés','Already changed'),textChanged);only.i.onchange=()=>{textChanged=only.i.checked;paint()};
 search.oninput=()=>{textSearch=search.value;paint()};
 function paint(){
   const q=textSearch.trim().toLowerCase();
   const rows=all.filter(k=>(!textChanged||Object.hasOwn(data.site.texts,k))&&(!q||k.toLowerCase().includes(q)||data.site.texts[k]?.some(x=>x.toLowerCase().includes(q))));
   list.replaceChildren(el('p',{class:'hint',text:rows.length+' '+L('textes','texts')+(rows.length>40?' · '+L('les 40 premiers sont affichés','first 40 shown'):'')}),...rows.slice(0,40).map(k=>{
     const own=data.site.texts[k];
     return el('article',{class:'row plain'},el('div',{},el('p',{class:'copy',text:own?.[0]||k}),own?el('small',{text:L('Modifié','Changed')}):null),
       el('div',{class:'tools'},button(L('Modifier','Edit'),()=>textEditor(k)),own?button(L('Rétablir l’original','Restore original'),async()=>{if(await save({op:'text',key:k,values:null}))draw()}):null))
   }))
 }
 paint();
 page.replaceChildren(head(L('Textes du site','Site texts'),L('Tous les textes des pages, wiki compris. Le devblog a sa propre page.','Every text of the pages, wiki included. The devblog has its own page.')),el('div',{class:'filters'},search,only.box),list)
}
function textEditor(key){
 const own=data.site.texts[key],known=typeof phrases==='object'&&Object.hasOwn(phrases,key)?phrases[key]:[];
 const inputs=codes.map((c,i)=>el('textarea',{rows:Math.min(8,2+Math.floor(key.length/90)),maxLength:4000,value:own?.[i]||(i?known[i-1]||'':key)}));
 const form=el('form',{class:'editor'},...codes.map((c,i)=>field(names[c],inputs[i])),el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Enregistrer','Save')}),button(L('Annuler','Cancel'),draw)));
 form.onsubmit=async e=>{
   e.preventDefault();
   // A language left as it was keeps following the site's files.
   const values=inputs.map((x,i)=>x.value.trim()===(i?known[i-1]||'':key)?'':x.value);
   if(values.every(v=>!v.trim())){if(!own||await save({op:'text',key,values:null}))draw();return}
   if(await save({op:'text',key,values}))draw()
 };
 page.replaceChildren(head(L('Modifier un texte','Edit a text'),L('Pense à changer aussi les autres langues.','Remember the other languages too.')),form);inputs[0].focus()
}
async function linksPage(){
 const {doc}=await siteFiles(),rows=new Map();
 for(const a of doc.querySelectorAll('a[href]')){
   const key=a.getAttribute('href');
   if(!/^https:/.test(key)||rows.has(key))continue;
   rows.set(key,a.textContent.trim().replace(/\s+/g,' ')||key)
 }
 const id=el('input',{maxLength:25,placeholder:'Client ID',autocomplete:'off'}),secret=el('input',{type:'password',maxLength:80,placeholder:'Client Secret',autocomplete:'off'}),keys=el('form',{class:'row plain'},el('div',{},el('strong',{text:L('Lier un compte Discord','Link a Discord account')}),el('p',{text:data.discord?L('Réglé. Les membres peuvent lier leur compte Discord.','Set. Members can link their Discord account.'):L('Sur discord.com/developers, crée une application, ajoute la redirection ','On discord.com/developers, create an application, add the redirect ')+location.origin+'/api/visocial/link-back'+L(', puis colle ici ses deux clés (page OAuth2).',', then paste its two keys here (OAuth2 page).')}),id,secret),el('div',{class:'tools'},el('button',{type:'submit',text:L('Enregistrer','Save')}),data.discord?button(L('Retirer','Remove'),async()=>{if(await save({op:'discordKeys'}))draw()},'risk'):null));
 keys.onsubmit=async e=>{e.preventDefault();if(await save({op:'discordKeys',id:id.value.trim(),secret:secret.value.trim()}))draw()};
 page.replaceChildren(head(L('Liens du site','Site links'),L('Téléchargements, Discord, code source. Toi seul peux les changer. Chaque nouvelle adresse doit commencer par https:// ou /.','Downloads, Discord, source code. Only you can change them. Each new address starts with https:// or /.')),
  el('div',{class:'rows'},...[...rows].map(([key,text])=>{
   const input=el('input',{value:data.site.links[key]||key,maxLength:500});input.setAttribute('aria-label',text);
   const form=el('form',{class:'row plain'},el('div',{},el('strong',{text}),input),el('div',{class:'tools'},el('button',{type:'submit',text:L('Enregistrer','Save')}),data.site.links[key]?button(L('Rétablir l’original','Restore original'),async()=>{if(await save({op:'link',key,value:null}))draw()}):null));
   form.onsubmit=async e=>{e.preventDefault();const v=input.value.trim();if(await save({op:'link',key,value:v===key?null:v}))draw()};
   return form
  })),...boss()?[keys]:[])
}

// --- Benchmarks --------------------------------------------------------------------------------------
async function benchPage(){
 const {app}=await siteFiles(),block=/const runs = \[([\s\S]*?)\n\s*\];/.exec(app)?.[1]||'';
 const fixed=[...block.matchAll(/gpu:'([^']+)',chip:'([^']+)',ram:(\d+),width:(\d+),height:(\d+),version:'([^']+)',fps:([\d.]+),low:([\d.]+)/g)]
   .map(m=>({gpu:m[1],chip:m[2],ram:+m[3],width:+m[4],height:+m[5],version:m[6],fps:+m[7],low:+m[8]}));
 const keyOf=r=>[r.gpu,r.chip,r.width+'x'+r.height,r.version,r.fps].join('|');
 const row=(r,own)=>{
   const key=keyOf(r),hidden=!own&&data.site.bench.hidden.includes(key);
   return el('article',{class:'row plain'+(hidden?' off':'')},el('div',{},el('strong',{text:r.gpu+' · '+r.width+' × '+r.height}),el('p',{text:r.fps+' FPS · 1 % low '+r.low}),el('small',{text:r.chip+' · '+r.ram+' GB · v'+r.version})),
    el('div',{class:'tools'},own?button(L('Modifier','Edit'),()=>benchEditor(r)):null,own?button(L('Supprimer','Delete'),async()=>{if(confirm(L('Supprimer cette mesure ?','Delete this result?'))&&await save({op:'dropBench',id:r.id}))draw()},'risk')
     :button(hidden?L('Afficher de nouveau','Show again'):L('Masquer','Hide'),async()=>{if(await save({op:'dropBench',key,hidden:!hidden}))draw()})))
 };
 page.replaceChildren(head('Benchmarks',L('Les mesures affichées dans « Votre PC est-il prêt ? ». Le rang se calcule tout seul.','The results shown in “Is your PC ready?”. The rank is worked out for you.'),button(L('Ajouter une mesure','Add a result'),()=>benchEditor(),'main')),
  el('div',{class:'rows'},...data.site.bench.runs.map(r=>row(r,true)),...fixed.map(r=>row(r,false))))
}
async function benchEditor(r={}){
 const {app}=await siteFiles(),known=id=>[...(new RegExp('const '+id+' = \\{([\\s\\S]*?)\\n\\s*\\};').exec(app)?.[1]||'').matchAll(/'([^']+)':/g)].map(m=>m[1]);
 const options=(id,list)=>el('datalist',{id},...list.map(v=>el('option',{value:v})));
 const make=(name,type,extra={})=>el('input',{type,required:true,value:r[name]??'',...extra});
 const f={gpu:make('gpu','text',{maxLength:60,list:'gpus'}),chip:make('chip','text',{maxLength:60,list:'cpus'}),ram:make('ram','number',{min:1,max:1024}),width:make('width','number',{min:640,max:16000}),height:make('height','number',{min:360,max:9000}),
  version:make('version','text',{maxLength:60}),fps:make('fps','number',{min:0.1,max:1000,step:0.1}),low:make('low','number',{min:0.1,max:1000,step:0.1})};
 const setup=el('input',{maxLength:300,value:r.settings||''}),report=el('textarea',{rows:6,value:(r.report||[]).join('\n')});
 const form=el('form',{class:'editor'},options('gpus',known('gpus')),options('cpus',known('cpus')),el('div',{class:'pair'},field(L('Carte graphique','Graphics card'),f.gpu),field(L('Processeur','Processor'),f.chip)),
  el('div',{class:'pair'},field(L('Mémoire (GB)','Memory (GB)'),f.ram),field(L('Version du moteur','Engine version'),f.version)),el('div',{class:'pair'},field(L('Largeur','Width'),f.width),field(L('Hauteur','Height'),f.height)),
  el('div',{class:'pair'},field(L('FPS moyens','Average FPS'),f.fps),field('1 % low',f.low)),field(L('Réglages','Settings'),setup),field(L('Rapport complet, une ligne par mesure','Full report, one line per result'),report),
  el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Enregistrer','Save')}),button(L('Annuler','Cancel'),draw)));
 form.onsubmit=async e=>{
   e.preventDefault();
   const run={gpu:f.gpu.value.trim(),chip:f.chip.value.trim(),version:f.version.value.trim(),settings:setup.value.trim(),report:report.value.split('\n').map(x=>x.trim()).filter(Boolean)};
   for(const k of ['ram','width','height','fps','low'])run[k]=Number(f[k].value);
   if(run.low>run.fps)return toast(L('Le 1 % low ne peut pas dépasser les FPS moyens.','The 1% low cannot be above the average FPS.'),true);
   if(await save({op:'bench',id:r.id,run}))draw()
 };
 page.replaceChildren(head(r.id?L('Modifier la mesure','Edit result'):L('Nouvelle mesure','New result')),form)
}

// --- VIceLink: members, channels, roles, servers -------------------------------------------------------
const publicId=id=>'vi:'+String(100000000000000000n+BigInt.asUintN(56,BigInt(id)*6364136223846793005n+1442695040888963407n));
const roleName=id=>({admin:L('Administrateur','Admin'),moderator:L('Modérateur','Moderator'),developer:L('Développeur','Developer'),supporter:'Supporter',member:L('Membre','Member'),banned:L('Banni','Banned')})[id]||data.roles.find(r=>r.id===id)?.name||id;
function membersPage(){
 const search=el('input',{type:'search',value:query,maxLength:24,placeholder:L('Pseudo','Username')});search.setAttribute('aria-label',L('Pseudo','Username'));
 const form=el('form',{class:'filters'},search,el('button',{type:'submit',text:L('Rechercher','Search')}));
 form.onsubmit=async e=>{e.preventDefault();query=search.value.trim();try{await load();draw()}catch(err){toast(problem(err),true)}};
 page.replaceChildren(head(L('Membres','Members'),L('Les 100 comptes les plus récents, ou ta recherche.','The 100 newest accounts, or your search.')),form,el('div',{class:'rows'},...data.users.map(u=>{
   const act=(label,op,muted,risk)=>button(label,async()=>{if(confirm(label+' · '+u.name+' ?')&&await save({id:u.id,op,...(muted===undefined?{}:{muted})},undefined,'moderate'))draw()},risk?'risk':'');
   const tools=[],free=u.id!==data.me.id&&!['admin','banned'].includes(u.role)&&(data.me.owner||!u.staff);
   if(data.me.owner&&u.role!=='admin'){
     const role=pickList([...data.roles.filter(r=>r.id!=='admin').map(r=>[r.id,roleName(r.id)]),['banned',roleName('banned')]],u.role);role.setAttribute('aria-label',L('Rôle de ','Role of ')+u.name);
     role.onchange=async()=>{if(confirm(u.name+' → '+role.selectedOptions[0].text+' ?')&&await save({op:'assign',id:u.id,role:role.value},undefined,'admin'))draw();else role.value=u.role};
     tools.push(role)
   }
   if(free)tools.push(act(u.chat?L('Rétablir l’écrit','Unmute chat'):L('Couper l’écrit','Mute chat'),'chat',!u.chat),act(u.voice?L('Rétablir le vocal','Unmute voice'):L('Couper le vocal','Mute voice'),'voice',!u.voice),
     act(L('Expulser','Kick'),'kick'),...(data.me.owner?[]:[act(L('Bannir','Ban'),'ban',undefined,true)]));
   return el('article',{class:'row plain'+(u.role==='banned'?' off':'')},el('div',{},el('strong',{text:u.name}),el('small',{text:roleName(u.role)+(u.team?' · '+L('accès au panneau','panel access'):'')+' · '+publicId(u.id)})),el('div',{class:'tools'},...tools))
 })))
}
function access(room,key,title){
 const every=check(L('Tout le monde','Everyone'),(room[key]||['*']).includes('*'),'*'),roles=data.roles.filter(r=>r.id!=='admin').map(r=>check(roleName(r.id),(room[key]||[]).includes(r.id),r.id));
 const sync=()=>roles.forEach(r=>r.i.disabled=every.i.checked);every.i.onchange=sync;sync();
 return {box:el('fieldset',{},el('legend',{text:title}),every.box,...roles.map(r=>r.box)),value:()=>every.i.checked?['*']:roles.filter(r=>r.i.checked).map(r=>r.i.value)}
}
function roomsPage(){
 page.replaceChildren(head(L('Salons de VIceLink','VIceLink channels'),L('Supprimer un salon cache son historique.','Deleting a channel hides its history.'),button(L('Nouveau salon','New channel'),()=>roomEditor(),'main')),
  el('div',{class:'rows'},...data.rooms.map(r=>el('article',{class:'row plain'},el('div',{},el('strong',{text:r.name}),el('small',{text:r.category+' · '+(r.cap?L('vocal, ','voice, ')+r.cap+L(' places',' slots'):L('texte','text'))+(r.read.includes('*')?'':' · '+L('accès limité','restricted'))})),
   el('div',{class:'tools'},button(L('Modifier','Edit'),()=>roomEditor(r)),r.id==='general'?null:button(L('Supprimer','Delete'),async()=>{if(confirm(L('Supprimer le salon ','Delete channel ')+r.name+' ?')&&await save({op:'dropRoom',id:r.id}))draw()},'risk'))))))
}
function roomEditor(r={}){
 const name=el('input',{maxLength:36,required:true,value:r.name||''}),category=el('input',{maxLength:28,required:true,value:r.category||'Community',list:'groups'});
 const kind=pickList([['text',L('Texte','Text')],['voice',L('Vocal','Voice')]],r.cap?'voice':'text'),cap=el('input',{type:'number',min:2,max:16,value:r.cap||8});kind.disabled=!!r.id;
 const places=field(L('Places','Slots'),cap),show=()=>places.hidden=kind.value==='text';kind.onchange=show;show();
 const read=access(r,'read',L('Qui peut lire ou voir','Who can read or view')),write=access(r,'write',L('Qui peut écrire ou rejoindre','Who can write or join'));
 const form=el('form',{class:'editor'},el('datalist',{id:'groups'},...[...new Set(data.rooms.map(x=>x.category))].map(v=>el('option',{value:v}))),el('div',{class:'pair'},field(L('Nom','Name'),name),field(L('Catégorie','Category'),category)),
  el('div',{class:'pair'},field(L('Type','Type'),kind),places),read.box,write.box,el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Enregistrer','Save')}),button(L('Annuler','Cancel'),draw)));
 form.onsubmit=async e=>{e.preventDefault();if(await save({op:'room',id:r.id,name:name.value,category:category.value,cap:kind.value==='text'?0:Number(cap.value),read:read.value(),write:write.value()}))draw()};
 page.replaceChildren(head(r.id?L('Modifier le salon','Edit channel'):L('Nouveau salon','New channel')),form)
}
function rolesPage(){
 page.replaceChildren(head(L('Rôles','Roles'),L('Un rôle sert aux accès des salons. Pour ouvrir ce panneau à quelqu’un, va dans Équipe.','A role controls channel access. To open this panel to someone, go to Team.'),button(L('Nouveau rôle','New role'),()=>roleEditor(),'main')),
  el('div',{class:'rows'},...data.roles.map(r=>el('article',{class:'row plain'},el('div',{},el('strong',{text:roleName(r.id)}),el('small',{text:r.moderate?L('Peut supprimer des messages','Can remove messages'):L('Sans modération','No moderation')})),
   el('div',{class:'tools'},...(r.id.startsWith('r-')?[button(L('Modifier','Edit'),()=>roleEditor(r)),button(L('Supprimer','Delete'),async()=>{if(confirm(L('Supprimer le rôle ','Delete role ')+r.name+' ?')&&await save({op:'dropRole',id:r.id},undefined,'admin'))draw()},'risk')]:[]))))))
}
function roleEditor(r={}){
 const name=el('input',{maxLength:28,required:true,value:r.name||''}),mod=check(L('Peut supprimer les messages','Can remove messages'),!!r.moderate);
 const form=el('form',{class:'editor'},field(L('Nom','Name'),name),mod.box,el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Enregistrer','Save')}),button(L('Annuler','Cancel'),draw)));
 form.onsubmit=async e=>{e.preventDefault();if(await save({op:'role',id:r.id,name:name.value,moderate:mod.i.checked},undefined,'admin'))draw()};
 page.replaceChildren(head(r.id?L('Modifier le rôle','Edit role'):L('Nouveau rôle','New role')),form)
}
function serversPage(){
 page.replaceChildren(head(L('Serveurs','Servers'),L('Bloquer un serveur invalide sa clé et le retire de la liste publique. Pour revenir, son propriétaire devra générer une nouvelle clé.','Blocking a server voids its key and removes it from the public list. To return, its owner has to generate a new key.')),
  el('div',{class:'rows'},...data.hosts.map(h=>{
   const plan=()=>{
     const keys=pickList(Array.from({length:10},(_,i)=>[String(i+1),String(i+1)]),String(h.plan.keys));
     const form=el('form',{class:'editor'},el('p',{class:'hint',text:L('Une clé par serveur. C’est gratuit : chaque compte a jusqu’à 1024 joueurs par serveur.','One key per server. Free of charge: every account has up to 1024 players per server.')}),field(L('Nombre de clés','Number of keys'),keys),
       el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Enregistrer','Save')}),button(L('Annuler','Cancel'),draw)));
     form.onsubmit=async e=>{e.preventDefault();if(await save({op:'serverPlan',uid:h.uid,keys:Number(keys.value)},undefined,'admin'))draw()};
     page.replaceChildren(head(L('Clés de ','Keys of ')+h.owner,publicId(h.uid)),form)
   };
   return el('article',{class:'row plain'+(h.blocked?' off':'')},el('div',{},el('strong',{text:h.name}),el('small',{text:h.owner+' · '+h.plan.keys+L(' clé(s)',' key(s)')+' · '+(h.blocked?L('bloqué','blocked'):h.active?L('clé active','active key'):L('sans clé','no key'))+(h.seen?' · '+L('dernier démarrage ','last start ')+day(h.seen):'')})),
    el('div',{class:'tools'},data.me.owner?button(L('Clés','Keys'),plan):null,button(h.blocked?L('Débloquer','Unblock'):L('Bloquer','Block'),async()=>{if(confirm((h.blocked?L('Débloquer ','Unblock '):L('Bloquer ','Block '))+h.name+' ?')&&await save({op:'blockHost',id:h.id,blocked:!h.blocked}))draw()},h.blocked?'':'risk')))
  }),...(data.hosts.length?[]:[el('p',{class:'empty',text:L('Aucun serveur enregistré.','No servers registered.')})])))
}

// --- Team and log ------------------------------------------------------------------------------------------
function teamPage(){
 page.replaceChildren(head(L('Équipe','Team'),L('Choisis qui entre dans ce panneau et ce que chacun peut changer. Les liens de téléchargement, les rôles, l’équipe et le journal restent à toi seul.','Choose who can enter this panel and what each person can change. Download links, roles, the team and the log stay yours alone.'),el('div',{class:'tools'},button(L('Ajouter un visiteur','Add a visitor'),()=>teamEditor({areas:['view']})),button(L('Ajouter quelqu’un','Add someone'),()=>teamEditor(),'main'))),
  el('div',{class:'rows'},...data.team.map(m=>el('article',{class:'row plain'},el('div',{},el('strong',{text:m.name}),el('p',{text:m.areas.map(a=>areaNames[a]).join(', ')}),el('small',{text:roleName(m.role)})),
   el('div',{class:'tools'},button(L('Modifier les droits','Edit rights'),()=>teamEditor(m)),button(L('Retirer l’accès','Remove access'),async()=>{if(confirm(L('Retirer l’accès de ','Remove access for ')+m.name+' ?')&&await save({op:'team',name:m.name,areas:[]},L('Accès retiré.','Access removed.')))draw()},'risk')))),
   ...(data.team.length?[]:[el('p',{class:'empty',text:L('Tu es seul dans l’équipe.','You are alone on the team.')})])))
}
function teamEditor(m={}){
 const name=el('input',{maxLength:24,required:true,value:m.name||'',readOnly:!!m.name}),areas=Object.entries(areaNames).map(([id,t])=>check(t,m.areas?m.areas.includes(id):id==='devblog',id)),mod=check(L('Donner aussi le rôle Modérateur sur VIceLink','Also give the Moderator role on VIceLink'),!m.name);
 const form=el('form',{class:'editor'},field(L('Pseudo VIceLink','VIceLink username'),name,L('La personne doit déjà avoir un compte.','The person needs an account first.')),el('fieldset',{},el('legend',{text:L('Peut changer','Can change')}),...areas.map(a=>a.box)),m.role==='moderator'?null:mod.box,
  el('div',{class:'actions'},el('button',{type:'submit',class:'main',text:L('Enregistrer','Save')}),button(L('Annuler','Cancel'),draw)));
 // Visitor stands alone: the other rights are cleared while it is ticked.
 const view=areas.find(a=>a.i.value==='view').i,alone=()=>{for(const {i} of [...areas,mod])if(i!==view){if(view.checked)i.checked=false;i.disabled=view.checked}};
 view.onchange=alone;alone();
 form.onsubmit=async e=>{
   e.preventDefault();const list=areas.filter(a=>a.i.checked).map(a=>a.i.value);
   if(!list.length)return toast(L('Coche au moins un droit.','Tick at least one right.'),true);
   if(await save({op:'team',name:name.value,areas:list,moderator:mod.i.checked&&m.role!=='moderator'}))draw()
 };
 page.replaceChildren(head(m.name?L('Droits de ','Rights of ')+m.name:L('Ajouter quelqu’un','Add someone')),form)
}
// Everything done on the site and in VIceLink, the newest first; it reads itself again while it is open.
let logKind='',logSearch='',logTimer;
async function logPage(){
 if(!boss())return teamLog();
 const kinds=[['',L('Tout','All')],['accounts',L('Comptes','Accounts')],['messages',L('Messages et vocal','Messages and voice')],['clubs',L('Communautés','Communities')],['mods','Mods'],['game',L('Jeu et serveurs','Game and servers')],['site','Site'],['team',L('Équipe','Team')]];
 const names=Object.fromEntries(kinds),pick=pickList(kinds,logKind),search=el('input',{type:'search',value:logSearch,maxLength:60,placeholder:L('Pseudo, action, communauté…','Name, action, community…')}),rows=el('tbody'),sum=el('p',{class:'hint'}),none=el('p',{class:'empty',text:L('Rien pour l’instant.','Nothing yet.'),hidden:true});
 pick.setAttribute('aria-label',L('Type','Type'));search.setAttribute('aria-label',search.placeholder);let last=0,first=0;
 const line=l=>el('tr',{},el('td',{text:day(l.ts)}),el('td',{text:l.name||'–'}),el('td',{},el('span',{class:'tag',text:names[l.kind]||l.kind})),el('td',{text:l.action}),el('td',{text:l.detail}));
 const ask=async before=>{const r=await fetch('/api/visocial/panel?journal=1&'+new URLSearchParams({kind:logKind,q:logSearch,before}),{cache:'no-store'});if(!r.ok)throw Error();return r.json()};
 const more=button(L('Voir plus','Show more'),async()=>{const {rows:next}=await ask(last);rows.append(...next.map(line));last=next.at(-1)?.id||last;more.hidden=next.length<100});
 const fill=async()=>{const d=await ask(0);if(!rows.isConnected&&first)return;if((d.rows[0]?.id||0)===first&&first)return;first=d.rows[0]?.id||0;rows.replaceChildren(...d.rows.map(line));last=d.rows.at(-1)?.id||0;more.hidden=d.rows.length<100;none.hidden=!!d.rows.length;
   sum.textContent=L('Ces dernières 24 heures : ','Last 24 hours: ')+(kinds.slice(1).filter(([k])=>d.today[k]).map(([k,t])=>t+' '+d.today[k]).join(' · ')||'0')};
 pick.onchange=()=>{logKind=pick.value;first=0;fill()};let wait;search.oninput=()=>{clearTimeout(wait);wait=setTimeout(()=>{logSearch=search.value.trim();first=0;fill()},250)};
 page.replaceChildren(head(L('Journal','Log'),L('Tout ce qui se passe sur le site et dans VIceLink, gardé 30 jours. Le contenu des messages, les messages privés et les amis n’y sont jamais.','Everything that happens on the site and in VIceLink, kept 30 days. What messages say, private messages and friends are never in it.')),
  el('div',{class:'bar'},pick,search),sum,el('div',{class:'table'},el('table',{},el('thead',{},el('tr',{},...[L('Date','Date'),L('Qui','Who'),'Type','Action',L('Détail','Detail')].map(t=>el('th',{text:t})))),rows)),none,more);
 await fill();clearInterval(logTimer);logTimer=setInterval(()=>{if(!rows.isConnected)return clearInterval(logTimer);if(!document.hidden&&scrollY<200)fill().catch(()=>{})},10000)
}
function teamLog(){
 page.replaceChildren(head(L('Journal','Log'),L('Les 200 derniers changements faits depuis le panneau ou la modération.','The last 200 changes made from the panel or by moderation.')),
  el('div',{class:'table'},el('table',{},el('thead',{},el('tr',{},...[L('Date','Date'),L('Qui','Who'),'Action',L('Détail','Detail')].map(t=>el('th',{text:t})))),el('tbody',{},...data.log.map(l=>el('tr',{},el('td',{text:day(l.ts)}),el('td',{text:l.name}),el('td',{text:l.action}),el('td',{text:l.detail})))))),
  ...(data.log.length?[]:[el('p',{class:'empty',text:L('Rien pour l’instant.','Nothing yet.')})]))
}
ready=true;draw()
})();
