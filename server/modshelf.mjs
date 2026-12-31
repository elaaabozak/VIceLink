// Mods and tools sent by the members. Nothing is public before somebody of the staff has accepted it.
// A file arrives in pieces, lands beside the database (never in the public folder) and is only ever sent as a download.
import {createHash,createHmac,randomBytes,createCipheriv,createDecipheriv} from 'node:crypto';
import {pipeline} from 'node:stream/promises';
import {open} from 'node:fs/promises';
import {Transform} from 'node:stream';
import {createReadStream,existsSync,statfsSync,mkdirSync,openSync,writeSync,readSync,closeSync,statSync,renameSync,rmSync,readdirSync} from 'node:fs';
import {join} from 'node:path';

// A save of the story: the folder of a container, its version, then its files (SavePath in src/common/mods.inc).
const saved=/(^|[\\/])(Player|SARC\d{4})~[0-9a-f]{16}[\\/]v\d{1,17}[\\/](manifest|blobs|\d{1,5})$/;
const kinds=['mod','save','map','tool','server','other'];
const PART=4*1048576,MOST=250*1048576,TOTAL=20*1024**3;
// What can run on a PC. The staff sees these names first.
const runs=/\.(exe|dll|asi|bat|cmd|ps1|vbs|js|jse|wsf|scr|com|msi|msix|jar|lnk|reg|hta|cpl|sys|pif|sh)$/i;

// The list of the files in a ZIP, read from its end without unpacking anything.
function listZip(path){
  const size=statSync(path).size,f=openSync(path,'r');
  try{
    const tail=Buffer.alloc(Math.min(size,65557));readSync(f,tail,0,tail.length,size-tail.length);
    const end=tail.lastIndexOf(Buffer.from('504b0506','hex'));if(end<0||tail.length-end<22)return null;
    const count=tail.readUInt16LE(end+10),length=tail.readUInt32LE(end+12),at=tail.readUInt32LE(end+16);
    if(count===65535||at===0xffffffff||length>16*1048576||at+length>size)return null;
    const dir=Buffer.alloc(length);readSync(f,dir,0,length,at);
    const out=[];let p=0,bytes=0,locked=false;
    for(let i=0;i<count;i++){
      if(p+46>length||dir.readUInt32LE(p)!==0x02014b50)return null;
      const flags=dir.readUInt16LE(p+8),n=dir.readUInt16LE(p+28),real=dir.readUInt32LE(p+24);
      const name=dir.toString('utf8',p+46,p+46+n).replace(/[\x00-\x1f\x7f]/g,'?');
      if(flags&1)locked=true;
      if(!name.endsWith('/')){out.push([name.slice(0,200),real]);bytes+=real}
      p+=46+n+dir.readUInt16LE(p+30)+dir.readUInt16LE(p+32);
    }
    return {files:out,bytes,locked};
  }finally{closeSync(f)}
}

