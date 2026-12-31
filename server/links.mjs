// Accounts of other sites on a VIceLink profile (29/12/2026, the user). GitHub: a code written for a moment in the public bio, no key
// needed. Steam: its own sign-in page. Discord: its sign-in page too, once the owner has put an application's keys in the panel.
// Only the public name and number are kept: never a password, a token or an e-mail address.
import {randomBytes} from 'node:crypto';
const origin=()=>process.env.VISOCIAL_ORIGIN||'http://localhost:8080';
const back=()=>origin()+'/api/visocial/link-back';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const quick=(url,opt={})=>fetch(url,{redirect:'error',signal:AbortSignal.timeout(8000),...opt});
const titles={github:'GitHub',steam:'Steam',discord:'Discord'};
export default function linked({sql,check,limit,told,discordKeys}){
  const waits=new Map(),codes=new Map();   // state -> who asked; account -> the GitHub name and its code. Both forgotten after a while.
  const fresh=map=>{for(const [k,v] of map)if(v.until<Date.now())map.delete(k)};
  const rows=uid=>sql('SELECT service,name,ext FROM linked WHERE uid=? ORDER BY service').all(uid).map(r=>({service:r.service,name:r.name,url:urlOf(r)}));
  const urlOf=({service,name,ext})=>service==='github'?'https://github.com/'+encodeURIComponent(name):service==='steam'?'https://steamcommunity.com/profiles/'+ext:'https://discord.com/users/'+ext;
  function keep(uid,service,ext,name){
    check(!sql('SELECT 1 FROM linked WHERE service=? AND ext=? AND uid<>?').get(service,String(ext),uid),409);   // one profile for one account
    sql('INSERT OR REPLACE INTO linked(uid,service,ext,name,ts) VALUES(?,?,?,?,?)').run(uid,service,String(ext),String(name).slice(0,60),Date.now());told(uid,service);
  }
  const read=user=>({accounts:rows(user.id),discord:!!discordKeys(),code:codes.get(user.id)?.until>Date.now()?{name:codes.get(user.id).name,code:codes.get(user.id).code}:null});
  async function write(user,body){
    limit('link'+user.id,20);const {op}=body;fresh(codes);fresh(waits);
    if(op==='drop'){check(sql('DELETE FROM linked WHERE uid=? AND service=?').run(user.id,String(body.service)).changes,404);told(user.id,'');return read(user)}
    if(op==='code'){
      check(typeof body.name==='string'&&/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(body.name));
      codes.set(user.id,{name:body.name,code:'vicelink-'+randomBytes(6).toString('hex'),until:Date.now()+1800000});return read(user)
    }
    if(op==='check'){
      const c=codes.get(user.id);check(c,404);limit('linkgithub',50,3600000);
      const r=await quick('https://api.github.com/users/'+encodeURIComponent(c.name),{headers:{accept:'application/vnd.github+json','user-agent':'VIceLink'}}).catch(()=>null);
      check(r&&(r.ok||r.status===404),502);check(r.ok,404);const d=await r.json();
      check(Number.isSafeInteger(d.id)&&String(d.bio||'').includes(c.code),412);
      keep(user.id,'github',d.id,d.login);codes.delete(user.id);return read(user)
    }
    check(op==='start'&&['steam','discord'].includes(body.service));
    const state=randomBytes(24).toString('base64url');check(waits.size<2000,429);
    waits.set(state,{uid:user.id,name:user.name,service:body.service,until:Date.now()+600000});
    if(body.service==='steam'){
      const q=new URLSearchParams({'openid.ns':'http://specs.openid.net/auth/2.0','openid.mode':'checkid_setup','openid.return_to':back()+'?state='+state,'openid.realm':origin(),
        'openid.identity':'http://specs.openid.net/auth/2.0/identifier_select','openid.claimed_id':'http://specs.openid.net/auth/2.0/identifier_select'});
      return {url:'https://steamcommunity.com/openid/login?'+q}
    }
    const keys=discordKeys();check(keys,404);
    return {url:'https://discord.com/oauth2/authorize?'+new URLSearchParams({client_id:keys.id,response_type:'code',scope:'identify',redirect_uri:back(),state,prompt:'consent'})}
  }
  async function steam(q,state){
    const id=/^https:\/\/steamcommunity\.com\/openid\/id\/(\d{17})$/.exec(q.get('openid.claimed_id')||'')?.[1];
    check(id&&q.get('openid.mode')==='id_res'&&q.get('openid.op_endpoint')==='https://steamcommunity.com/openid/login'&&q.get('openid.return_to')===back()+'?state='+state,403);
    // What must be signed for the answer to say anything.
    const signed=(q.get('openid.signed')||'').split(',');check(['claimed_id','identity','return_to','response_nonce','op_endpoint'].every(k=>signed.includes(k))&&q.get('openid.identity')===q.get('openid.claimed_id'),403);
    const ask=new URLSearchParams();for(const [k,v] of q)if(k.startsWith('openid.'))ask.set(k,v);ask.set('openid.mode','check_authentication');
    const r=await quick('https://steamcommunity.com/openid/login',{method:'POST',body:ask});check(r.ok&&/^is_valid:true$/m.test((await r.text()).slice(0,2000)),403);
    let name='';try{const x=await quick('https://steamcommunity.com/profiles/'+id+'?xml=1',{redirect:'follow'});name=/<steamID><!\[CDATA\[([^\]]{1,60})\]\]>/.exec((await x.text()).slice(0,20000))?.[1]||''}catch{}
    return {ext:id,name:name.replace(/[\p{C}]/gu,'').trim()||id}
  }
  async function discord(q){
    const keys=discordKeys(),code=q.get('code');check(keys&&/^[\w-]{10,100}$/.test(code||''),403);
    const r=await quick('https://discord.com/api/oauth2/token',{method:'POST',body:new URLSearchParams({client_id:keys.id,client_secret:keys.secret,grant_type:'authorization_code',code,redirect_uri:back()})});
    check(r.ok,403);const {access_token}=await r.json();
    const me=await quick('https://discord.com/api/users/@me',{headers:{authorization:'Bearer '+access_token}});check(me.ok,403);const d=await me.json();
    quick('https://discord.com/api/oauth2/token/revoke',{method:'POST',body:new URLSearchParams({client_id:keys.id,client_secret:keys.secret,token:access_token})}).catch(()=>{});
    check(/^\d{5,25}$/.test(d.id||'')&&typeof d.username==='string',403);return {ext:d.id,name:d.username}
  }
  // The browser that comes back may not be the one that asked (the Windows app opens the usual browser): the page names the VIceLink account
  // and nothing is linked before a click there. Someone sent here by a trick sees whose profile it is.
  async function come(req,res){
    const fr=/^fr/i.test(req.headers['accept-language']||'fr'),L=(a,b)=>fr?a:b,url=new URL(req.url,'http://localhost');fresh(waits);
    const page=(status,title,text,more='')=>{res.writeHead(status,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"});
      res.end(`<!doctype html><html lang="${fr?'fr':'en'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>VIceLink</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(155deg,#3b1d5c,#8a3b7a);color:#fff;font:17px/1.5 system-ui,sans-serif}main{max-width:460px;margin:20px;padding:30px;background:#1d1033}h1{margin:0 0 10px;font-size:25px}p{margin:0 0 20px}button{padding:13px 22px;border:0;background:#ff9ccb;color:#1d1033;font:700 16px system-ui,sans-serif;cursor:pointer}</style><main><h1>${title}</h1><p>${text}</p>${more}</main></html>`)};
    const lost=()=>page(410,L('Lien expiré','Link expired'),L('Recommence depuis VIceLink, Options, Comptes liés.','Start again from VIceLink, Options, Linked accounts.'));
    try{
      if(req.method==='POST'){
        let text='';for await(const part of req){text+=part;check(text.length<500,413)}
        check(!req.headers.origin||req.headers.origin===origin(),403);
        const w=waits.get('ok '+new URLSearchParams(text).get('yes'));if(!w)return lost();waits.delete('ok '+new URLSearchParams(text).get('yes'));
        check(sql("SELECT 1 FROM users WHERE id=? AND role!='banned'").get(w.uid),403);keep(w.uid,w.service,w.found.ext,w.found.name);
        return page(200,L('Compte lié','Account linked'),L('Tu peux fermer cette page et revenir dans VIceLink.','You can close this page and go back to VIceLink.'))
      }
      const state=url.searchParams.get('state')||'',w=waits.get(state);if(!w||w.found)return lost();waits.delete(state);
      if(url.searchParams.get('error')||url.searchParams.get('openid.mode')==='cancel')return page(200,L('Annulé','Cancelled'),L('Rien n’a été lié.','Nothing was linked.'));
      const found=w.service==='steam'?await steam(url.searchParams,state):await discord(url.searchParams),yes=randomBytes(24).toString('base64url');
      waits.set('ok '+yes,{...w,found,until:Date.now()+300000});
      page(200,L('Lier ce compte ?','Link this account?'),L(`Le compte ${titles[w.service]} <b>${esc(found.name)}</b> sera montré sur le profil VIceLink de <b>${esc(w.name)}</b>. Si ce n’est pas ton profil, ferme cette page.`,`The ${titles[w.service]} account <b>${esc(found.name)}</b> will be shown on the VIceLink profile of <b>${esc(w.name)}</b>. If this is not your profile, close this page.`),
        `<form method="post" action="/api/visocial/link-back"><input type="hidden" name="yes" value="${yes}"><button>${L('Lier','Link')}</button></form>`)
    }catch(e){if(res.headersSent)return res.end();e.status===409?page(409,L('Déjà lié','Already linked'),L('Ce compte est déjà sur un autre profil VIceLink.','This account is already on another VIceLink profile.')):page(502,L('Ça n’a pas marché','That did not work'),L('Le site n’a pas confirmé ce compte. Recommence dans un moment.','The site did not confirm this account. Try again in a moment.'))}
  }
  return {rows,read,write,come}
}
