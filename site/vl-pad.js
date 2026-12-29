// A controller drives the whole page (29/12/2026, the user), as the launcher and the game: Xbox and PlayStation pads, by the browser's own
// Gamepad interface. Left stick or d-pad: the nearest box that way. A: press. B: back. X: its menu. Y: search. LB / RB: the pages.
// LT / RT: the channels before and after. Right stick: scroll. View: mic. Menu: options. Left stick pressed: sound. Right stick pressed:
// the list of the shortcuts. A text box opens a keyboard on the screen. Nothing here runs while no pad is used.
(()=>{
const lang=()=>['fr','en','de','es','it','ru'].indexOf(document.documentElement.lang),w=(...a)=>a[Math.max(0,lang())]||a[0];
const can='a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex="0"],[role=button],[role=menuitem],[contenteditable=true]';
let box=null,ring,bar,board,help,used=false,pad=null,lastUse=0,typing=null,shift=false,digits=false;const held=new Map(),before=new Map();
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const ps=()=>/054c|sony|dualsense|dualshock|playstation|wireless controller/i.test(pad?.id||'');
const name=k=>(ps()?{a:'✕',b:'○',x:'□',y:'△',lb:'L1',rb:'R1',lt:'L2',rt:'R2',view:'Create',menu:'Options',l3:'L3',r3:'R3'}:{a:'A',b:'B',x:'X',y:'Y',lb:'LB',rb:'RB',lt:'LT',rt:'RT',view:'View',menu:'Menu',l3:'L3',r3:'R3'})[k];
// What stands above everything else is the only thing reached: a menu, a window, then the page.
function layer(){
  if(help)return help;if(board)return board;
  const open=[...document.querySelectorAll('.our-menu,dialog[open]')].filter(seen);
  return open.find(n=>n.classList.contains('our-menu'))||open.at(-1)||document.body
}
function seen(n){if(!n.isConnected||n.closest('[inert]'))return false;const r=n.getBoundingClientRect();if(r.width<4||r.height<4)return false;return n.checkVisibility?n.checkVisibility({checkOpacity:false,checkVisibilityCSS:true}):getComputedStyle(n).visibility!=='hidden'}
const list=()=>[...layer().querySelectorAll(can)].filter(n=>!n.disabled&&seen(n)&&!n.closest('.pad-bar')&&!(n.parentElement?.closest('button,a[href]')&&layer().contains(n.parentElement)));
const inView=r=>r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth;
function wear(n,quiet){
  box?.classList.remove('pad-focus');box=n;if(!n){ring.hidden=true;return}
  n.classList.add('pad-focus');if(!quiet)n.scrollIntoView({block:'nearest',inline:'nearest'});
  if(!n.matches('input,textarea,[contenteditable=true]'))n.focus({preventScroll:true});place()
}
function place(){if(!used||!box||!box.isConnected||!seen(box)){ring.hidden=true;return}
  const top=box.closest('dialog,[popover]')||document.body;if(ring.parentNode!==top)top.append(ring);
  const r=box.getBoundingClientRect();ring.hidden=false;ring.style.cssText=`left:${r.left-4}px;top:${r.top-4}px;width:${r.width+8}px;height:${r.height+8}px`;
  if(ring.offsetParent||top!==document.body){const q=ring.getBoundingClientRect();if(Math.abs(q.left-(r.left-4))>2||Math.abs(q.top-(r.top-4))>2){ring.style.left=2*(r.left-4)-q.left+'px';ring.style.top=2*(r.top-4)-q.top+'px'}}
}
function first(){const all=list(),top=layer();return all.find(n=>n.matches('.active,[aria-pressed=true],.primary')&&inView(n.getBoundingClientRect()))||all.find(n=>top!==document.body?n.id!=='closeDialog':inView(n.getBoundingClientRect()))||all[0]}
function go(dir){
  if(box&&box.isConnected&&layer().contains(box)){
    // A slider takes left and right for itself.
    if(box.matches('input[type=range]')&&(dir==='left'||dir==='right')){dir==='right'?box.stepUp():box.stepDown();box.dispatchEvent(new Event('input',{bubbles:true}));box.dispatchEvent(new Event('change',{bubbles:true}));return}
  }
  if(!box||!seen(box)||!layer().contains(box))return wear(first());
  const a=box.getBoundingClientRect(),x=dir==='left'||dir==='right',s=dir==='right'||dir==='down'?1:-1;let best=null,score=Infinity;
  for(const n of list()){
    if(n===box||box.contains(n)||n.contains(box))continue;const b=n.getBoundingClientRect();
    const ahead=x?(s>0?b.left-a.right:a.left-b.right):(s>0?b.top-a.bottom:a.top-b.bottom);
    const middle=x?((b.left+b.right)-(a.left+a.right))*s:((b.top+b.bottom)-(a.top+a.bottom))*s;
    if(middle<=2||ahead<-Math.min(x?a.width:a.height,x?b.width:b.height)*.5)continue;
    const lo=x?Math.max(a.top,b.top):Math.max(a.left,b.left),hi=x?Math.min(a.bottom,b.bottom):Math.min(a.right,b.right),off=hi>lo?0:lo-hi;
    const drift=Math.abs(x?(a.top+a.bottom-b.top-b.bottom)/2:(a.left+a.right-b.left-b.right)/2),v=Math.max(0,ahead)+off*3+drift*(off?1:.2);
    if(v<score){score=v;best=n}
  }
  if(best)wear(best);else if(!x)scroller()?.scrollBy({top:s*160,behavior:'smooth'})
}
function scroller(){for(let n=box&&box.isConnected?box:layer();n;n=n.parentElement){const o=getComputedStyle(n).overflowY;if((o==='auto'||o==='scroll')&&n.scrollHeight>n.clientHeight+4)return n}
  const feeds=['#feed','#explore','#content'].map(q=>document.querySelector(q)).filter(n=>n&&seen(n)&&n.scrollHeight>n.clientHeight+4);return feeds.at(-1)||document.scrollingElement}
const text=n=>n.matches('textarea,[contenteditable=true],input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]):not([type=button]):not([type=submit])');
function press(){if(!box||!seen(box)||!layer().contains(box))return wear(first());if(text(box))return write(box);if(box.matches('select'))return choose(box);const n=box;n.click();setTimeout(()=>{if(!n.isConnected||!seen(n)||!layer().contains(n)){const again=n.id&&document.getElementById(n.id);wear(again&&seen(again)?again:first())}else place()},180)}
// The choices of a list, one under the other: the browser's own cannot be opened by a controller.
function choose(n){
  help=make('div','pad-help pad-choice');const close=v=>{help.remove();help=null;if(v!==undefined&&v!==n.value){n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}))}setTimeout(()=>wear(n.isConnected&&seen(n)?n:first()),60)};help.close=close;
  for(const o of n.options){if(o.disabled||o.hidden)continue;const b=make('button',o.selected?'active':'',o.textContent);b.type='button';b.onclick=()=>close(o.value);help.append(b)}
  (n.closest('dialog,[popover]')||document.body).append(help);wear(help.querySelector('.active')||help.querySelector('button'))
}
function back(){
  if(help)return help.close?help.close():hint(false);if(board)return write(null);
  const menu=[...document.querySelectorAll('.our-menu')].find(seen),dialog=[...document.querySelectorAll('dialog[open]')].at(-1);
  if(menu||!dialog){const e=new KeyboardEvent('keydown',{key:'Escape',code:'Escape',keyCode:27,bubbles:true,cancelable:true});(menu||document.activeElement||document.body).dispatchEvent(e);if(menu&&menu.isConnected&&menu.matches(':popover-open'))menu.hidePopover();if(!menu&&!e.defaultPrevented&&history.length>1)history.back()}
  else{const e=new Event('cancel',{cancelable:true});if(dialog.dispatchEvent(e))dialog.close()}
  setTimeout(()=>wear(first()),220)
}
function context(){if(!box)return;const r=box.getBoundingClientRect();box.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,button:2}));setTimeout(()=>{if(layer()!==document.body)wear(first())},80)}
function step(q,d){const all=[...document.querySelectorAll(q)].filter(seen);if(!all.length)return;const at=all.findIndex(n=>n.matches('.active,[aria-current=page],[aria-pressed=true],[aria-selected=true]')),n=all[at<0?(d>0?0:all.length-1):(at+d+all.length)%all.length];n.click();setTimeout(()=>{const again=[...document.querySelectorAll(q)].filter(seen).find(x=>x.matches('.active,[aria-current=page]'));wear(again||(n.isConnected?n:first()))},200)}
const hit=id=>{const n=document.getElementById(id);if(n&&seen(n)&&!n.disabled){n.click();return true}};
const pages=()=>layer()!==document.body&&document.querySelector('.options-nav')?'.options-nav button':document.querySelector('#pages .page-tab')?'#pages .page-tab:not(:first-child)':'nav a';
const acts={
  0:press,1:back,2:context,
  3:()=>{const s=[...layer().querySelectorAll('input[type=search]')].find(seen);if(s){wear(s);write(s)}},
  4:()=>step(pages(),-1),5:()=>step(pages(),1),6:()=>step('#rooms a,#rooms button.room,.dm-side button',-1),7:()=>step('#rooms a,#rooms button.room,.dm-side button',1),
  8:()=>hit('mic'),9:()=>{if(layer()===document.body)hit('options');setTimeout(()=>wear(first()),300)},10:()=>hit('sound'),11:()=>hint(!help),
  12:()=>go('up'),13:()=>go('down'),14:()=>go('left'),15:()=>go('right')
};
// --- The keyboard on the screen
const rows={fr:['azertyuiop','qsdfghjklm','wxcvbn\'éèà'],en:['qwertyuiop','asdfghjkl\'','zxcvbnm,.?'],de:['qwertzuiopü','asdfghjklöä','yxcvbnmß,.'],es:['qwertyuiop','asdfghjklñ','zxcvbnmáéó'],it:['qwertyuiop','asdfghjklò','zxcvbnmàèù'],ru:['йцукенгшщзх','фывапролджэ','ячсмитьбюъё']},signs=['1234567890','@#&-_()/:;','.,?!\'"+*=%'];
function put(s){const n=typing;if(!n)return;
  if(n.isContentEditable){n.focus();document.execCommand(s===null?'delete':'insertText',false,s||'')}
  else{let a=n.value.length,b=a;try{a=n.selectionStart??a;b=n.selectionEnd??b}catch{}
    if(s===null){if(a===b)a=Math.max(0,a-1);s=''}if(n.maxLength>=0&&n.value.length-(b-a)+s.length>n.maxLength)return;
    const set=Object.getOwnPropertyDescriptor(n.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value').set;set.call(n,n.value.slice(0,a)+s+n.value.slice(b));try{n.setSelectionRange(a+s.length,a+s.length)}catch{}
    n.dispatchEvent(new InputEvent('input',{bubbles:true,data:s||null,inputType:s?'insertText':'deleteContentBackward'}))}
  show()}
const show=()=>{const v=typing.isContentEditable?typing.textContent:typing.value,o=board.querySelector('output');o.textContent=(typing.type==='password'?'•'.repeat(v.length):v)||typing.placeholder||typing.getAttribute('aria-label')||''};
function write(n){
  if(!n){const was=typing;typing=null;board?.remove();board=null;if(was)was.dispatchEvent(new Event('change',{bubbles:true}));wear(was?.isConnected?was:first());return}
  board?.remove();typing=n;n.focus({preventScroll:true});board=make('div','pad-board');board.setAttribute('role','dialog');board.setAttribute('aria-label',w('Clavier à l’écran','On-screen keyboard','Bildschirmtastatur','Teclado en pantalla','Tastiera su schermo','Экранная клавиатура'));
  board.append(make('output'));
  const key=(label,fn,cls)=>{const b=make('button',cls,label);b.type='button';b.onclick=fn;return b},again=()=>{const at=[...board.querySelectorAll('button')].indexOf(box);write(typing);wear(board.querySelectorAll('button')[at]||board.querySelector('button'),true)};
  for(const line of digits||n.type==='number'?signs:rows[document.documentElement.lang]||rows.en){const r=make('div');for(const c of line){const s=shift?c.toUpperCase():c;r.append(key(s,()=>{put(s);if(shift){shift=false;again()}}))}board.append(r)}
  const last=make('div');last.append(key('⇧',()=>{shift=!shift;again()},shift?'on':''),key(digits?'abc':'123',()=>{digits=!digits;again()}),key(w('Espace','Space','Leer','Espacio','Spazio','Пробел')+' '+name('y'),()=>put(' '),'wide'),key('⌫ '+name('x'),()=>put(null)));
  const send=()=>{const t=typing,f=t.form;write(null);if(f?.requestSubmit&&(t.tagName==='TEXTAREA'||t.type!=='search'))f.requestSubmit();else t.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true,cancelable:true}))};
  if(n.form||n.type==='search')last.append(key(w('Valider','Send','Senden','Enviar','Invia','Готово')+' '+name('menu'),send,'primary'));last.append(key(w('Fermer','Close','Schließen','Cerrar','Chiudi','Закрыть')+' '+name('b'),()=>write(null)));board.append(last);board.send=send;
  (n.closest('dialog,[popover]')||document.body).append(board);show();wear(board.querySelector('button'),true);n.scrollIntoView({block:'center'})
}
const typeActs={2:()=>put(null),3:()=>put(' '),4:()=>move(-1),5:()=>move(1),9:()=>board.send(),10:()=>board.querySelector('div:last-child button').click()};
const move=d=>{try{const p=Math.max(0,typing.selectionStart+d);typing.setSelectionRange(p,p)}catch{}};
// --- The shortcuts, at the foot of the page and in full
const words=()=>[['a',w('Choisir','Select','Wählen','Elegir','Scegli','Выбрать')],['b',w('Retour','Back','Zurück','Atrás','Indietro','Назад')],['x',w('Menu','Menu','Menü','Menú','Menu','Меню')],['y',w('Chercher','Search','Suchen','Buscar','Cerca','Поиск')],['lb','rb',w('Pages','Pages','Seiten','Páginas','Pagine','Страницы')],['r3',w('Raccourcis','Shortcuts','Kürzel','Atajos','Scorciatoie','Команды')]];
const every=()=>[...words().slice(0,5),['lt','rt',w('Salon d’avant et d’après','Previous and next channel','Voriger und nächster Kanal','Canal anterior y siguiente','Canale precedente e successivo','Предыдущий и следующий канал')],['view',w('Micro','Mic','Mikro','Micro','Microfono','Микрофон')],['l3',w('Son du vocal','Voice sound','Ton des Sprachkanals','Sonido de voz','Audio vocale','Звук голоса')],['menu',w('Options, ou valider au clavier','Options, or send from the keyboard','Optionen oder Tastatur bestätigen','Opciones, o enviar desde el teclado','Opzioni, o invia dalla tastiera','Настройки или отправка с клавиатуры')]];
const sign=row=>{const s=make('span');row.slice(0,-1).forEach(k=>s.append(make('kbd','',name(k))));s.append(make('i','',row.at(-1)));return s};
function hint(on){help?.remove();help=null;if(!on)return wear(first());help=make('div','pad-help');const close=make('button','primary',w('Fermer','Close','Schließen','Cerrar','Chiudi','Закрыть'));close.onclick=()=>hint(false);
  help.append(make('b','',w('À la manette','With a controller','Mit dem Controller','Con el mando','Con il controller','С геймпадом')),...every().map(sign),close);([...document.querySelectorAll('dialog[open]')].at(-1)||document.body).append(help);wear(close)}