export default function shelf({sql,directoryGames,folder,check,limit,plain,imageData,staff,note,tell}){
  sql(`CREATE TABLE IF NOT EXISTS mods(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER NOT NULL,name TEXT NOT NULL,kind TEXT NOT NULL,version TEXT NOT NULL,about TEXT NOT NULL,
    status TEXT NOT NULL,reason TEXT,replaces INTEGER,mime TEXT,pic BLOB,file TEXT,size INTEGER,got INTEGER DEFAULT 0,sum TEXT,inside TEXT,ts INTEGER,seen INTEGER DEFAULT 1,downloads INTEGER DEFAULT 0,by INTEGER)`).run();
  if(!sql('PRAGMA table_info(mods)').all().some(c=>c.name==='game'))sql("ALTER TABLE mods ADD COLUMN game TEXT NOT NULL DEFAULT 'gta6'").run();
  sql('CREATE INDEX IF NOT EXISTS mods_public ON mods(status,id)').run();
  sql('CREATE TABLE IF NOT EXISTS mod_shots(id INTEGER PRIMARY KEY AUTOINCREMENT,mod INTEGER NOT NULL,mime TEXT NOT NULL,bytes BLOB NOT NULL)').run();sql('CREATE INDEX IF NOT EXISTS mod_shots_of ON mod_shots(mod)').run();
  // A mod that needs others to work: those are installed with it, first.
  sql('CREATE TABLE IF NOT EXISTS mod_needs(mod INTEGER NOT NULL,need INTEGER NOT NULL,PRIMARY KEY(mod,need))').run();
  const needsOf=id=>sql("SELECT n.need FROM mod_needs n JOIN mods m ON m.id=n.need WHERE n.mod=? AND m.status='online' ORDER BY n.rowid").all(id).map(x=>x.need);
  // Every mod to install before this one, the deepest first; `direct` marks those the author chose.
  const needed=id=>{const first=needsOf(id),out=[],met=new Set([id]);const go=n=>{if(met.has(n)||met.size>30)return;met.add(n);for(const k of needsOf(n))go(k);const m=row(n);out.push({id:n,name:m.name,version:m.version,sum:m.sum,plays:plays(m),kind:m.kind,serves:m.game==='gta6'&&m.kind==='server',picture:!!m.pic,ts:m.ts,direct:first.includes(n)})};first.forEach(go);return out};
  const shotsOf=id=>sql('SELECT id FROM mod_shots WHERE mod=? ORDER BY id').all(id).map(x=>x.id);
  const dir=join(folder,'mods');mkdirSync(dir,{recursive:true,mode:0o700});
  const at=id=>join(dir,id+'.zip'),row=id=>sql('SELECT * FROM mods WHERE id=?').get(Number(id)||0);
  const drop=id=>{sql('DELETE FROM mods WHERE id=?').run(id);sql('DELETE FROM mod_shots WHERE mod=?').run(id);sql('DELETE FROM mod_needs WHERE mod=? OR need=?').run(id,id);rmSync(at(id),{force:true});rmSync(at(id)+'.part',{force:true})};
  // A file that never finished arriving goes away after a day.
  for(const m of sql("SELECT id FROM mods WHERE status='sending' AND ts<?").all(Date.now()-86400000))drop(m.id);
  for(const n of readdirSync(dir)){const id=parseInt(n);if(!row(id))rmSync(join(dir,n),{force:true})}
  const waiting=()=>sql("SELECT count(*) AS n FROM mods WHERE status='waiting'").get().n;
  // What the app and the launcher can put in the game by themselves: a mod with an .asi or a .dll (src/common/mods.inc).
  const plays=m=>{if(m.game!=='gta6')return '';if(m.kind==='save')return 'save';if(m.kind==='server')return '';const r=JSON.parse(m.inside||'null')?.risky||[];return r.some(n=>/\.asi$/i.test(n))?'asi':r.some(n=>/\.dll$/i.test(n))?'dll':''};
  const card=(m,full)=>({id:m.id,game:m.game,name:m.name,kind:m.kind,version:m.version,about:m.about,status:m.status,by:m.author,size:m.size,file:m.file,ts:m.ts,downloads:m.downloads,picture:!!m.picture,shots:shotsOf(m.id),needs:needed(m.id),plays:plays(m),serves:m.game==='gta6'&&m.kind==='server',...(m.status==='online'?{sum:m.sum}:{}),
    ...(full?{reason:m.reason,sum:m.sum,replaces:m.replaces,inside:JSON.parse(m.inside||'null')}:{})});
  const columns='m.id,m.game,m.uid,m.name,m.kind,m.version,m.about,m.status,m.reason,m.replaces,m.size,m.file,m.ts,m.downloads,m.sum,m.inside,m.pic IS NOT NULL AS picture,u.name AS author';
  const visible=(user,m)=>m&&(m.status==='online'||!!user&&(m.uid===user.id||staff(user)&&m.status==='waiting'));
  return {
    waiting,
    news:uid=>sql("SELECT count(*) AS n FROM mods WHERE uid=? AND seen=0").get(uid).n,
    // Everything of an account that closes.
    forget(uid){for(const m of sql('SELECT id FROM mods WHERE uid=?').all(uid))drop(m.id)},
    list(user,params){
      const game=params.get('game')??'gta6',what=params.get('show')||'online',kind=params.get('kind')||'',q=(params.get('q')||'').trim().slice(0,40),from=Number(params.get('from')||0);
      check(Number.isSafeInteger(from)&&from>=0&&(!kind||kinds.includes(kind)));
      if(what==='mine'){
        check(user,401);sql('UPDATE mods SET seen=1 WHERE uid=? AND (?=\'\' OR game=?)').run(user.id,game,game);
        return {list:sql(`SELECT ${columns} FROM mods m JOIN users u ON u.id=m.uid WHERE m.uid=? AND (?='' OR m.game=?) AND m.status<>'sending' ORDER BY m.id DESC`).all(user.id,game,game).map(m=>card(m,true)),more:false};
      }
      if(what==='waiting'){
        check(user&&staff(user),403);
        return {list:sql(`SELECT ${columns} FROM mods m JOIN users u ON u.id=m.uid WHERE m.status='waiting' AND (?='' OR m.game=?) ORDER BY m.id LIMIT 50`).all(game,game).map(m=>card(m,true)),more:false};
      }
      const rows=sql(`SELECT ${columns} FROM mods m JOIN users u ON u.id=m.uid WHERE m.status='online' AND (?='' OR m.game=?) AND (?='' OR m.kind=?) AND (?='' OR instr(lower(m.name||' '||m.about||' '||u.name),lower(?))>0)
        ORDER BY ${params.get('sort')==='top'?'m.downloads DESC,m.ts DESC':'m.ts DESC'} LIMIT 25 OFFSET ?`).all(game,game,kind,kind,q,q,from);
      return {list:rows.slice(0,24).map(m=>card(m,false)),more:rows.length>24};
    },
    // The pictures that show the mod, beside its cover: 8 at most.
    shot(user,id){const s=sql('SELECT * FROM mod_shots WHERE id=?').get(Number(id)||0);check(s&&visible(user,row(s.mod)),404);return {mime:s.mime,pic:s.bytes}},
    picture(user,id){const m=row(id);check(visible(user,m)&&m.pic,404);return m},
    download(user,id,req,res){
      const m=row(id);check(visible(user,m)&&m.sum,404);
      const path=at(m.id),{size}=statSync(path);
      res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':size,'Content-Disposition':'attachment; filename="'+m.file+'"','X-Content-Type-Options':'nosniff','Cache-Control':'private, no-store','Content-Security-Policy':"default-src 'none'; sandbox"});
      if(m.status==='online')sql('UPDATE mods SET downloads=downloads+1 WHERE id=?').run(m.id);
      const s=createReadStream(path);res.on('close',()=>s.destroy());s.on('error',()=>res.destroy()).pipe(res);
    },
    write(user,body){
      const {op}=body,m=body.id===undefined?null:row(body.id);
      check(user.role!=='banned',403);
      if(op==='send'){
        limit('mod'+user.id,10,3600000);
        check(!sql('SELECT chat FROM restrictions WHERE uid=?').get(user.id)?.chat,403);
        const line=(s,max,min)=>{check(plain(s,max,min)&&!s.includes('\n'));return s.trim()};
        const name=line(body.name,60,3),version=line(body.version,20,1),{kind,about,size,file}=body;
        check(kinds.includes(kind)&&plain(about,2000,20)&&body.rights===true&&Number.isSafeInteger(size)&&size>=22);
        check(size<=MOST,413);
        check(typeof file==='string'&&/^[\w .()+-]{1,80}\.zip$/i.test(file)&&!file.includes('..'));
        const game=body.game??'gta6';check(directoryGames.has(game));const old=body.replaces===undefined?null:row(body.replaces);
        check(body.replaces===undefined||old&&old.game===game&&old.uid===user.id&&old.status==='online',404);
        check(sql("SELECT count(*) AS n FROM mods WHERE uid=? AND status='waiting'").get(user.id).n<3,409);
        check(sql('SELECT count(*) AS n FROM mods WHERE uid=?').get(user.id).n<40,409);
        check(sql('SELECT coalesce(sum(size),0) AS n FROM mods').get().n+size<=TOTAL,507);
        const pic=body.picture?imageData(body.picture,2097152):null;
        for(const x of sql("SELECT id FROM mods WHERE uid=? AND status='sending'").all(user.id))drop(x.id);
        const id=Number(sql("INSERT INTO mods(uid,name,kind,version,about,status,replaces,mime,pic,file,size,ts,game) VALUES(?,?,?,?,?,'sending',?,?,?,?,?,?,?)")
          .run(user.id,name,kind,version,about.trim(),old?.id??null,pic?.mime??null,pic?.bytes??null,file,size,Date.now(),game).lastInsertRowid);
        return {id,part:PART};
      }
      check(m,404);
      if(op==='shot'){
        check(m.uid===user.id&&m.status!=='refused',403);limit('modshot'+user.id,60,3600000);const pic=imageData(body.picture,2097152);
        check(shotsOf(m.id).length<8,409);return {id:Number(sql('INSERT INTO mod_shots(mod,mime,bytes) VALUES(?,?,?)').run(m.id,pic.mime,pic.bytes).lastInsertRowid)};
      }
      // The type, the name and the text can be put right without sending the file again: the author the type alone, the staff all of it.
      // A save and a server resource keep their type: their file was checked for it.
      if(op==='edit'){
        const team=staff(user),free=['mod','map','tool','other'];check(m.uid===user.id||team,403);check(m.status!=='sending',404);limit('modedit'+user.id,60,3600000);
        const kind=body.kind??m.kind,name=body.name??m.name,about=body.about??m.about;
        check(kind===m.kind||free.includes(kind)&&free.includes(m.kind));check(team||name===m.name&&about===m.about,403);
        check(name===m.name||plain(name,60,3)&&!name.includes('\n'));check(about===m.about||plain(about,2000,20));
        sql('UPDATE mods SET kind=?,name=?,about=? WHERE id=?').run(kind,name.trim(),about.trim(),m.id);if(m.uid!==user.id)note(user,'Mod modifié',m.name);tell();return {};
      }
      if(op==='needs'){
        check(m.uid===user.id||staff(user),403);check(m.status!=='refused',409);limit('modneeds'+user.id,60,3600000);const {needs}=body;
        check(Array.isArray(needs)&&needs.length<=8&&new Set(needs).size===needs.length&&needs.every(n=>Number.isSafeInteger(n)&&n!==m.id&&row(n)?.status==='online'&&row(n).game===m.game));
        sql('DELETE FROM mod_needs WHERE mod=?').run(m.id);for(const n of needs)sql('INSERT INTO mod_needs(mod,need) VALUES(?,?)').run(m.id,n);
        if(m.uid!==user.id)note(user,'Mods requis changés',m.name);return {needs:needed(m.id)};
      }
      if(op==='dropShot'){
        check(m.uid===user.id||staff(user),403);check(sql('DELETE FROM mod_shots WHERE id=? AND mod=?').run(Number(body.shot)||0,m.id).changes,404);if(m.uid!==user.id)note(user,'Image de mod supprimée',m.name);return {};
      }
      if(op==='remove'){
        check(m.uid===user.id||staff(user),403);drop(m.id);
        if(m.uid!==user.id)note(user,'Mod supprimé',m.name);
        tell();return {};
      }
      check(op==='review'&&m.status==='waiting',404);
      check(staff(user),403);
      // Nobody accepts their own file, except the owner of the site.
      check(m.uid!==user.id||user.role==='admin',403);
      if(body.ok===true){
        const old=m.replaces&&row(m.replaces);
        if(old&&old.status==='online'&&old.uid===m.uid){
          // A new version takes the place of the old one: same address, same count.
          renameSync(at(m.id),at(old.id));
          sql(`UPDATE mods SET name=?,kind=?,version=?,about=?,mime=coalesce(?,mime),pic=coalesce(?,pic),file=?,size=?,sum=?,inside=?,ts=?,seen=0,by=? WHERE id=?`).run(m.name,m.kind,m.version,m.about,m.mime,m.pic,m.file,m.size,m.sum,m.inside,Date.now(),user.id,old.id);
          if(shotsOf(m.id).length){sql('DELETE FROM mod_shots WHERE mod=?').run(old.id);sql('UPDATE mod_shots SET mod=? WHERE mod=?').run(old.id,m.id)}
          sql('DELETE FROM mod_needs WHERE mod=?').run(old.id);sql('UPDATE mod_needs SET mod=? WHERE mod=? AND need<>?').run(old.id,m.id,old.id);
          sql('DELETE FROM mods WHERE id=?').run(m.id);
        }else sql("UPDATE mods SET status='online',reason=NULL,replaces=NULL,ts=?,seen=0,by=? WHERE id=?").run(Date.now(),user.id,m.id);
        note(user,'Mod accepté',m.name+' '+m.version);
      }else{
        check(plain(body.reason,300,3));
        // The refused file is not kept. The author sees why.
        rmSync(at(m.id),{force:true});
        sql("UPDATE mods SET status='refused',reason=?,sum=NULL,size=0,seen=0,by=? WHERE id=?").run(body.reason.trim(),user.id,m.id);
        note(user,'Mod refusé',m.name+' · '+body.reason.trim());
      }
      tell(m.uid);return {};
    },
    // One piece of the file, in order. The last one closes it: sum, list of the content, and the wait for the staff begins.
    async piece(user,params,req){
      const m=row(params.get('id')),from=Number(params.get('at'));
      check(m&&m.uid===user.id&&m.status==='sending',404);check(from===m.got,409);
      const chunks=[];let n=0;
      for await(const c of req){n+=c.length;check(n<=PART&&from+n<=m.size,413);chunks.push(c)}
      check(n>0&&row(m.id)?.got===from,409);
      const path=at(m.id)+'.part',f=openSync(path,from?'r+':'w',0o600);
      try{for(let k=0,p=from;k<chunks.length;p+=chunks[k++].length)writeSync(f,chunks[k],0,chunks[k].length,p)}finally{closeSync(f)}
      sql('UPDATE mods SET got=? WHERE id=?').run(from+n,m.id);
      if(from+n<m.size)return {got:from+n};
      const hash=createHash('sha256');for await(const c of createReadStream(path))hash.update(c);
      let inside=null;try{inside=listZip(path)}catch{}
      if(!inside||!inside.files.length||inside.locked||inside.files.some(([name])=>/(^|[\\/])\.\.([\\/]|$)|^[\\/]|^[a-z]:/i.test(name))){drop(m.id);check(false,415)}
      const risky=inside.files.filter(([name])=>runs.test(name)).slice(0,60).map(x=>x[0]);
      // A save holds a save, and nothing that can run.
      if(m.kind==='save'&&(risky.length||!inside.files.some(([name])=>saved.test(name)&&/SARC\d{4}~[^\\/]+[\\/]v\d+[\\/]manifest$/.test(name)))){drop(m.id);check(false,422)}
      renameSync(path,at(m.id));
      sql("UPDATE mods SET status='waiting',sum=?,inside=?,ts=? WHERE id=?").run(hash.digest('hex'),JSON.stringify({count:inside.files.length,bytes:inside.bytes,risky,files:inside.files.slice(0,200).map(x=>x[0])}),Date.now(),m.id);
      tell();return {got:m.size,done:true};
    }
  };
}

