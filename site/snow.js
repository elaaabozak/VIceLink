// Christmas theme (snow) for the site and VIceLink. Every year from 1 December to 1 January included, without
// anything to do. The site panel changes the dates, or turns it on or off by hand.
// It never takes a click, stops when the page is hidden and respects the system's reduced motion setting.
(()=>{
 const roofs='.view-section.active .neon-card,.vs-card,#rail,#chat,#right>section';
 let canvas,ctx,flakes=[],frame=0,last=0,theme={mode:'auto',from:'12-01',to:'01-01'},user='on',width=0,height=0;
 try{user=localStorage.getItem('vimp-snow')||'on'}catch{}
 const still=matchMedia('(prefers-reduced-motion:reduce)');
 const season=()=>{
   const d=new Date(),day=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),{from,to}=theme;
   return from<=to?day>=from&&day<=to:day>=from||day<=to
 };
 const allowed=()=>theme.mode==='on'||theme.mode==='auto'&&season();
 const sprite=document.createElement('canvas');
 // One six-branch flake drawn once, then stamped at every size.
 (()=>{
   sprite.width=sprite.height=64;const c=sprite.getContext('2d');
   c.translate(32,32);c.strokeStyle='white';c.lineWidth=4.6;c.lineCap='round';
   for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-27);c.moveTo(0,-13);c.lineTo(-9,-21);c.moveTo(0,-13);c.lineTo(9,-21);c.stroke()}
 })();
 function flake(top){
   const depth=Math.random();
   return {x:Math.random()*width,y:top?-12:Math.random()*height,r:1.2+depth*2.6,star:depth>.72,v:16+depth*38,swing:8+Math.random()*20,phase:Math.random()*7,turn:Math.random()*6,a:.35+depth*.5}
 }
 function resize(){
   const ratio=Math.min(devicePixelRatio||1,1.5);
   width=innerWidth;height=innerHeight;
   canvas.width=width*ratio;canvas.height=height*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);
   const count=Math.min(110,Math.round(width*height/15000));
   flakes=Array.from({length:count},()=>flake(false))
 }
 // A soft uneven layer lying on the top edge of each visible panel.
 function layer(){
   ctx.fillStyle='rgba(244,249,255,.93)';
   for(const el of document.querySelectorAll(roofs)){
     const box=el.getBoundingClientRect();
     if(box.width<60||box.bottom<0||box.top>height||box.top<-14)continue;
     const inset=Math.min(16,box.width/8),from=box.left+inset,to=box.right-inset,y=box.top+1.5;
     ctx.beginPath();ctx.moveTo(from,y);
     let n=0;
     for(let x=from;x<to;n++){
       const step=Math.min(to-x,26+((n*37)%23)),h=4+((n*53)%7);
       ctx.quadraticCurveTo(x+step/2,y-h*(x===from||x+step>=to?.8:1.25),x+step,x+step>=to?y:y-2.2);x+=step
     }
     n=0;
     for(let x=to;x>from;n++){
       const step=Math.min(x-from,34+((n*29)%31)),h=2.5+((n*41)%6);
       ctx.quadraticCurveTo(x-step/2,y+h,x-step,y);x-=step
     }
     ctx.fill()
   }
 }
 function draw(now){
   frame=requestAnimationFrame(draw);
   if(now-last<30)return;
   const dt=Math.min(.1,(now-last)/1000);last=now;
   ctx.clearRect(0,0,width,height);layer();
   for(let i=0;i<flakes.length;i++){
     const f=flakes[i];f.y+=f.v*dt;f.phase+=dt*.8;f.turn+=dt*.5;
     if(f.y>height+12){flakes[i]=flake(true);continue}
     const x=f.x+Math.sin(f.phase)*f.swing;
     ctx.globalAlpha=f.a;
     if(f.star){const s=f.r*5.2;ctx.save();ctx.translate(x,f.y);ctx.rotate(f.turn);ctx.drawImage(sprite,-s/2,-s/2,s,s);ctx.restore()}
     else{ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,f.y,f.r,0,7);ctx.fill()}
   }
   ctx.globalAlpha=1
 }
 // Black ice while it snows: frost crystals grown once from the corners of the window and of the panels, then plain pictures
 // (nothing is drawn again). theme.css says where they go.
 let iced=false;
 function ferns(size,seed){
   const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');let r=seed;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
   const haze=x.createRadialGradient(0,0,0,0,0,size*.95);haze.addColorStop(0,'rgba(226,246,255,.3)');haze.addColorStop(.45,'rgba(200,234,255,.13)');haze.addColorStop(1,'rgba(200,234,255,0)');x.fillStyle=haze;x.fillRect(0,0,size,size);
   x.lineCap='round';
   const grow=(px,py,a,len,wide,deep)=>{
     const steps=Math.max(3,Math.round(len/9)),bend=(rnd()-.5)*.05;
     for(let i=0;i<steps;i++){
       const nx=px+Math.cos(a)*len/steps,ny=py+Math.sin(a)*len/steps,far=Math.min(1,Math.hypot(nx,ny)/size);
       x.strokeStyle='rgba(238,250,255,'+(.62*(1-far)**1.3).toFixed(3)+')';x.lineWidth=Math.max(.5,wide*(1-i/steps*.7));x.beginPath();x.moveTo(px,py);x.lineTo(nx,ny);x.stroke();
       px=nx;py=ny;a+=bend;
       if(deep&&i>0){const side=len*(.42*(1-i/steps)+.05)*(.7+rnd()*.5);if(side>4)for(const s of [-1,1])grow(px,py,a+s*1.05,side,wide*.6,deep-1)}
     }
   };
   for(let i=0;i<9;i++)grow(rnd()*size*.12*(i%2),rnd()*size*.12*((i+1)%2),(i+.5)/9*Math.PI/2+(rnd()-.5)*.12,size*(.42+rnd()*.45),1.7,2);
   return c
 }
 function ice(on){
   const root=document.documentElement;root.toggleAttribute('data-ice',on);if(!on||iced)return;iced=true;
   const one=ferns(420,20261229);
   for(const [name,fx,fy,part] of [['tl',1,1,.8],['tr',-1,1,.8],['bl',1,-1,.8],['br',-1,-1,.8],['pane-tr',-1,1,.36],['pane-bl',1,-1,.36]]){
     const c=document.createElement('canvas');c.width=c.height=one.width;const x=c.getContext('2d');x.translate(fx<0?c.width:0,fy<0?c.height:0);x.scale(fx,fy);x.globalAlpha=part;x.drawImage(one,0,0);
     // Each page allows one of the two: VIceLink the blobs, the site the data addresses.
     if(!document.getElementById('mine'))root.style.setProperty('--ice-'+name,'url("'+c.toDataURL('image/webp',.8)+'")');
     else c.toBlob(b=>{if(b)root.style.setProperty('--ice-'+name,'url("'+URL.createObjectURL(b)+'")')},'image/webp',.9)
   }
   const pane=document.createElement('div');pane.id='ice';pane.setAttribute('aria-hidden','true');document.body.append(pane)
 }
 let button;
 function update(){
   const on=allowed(),run=on&&user==='on'&&!document.hidden&&!still.matches;
   if(!button){
     button=document.createElement('button');button.type='button';button.id='snow-toggle';button.textContent='❄';
     button.onclick=()=>{user=user==='on'?'off':'on';try{localStorage.setItem('vimp-snow',user)}catch{}update()};
     // VIceLink: at the top, before Admin, not among a channel's buttons.
     const place=document.getElementById('mine');
     if(place)place.prepend(button);else document.querySelector('.hint-group')?.prepend(button)
   }
   button.hidden=!on;button.setAttribute('aria-pressed',String(user==='on'));
   const name={fr:'Neige',en:'Snow',de:'Schnee',es:'Nieve',it:'Neve',ru:'Снег'}[document.documentElement.lang.slice(0,2)]||'Snow';
   button.title=name;button.setAttribute('aria-label',name);
   ice(on&&user==='on');
   cancelAnimationFrame(frame);
   if(run&&!canvas){
     canvas=document.createElement('canvas');canvas.id='snow';canvas.setAttribute('aria-hidden','true');
     Object.assign(canvas.style,{position:'fixed',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'40'});
     ctx=canvas.getContext('2d');document.body.append(canvas);resize();addEventListener('resize',()=>canvas&&resize())
   }
   if(canvas)canvas.hidden=!(on&&user==='on'&&!still.matches);
   if(canvas)canvas.style.display=canvas.hidden?'none':'block';
   if(!run)return;
   last=performance.now();frame=requestAnimationFrame(draw)
 }
 window.setSnow=value=>{if(value&&['auto','on','off'].includes(value.mode))theme=value;update()};
 setInterval(()=>{if(canvas&&canvas.hidden===allowed()||!canvas&&allowed())update()},60000);   // a page left open over the last day
 document.addEventListener('visibilitychange',update);still.addEventListener('change',update);
 new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 update()
})();
