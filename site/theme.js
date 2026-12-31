// The site's two looks: Dusk (violet, the first) and Ocean (night blue). Kept in this browser; VIceLink keeps it with
// the account (visocial.js, `data-ui`) and says it here. Loaded in the head, so that no page is seen in the other look.
(()=>{
 const root=document.documentElement,key='vi-theme',looks=['crepuscule','ocean'];
 const kept=()=>{try{return localStorage.getItem(key)}catch{return null}};
 const wear=(look,keep=true)=>{
  if(!looks.includes(look))look=looks[0];
  root.dataset.theme=look;dispatchEvent(new Event('vi-look'));
  if(keep)try{localStorage.setItem(key,look)}catch{}
  for(const b of document.querySelectorAll('.theme-pick'))name(b)
 };
 const words={fr:['Thème','Crépuscule','Océan'],en:['Theme','Dusk','Ocean'],de:['Design','Dämmerung','Ozean'],es:['Tema','Crepúsculo','Océano'],it:['Tema','Crepuscolo','Oceano'],ru:['Тема','Сумерки','Океан']};
 const say=()=>words[(root.lang||navigator.language||'en').slice(0,2)]||words.en;
 const name=b=>{const w=say(),at=looks.indexOf(root.dataset.theme);b.title=b.ariaLabel=`${w[0]} : ${w[1+(at<0?0:at)]}`};
 // The launcher gives its own choice in the address: ?look=ocean
 const told=new URLSearchParams(location.search).get('look');
 if(looks.includes(told))wear(told);else wear(kept(),false);
 // What another page of the site just chose.
 addEventListener('storage',e=>{if(e.key===key&&root.dataset.theme)wear(e.newValue,false)});
 window.viTheme={wear,chosen:()=>looks.includes(kept())?kept():null,off(){delete root.dataset.theme},looks,words:say};
 addEventListener('DOMContentLoaded',()=>{
  const place=document.querySelector('.status-right .locale')||document.querySelector('body>header>select#language')||document.querySelector('#theme-place');
  if(!place)return;
  const b=document.createElement('button');b.type='button';b.className='theme-pick';b.innerHTML='<i></i><i></i>';
  b.onclick=()=>wear(looks[(looks.indexOf(root.dataset.theme)+1)%looks.length]);
  place.before(b);name(b);
  new MutationObserver(()=>name(b)).observe(root,{attributes:true,attributeFilter:['lang']})
 })
})();