// --- Films and heavy pictures: a message or a banner. The database only keeps "VIGF:<number>"; the file is beside it, locked.
export const FILM=150*1048576,GIF=100*1048576;
const ROOM=40*1024**3,EACH=5*1024**3,SPARE=500*1048576,mark='VIGF:';
export const bigRef=bytes=>{const b=bytes&&Buffer.from(bytes);return b&&b.length<30&&b.toString('latin1',0,5)===mark?Number(b.toString('latin1',5)):0};
function kindOf(b){
  const s=b.toString('latin1',0,12);
  if(/^GIF8[79]a/.test(s))return 'image/gif';
  if(s.slice(4,8)==='ftyp'&&!/^(heic|heix|mif1|msf1|avif|avis)$/.test(s.slice(8,12)))return 'video/mp4';
  // Older .mov files start with one of these parts.
  if(['moov','mdat','wide','free','skip'].includes(s.slice(4,8)))return 'video/mp4';
  if(b.toString('hex',0,4)==='1a45dfa3')return 'video/webm';
  return null;
}
// A film from a phone says where it was taken, when and with what: these parts become empty space of the same size.
function quietFilm(path){
  const f=openSync(path,'r+');
  try{
    const end=statSync(path).size,head=Buffer.alloc(16),free=Buffer.from('free');
    const walk=(from,to,inside)=>{
      let at=from,seen=false;
      for(let n=0;at+8<=to&&n<4000;n++){
        if(readSync(f,head,0,16,at)<8)return seen;
        let size=head.readUInt32BE(0),skip=8;const kind=head.toString('latin1',4,8);
        if(size===1){size=Number(head.readBigUInt64BE(8));skip=16}else if(size===0)size=to-at;
        if(!(size>=skip)||at+size>to)return seen;
        if(kind==='moov'){seen=true;walk(at+skip,at+size,true)}
        else if(inside&&kind==='trak')walk(at+skip,at+size,true);
        else if((inside&&(kind==='udta'||kind==='meta'))||!inside&&(kind==='meta'||kind==='uuid')){
          writeSync(f,free,0,4,at+4);
          const none=Buffer.alloc(65536);for(let p=at+skip;p<at+size;p+=none.length)writeSync(f,none,0,Math.min(none.length,at+size-p),p);
        }
        at+=size;
      }
      return seen;
    };
    return walk(24,end,false);   // the first 24 bytes are kept for the lock
  }finally{closeSync(f)}
}
export function bigShelf({sql,folder,check,limit,keys}){
  sql('CREATE TABLE IF NOT EXISTS bigs(id INTEGER PRIMARY KEY AUTOINCREMENT,uid INTEGER NOT NULL,mime TEXT,size INTEGER NOT NULL,got INTEGER DEFAULT 0,ready INTEGER DEFAULT 0,used INTEGER DEFAULT 0,ts INTEGER)').run();
  const dir=join(folder,'films');mkdirSync(dir,{recursive:true,mode:0o700});
  const at=id=>join(dir,id+'.bin'),row=id=>sql('SELECT * FROM bigs WHERE id=?').get(Number(id)||0);
  const drop=id=>{sql('DELETE FROM bigs WHERE id=?').run(id);for(const p of [at(id),at(id)+'.part'])try{rmSync(p,{force:true})}catch{}};
  const places=[['media','bytes'],['looks','banner'],['clubs','banner'],['banners','pic']];
  // What no message and no banner shows any more leaves the disk. An unfinished sending has a day.
  function sweep(){
    const kept=new Set();for(const [table,col] of places)for(const {b} of sql(`SELECT ${col} AS b FROM ${table} WHERE length(${col})<30`).all()){const id=bigRef(b);if(id)kept.add(id)}
    for(const m of sql('SELECT id,ts,used FROM bigs').all())if(!kept.has(m.id)&&(m.used||m.ts<Date.now()-86400000))drop(m.id);
    for(const n of readdirSync(dir))if(!row(parseInt(n)))try{rmSync(join(dir,n),{force:true})}catch{}
  }
  sweep();setInterval(()=>{try{sweep()}catch(e){console.error('films',e.message)}},600000).unref();
  const cipherKey=k=>createHmac('sha256',k).update('films').digest();
  const ctr=(iv,block)=>{const n=(BigInt('0x'+iv.toString('hex'))+BigInt(block))&((1n<<128n)-1n);return Buffer.from(n.toString(16).padStart(32,'0'),'hex')};
  return {
    send(user,size,spare=SPARE){
      limit('film'+user.id,20,3600000);
      check(Number.isSafeInteger(size)&&size>=64);check(size<=FILM,413);
      for(const x of sql('SELECT id FROM bigs WHERE uid=? AND ready=0').all(user.id))drop(x.id);
      check(sql('SELECT coalesce(sum(size),0) AS n FROM bigs').get().n+size<=ROOM,507);
      check(sql('SELECT coalesce(sum(size),0) AS n FROM bigs WHERE uid=?').get(user.id).n+size<=EACH,507);
      const disk=statfsSync(dir);check(disk.bavail*disk.bsize>size+spare,507);
      return {id:Number(sql('INSERT INTO bigs(uid,size,ts) VALUES(?,?,?)').run(user.id,size,Date.now()).lastInsertRowid),part:PART};
    },
    async piece(user,params,req){
      const m=row(params.get('id')),from=Number(params.get('at'));
      check(m&&m.uid===user.id&&!m.ready,404);check(from===m.got,409);
      const chunks=[];let n=0;
      for await(const c of req){n+=c.length;check(n<=PART&&from+n<=m.size,413);chunks.push(c)}
      check(n>0&&row(m.id)?.got===from,409);
      const all=Buffer.concat(chunks),path=at(m.id)+'.part';
      if(!from){
        const mime=all.length>=12?kindOf(all):null;
        if(!mime||mime==='image/gif'&&m.size>GIF){drop(m.id);check(false,mime?413:415)}
        sql('UPDATE bigs SET mime=? WHERE id=?').run(mime,m.id);m.mime=mime;
      }
      const f=openSync(path,from?'r+':'w',0o600);try{writeSync(f,all,0,all.length,from+24)}finally{closeSync(f)}
      sql('UPDATE bigs SET got=? WHERE id=?').run(from+n,m.id);
      if(from+n<m.size)return {got:from+n};
      if(m.mime==='video/mp4'&&!quietFilm(path)){drop(m.id);check(false,415)}
      // Locked where it lies: the disk never needs room for two copies.
      const {id:key,now}=keys(),iv=randomBytes(16),lock=createCipheriv('aes-256-ctr',cipherKey(now),iv),h=await open(path,'r+');
      try{
        await h.write(Buffer.concat([Buffer.from(key),iv]),0,24,0);const b=Buffer.alloc(1048576);
        for(let p=24;p<m.size+24;){const {bytesRead:k}=await h.read(b,0,b.length,p);check(k>0,415);await h.write(lock.update(b.subarray(0,k)),0,k,p);p+=k}
      }finally{await h.close()}
      if(!row(m.id)){rmSync(path,{force:true});check(false,404)}
      renameSync(path,at(m.id));
      sql('UPDATE bigs SET ready=1,ts=? WHERE id=?').run(Date.now(),m.id);
      return {done:true,film:m.mime.startsWith('video/')};
    },
    // Room on the disk beside `size` and `spare`; a film no message shows any more, gone at once.
    room(size,spare){const d=statfsSync(dir);return d.bavail*d.bsize-size-spare},
    forget(id){drop(id)},
    // The file goes to one message or one banner, once.
    take(user,id){
      const m=row(id);check(m&&m.uid===user.id&&m.ready&&!m.used,404);
      sql('UPDATE bigs SET used=1 WHERE id=?').run(m.id);return {mime:m.mime,bytes:Buffer.from(mark+m.id)};
    },
    serve(id,req,res,headers){
      const m=row(id);check(m&&m.ready&&existsSync(at(m.id)),404);
      const f=openSync(at(m.id),'r'),head=Buffer.alloc(24);try{readSync(f,head,0,24,0)}finally{closeSync(f)}
      const key=keys(head.toString('latin1',0,8)).now;check(key,404);
      const asked=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'');let from=0,to=m.size-1;
      if(asked&&(asked[1]||asked[2])){
        if(asked[1]){from=Number(asked[1]);if(asked[2])to=Math.min(to,Number(asked[2]))}else from=Math.max(0,m.size-Number(asked[2]));
        if(from>to){res.writeHead(416,{'Content-Range':'bytes */'+m.size});return res.end()}
      }
      const part=!!asked,block=Math.floor(from/16);let skip=from%16;
      res.writeHead(part?206:200,{...headers,'Content-Type':m.mime,'Accept-Ranges':'bytes','Content-Length':to-from+1,...(part?{'Content-Range':`bytes ${from}-${to}/${m.size}`}:{})});
      const cut=new Transform({transform(c,_,done){if(skip){const n=Math.min(skip,c.length);c=c.subarray(n);skip-=n}done(null,c)}});
      pipeline(createReadStream(at(m.id),{start:24+block*16,end:24+to}),createDecipheriv('aes-256-ctr',cipherKey(key),ctr(head.subarray(8),block)),cut,res).catch(()=>res.destroy());
    }
  };
}

