// VIceLink, ready to run: node start.mjs (Node.js 22.13 or later, nothing to install).
// The first start makes the owner's account with a password drawn at random, shown once. Data stay in ./data.
import {readFileSync,existsSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {randomBytes,createHash,scrypt} from 'node:crypto';
import {promisify} from 'node:util';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';

const here=p=>fileURLToPath(new URL(p,import.meta.url));
// Settings: config.json beside this file (see config.example.json). An environment variable wins.
const config=existsSync(here('config.json'))?JSON.parse(readFileSync(here('config.json'),'utf8')):{};
const port=Number(process.env.PORT||config.port||8080);
const set=(name,value)=>{if(value&&!process.env[name])process.env[name]=String(value)};
set('VIMP_VISOCIAL_DATA',config.data||here('data'));
set('VICELINK_OWNER',config.owner||'Admin');
set('VISOCIAL_ORIGIN',config.address);        // https://your-site.example, once it is behind HTTPS
set('VISOCIAL_GIPHY_KEY',config.giphyKey);
set('VISOCIAL_TURN',config.turn);set('VISOCIAL_TURN_SECRET',config.turnSecret);
mkdirSync(process.env.VIMP_VISOCIAL_DATA,{recursive:true,mode:0o700});

const {visocial,closedFor,accountsDatabase}=await import('./server/visocial.mjs');
const conn=accountsDatabase();
if(!conn.prepare("SELECT 1 FROM users WHERE role='admin'").get()){
  const name=process.env.VICELINK_OWNER,password=randomBytes(15).toString('base64url'),salt=randomBytes(32).toString('base64url');
  if(!/^[a-zA-Z0-9_.-]{3,24}$/.test(name))throw Error('config.json, "owner": 3 to 24 letters, digits, . _ or -');
  const pw=await promisify(scrypt)(password,salt,64,{N:131072,r:8,p:1,maxmem:160*1024*1024});
  const mail=createHash('sha256').update('owner@localhost').digest('hex');
  const {lastInsertRowid:id}=conn.prepare("INSERT INTO users(name,email,salt,pw,role) VALUES(?,?,?,?,'admin')").run(name,mail,salt,pw);
  conn.prepare('INSERT OR IGNORE INTO home_members VALUES(?,?)').run(id,Date.now());
  console.log(`\n  Owner's account, shown only this once:\n    name      ${name}\n    password  ${password}\n  Change the password after the first sign-in.\n`);
}

const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'application/javascript; charset=utf-8',png:'image/png',jpeg:'image/jpeg',svg:'image/svg+xml',ico:'image/x-icon',woff2:'font/woff2',wasm:'application/wasm'};
const pages={'/':'visocial.html','/visocial':'visocial.html','/visocial/':'visocial.html','/admin':'admin.html'};
createServer(async(req,res)=>{
  const path=req.url.split('?')[0];
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Cache-Control','no-store');
  try{
    if(path.startsWith('/api/visocial/'))return await visocial(req,res,path);
    if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end();
    const name=pages[path]||path.slice(1);
    if(!/^[a-z0-9-]{1,40}\.(html|css|js|png|jpeg|svg|ico|woff2|wasm)$/.test(name))return res.writeHead(404).end();
    if(name.endsWith('.html')&&name!=='legal.html'&&closedFor(req)){res.writeHead(503,{'Content-Type':types.html,'Retry-After':'600'});return res.end('<!doctype html><title>Maintenance</title><h1>Back soon</h1>')}
    if(name==='visocial.html'){
      res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; img-src 'self' blob: https://*.giphy.com https://i.ytimg.com; frame-src https://www.youtube-nocookie.com https://open.spotify.com; connect-src 'self' https://api.giphy.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");
      res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');res.setHeader('Permissions-Policy','microphone=(self), camera=()');
    }else if(name.endsWith('.html')){
      res.setHeader('Content-Security-Policy',"default-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'");res.setHeader('Referrer-Policy','no-referrer');
    }
    const body=await readFile(here('site/'+name)).catch(()=>null);
    if(!body)return res.writeHead(404).end();
    if(name.startsWith('vl-'))res.setHeader('Cache-Control','public, max-age=86400');
    res.writeHead(200,{'Content-Type':types[name.split('.').pop()],'Content-Length':body.length});res.end(req.method==='HEAD'?undefined:body);
  }catch{if(!res.headersSent)res.writeHead(500);res.end()}
}).listen(port,'127.0.0.1',()=>console.log('  VIceLink: http://localhost:'+port+'\n'));
