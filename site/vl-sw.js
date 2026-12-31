// The pictures of VIceLink, kept on this device (29/12/2026, the user): faces, banners and communities show at once, even without a connection.
// The kept picture is shown, then asked again for the next time. Never the pictures sent in a channel or a private message, never a video.
'use strict';
const kept='vl-pictures-1',most=500,heavy=3145728;
const mine=/^\/api\/(?:server-banner$|visocial\/(?:avatar|banner|club-icon|club-banner|smile|game-icon|art)$)/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('vl-pictures-')&&name!==kept)await caches.delete(name);await self.clients.claim()})()));
// The version of a face counts from 0 at each opening of the page: it is not part of the name of the picture.
function nameOf(url){const u=new URL(url),fresh=/\/(?:avatar|banner)$/.test(u.pathname)&&u.searchParams.get('v')!=='0';if(/\/(?:avatar|banner)$/.test(u.pathname))u.searchParams.delete('v');return [u.href,fresh]}
async function ask(request,name){
 const res=await fetch(request);
 try{
   const box=await caches.open(kept);
   if(res.status===200&&/^image\//.test(res.headers.get('content-type')||'')&&Number(res.headers.get('content-length')||0)<=heavy){
     await box.put(name,res.clone());
     if(Math.random()<.05){const all=await box.keys();for(const old of all.slice(0,Math.max(0,all.length-most)))await box.delete(old)}
   }else if([204,403,404].includes(res.status))await box.delete(name)
 }catch{}
 return res
}
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.destination!=='image'||r.headers.has('range')||!r.url.startsWith(self.location.origin+'/')||!mine.test(new URL(r.url).pathname))return;
 const [name,fresh]=nameOf(r.url);
 e.respondWith((async()=>{
   const last=await caches.match(name,{cacheName:kept}).catch(()=>null);
   if(last&&!fresh){e.waitUntil(ask(r,name).catch(()=>{}));return last}
   try{const res=await ask(r,name);return last&&res.status>=500?last:res}catch{return last||Response.error()}
 })())
});