// --- The files of the private messages. The page locks each one with a key that only travels inside the encrypted message: here
// there are bytes nobody can read, for the two people and no one else.
const DMFILE=50*1048576+16,DMEACH=1024**3,DMROOM=20*1024**3;
export function dmShelf({sql,folder,check,limit}){
  sql('CREATE TABLE IF NOT EXISTS dm_files(id TEXT PRIMARY KEY,uid INTEGER NOT NULL,peer INTEGER NOT NULL,size INTEGER NOT NULL,got INTEGER DEFAULT 0,ready INTEGER DEFAULT 0,ts INTEGER)').run();
  const dir=join(folder,'dm-files');mkdirSync(dir,{recursive:true,mode:0o700});
  const at=id=>join(dir,id),row=id=>/^[a-f0-9]{48}$/.test(id||'')?sql('SELECT * FROM dm_files WHERE id=?').get(id):null;
  const drop=id=>{sql('DELETE FROM dm_files WHERE id=?').run(id);try{rmSync(at(id),{force:true})}catch{}};
  function sweep(){
    for(const {id} of sql('SELECT id FROM dm_files WHERE ready=0 AND ts<?').all(Date.now()-3600000))drop(id);
    const kept=new Set(sql('SELECT id FROM dm_files').all().map(r=>r.id));for(const n of readdirSync(dir))if(!kept.has(n))try{rmSync(join(dir,n),{force:true})}catch{}
  }
  sweep();setInterval(()=>{try{sweep()}catch(e){console.error('dm files',e.message)}},600000).unref();
  return {
    send(uid,peer,size){
      limit('dmfile'+uid,60,3600000);check(Number.isSafeInteger(size)&&size>16);check(size<=DMFILE,413);
      for(const x of sql('SELECT id FROM dm_files WHERE uid=? AND ready=0').all(uid))drop(x.id);
      const disk=statfsSync(dir);check(disk.bavail*disk.bsize>size+SPARE,507);
      // Full: the oldest files of this account leave first.
      let all=sql('SELECT coalesce(sum(size),0) AS n FROM dm_files WHERE uid=?').get(uid).n;
      for(const x of all+size>DMEACH?sql('SELECT id,size FROM dm_files WHERE uid=? ORDER BY ts').all(uid):[]){if(all+size<=DMEACH)break;drop(x.id);all-=x.size}
      check(sql('SELECT coalesce(sum(size),0) AS n FROM dm_files').get().n+size<=DMROOM,507);
      const id=randomBytes(24).toString('hex');sql('INSERT INTO dm_files(id,uid,peer,size,ts) VALUES(?,?,?,?,?)').run(id,uid,peer,size,Date.now());return {id,part:PART}
    },
    async piece(uid,params,req){
      const m=row(params.get('id')),from=Number(params.get('at'));check(m&&m.uid===uid&&!m.ready,404);check(from===m.got,409);
      const chunks=[];let n=0;for await(const c of req){n+=c.length;check(n<=PART&&from+n<=m.size,413);chunks.push(c)}
      check(n>0&&row(m.id)?.got===from,409);
      const f=openSync(at(m.id),from?'r+':'w',0o600);try{writeSync(f,Buffer.concat(chunks),0,n,from)}finally{closeSync(f)}
      sql('UPDATE dm_files SET got=?,ready=? WHERE id=?').run(from+n,Number(from+n===m.size),m.id);return {got:from+n}
    },
    serve(uid,id,res){
      const m=row(id);check(m&&m.ready&&(m.uid===uid||m.peer===uid)&&existsSync(at(m.id)),404);
      res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':m.size,'Content-Disposition':'attachment','Cache-Control':'private, max-age=86400','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin'});
      pipeline(createReadStream(at(m.id)),res).catch(()=>res.destroy())
    },
    forget(uid){for(const {id} of sql('SELECT id FROM dm_files WHERE uid=? OR peer=?').all(uid,uid))drop(id)}
  }
}