function use(on){
  if(on===used)return;used=on;document.documentElement.classList.toggle('pad',on);
  if(!on){box?.classList.remove('pad-focus');ring.hidden=true;bar.hidden=true;return}
  bar.replaceChildren(...words().map(sign));bar.hidden=false
}
function poll(){
  requestAnimationFrame(poll);if(document.hidden||!document.hasFocus())return;let pads;try{pads=navigator.getGamepads()}catch{return}
  const now=performance.now();
  for(const p of pads){
    if(!p)continue;const was=before.get(p.index)||[],is=p.buttons.map(b=>b.pressed||b.value>.6);
    // Pressed before the page had the front: not for the page.
    if(!before.has(p.index)){before.set(p.index,is);continue}
    const [x,y]=[p.axes[0]||0,p.axes[1]||0];if(Math.hypot(x,y)>.6){const i=Math.abs(x)>Math.abs(y)?(x>0?15:14):(y>0?13:12);is[i]=true}
    is.forEach((d,i)=>{const k=p.index+'-'+i,arrow=i>=12&&i<=15||board&&(i===2||i===4||i===5);
      if(d&&!was[i]){pad=p;lastUse=now;const fresh=!used;use(true);held.set(k,now+340);if(fresh&&i>=12&&i<=15&&(!box||!seen(box)))return wear(first());
        // Over the game the launcher itself takes "back" to return to it.
        if(i===1&&document.documentElement.classList.contains('in-game')&&!board&&!help&&layer()===document.body)return;
        (board&&typeActs[i]||(board&&(i===6||i===7||i===8||i===11)?()=>{}:acts[i]))?.()}
      else if(d&&arrow&&now>=(held.get(k)||Infinity)){held.set(k,now+110);(board&&typeActs[i]||acts[i])()}
      else if(!d)held.delete(k)});
    before.set(p.index,is);
    const s=p.axes[3]||0;if(Math.abs(s)>.2){lastUse=now;if(used){scroller()?.scrollBy(0,s*Math.abs(s)*26)}}
  }
  if(used)place()
}
addEventListener('DOMContentLoaded',()=>{
  ring=make('div','pad-ring');ring.hidden=true;ring.setAttribute('aria-hidden','true');bar=make('div','pad-bar');bar.hidden=true;document.body.append(ring,bar);
  // The mouse or the keys again: the controller's marks go.
  addEventListener('pointerdown',e=>{if(e.isTrusted)use(false)},true);addEventListener('pointermove',e=>{if(used&&e.isTrusted&&performance.now()-lastUse>700&&Math.abs(e.movementX)+Math.abs(e.movementY)>3)use(false)},{passive:true});addEventListener('keydown',e=>{if(e.isTrusted&&used){if(board)write(null);use(false)}},true);
  addEventListener('gamepaddisconnected',e=>{before.delete(e.gamepad.index);if(pad?.index===e.gamepad.index){if(board)write(null);use(false)}});
  let running=false;const start=()=>{if(!running){running=true;requestAnimationFrame(poll)}};addEventListener('gamepadconnected',start);try{if([...navigator.getGamepads()].some(Boolean))start()}catch{}
})
})();
