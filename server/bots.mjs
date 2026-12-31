// The bots of the members (Settings > Developer portal). A bot is an account nobody signs in to: it has a name, a picture and its place
// and role in communities like anybody else, and speaks through its own key, "Authorization: Bot vb_...". The key opens the few actions
// of `botActions` only, never the site itself: no settings, no private messages, no other account.
export const botActions={get:['me','members','messages','image','avatar','live'],post:['post','edit','remove','react','commands']};
export const botMost=10;
export default function botShelf({sql,digest,token,check,limit,plain,imageData,clubOf,clubCan,clubRole,clubOpen,writable,homeRooms,joinsHome,leavesHome,joins,outs,drops,erase,changed}){
  const owned=(user,id)=>{const bot=Number.isSafeInteger(id)&&sql('SELECT b.uid AS id,b.owner,b.about,b.public,b.commands,u.name FROM bots b JOIN users u ON u.id=b.uid WHERE b.uid=? AND b.owner=?').get(id,user.id);check(bot,404);return bot};
  const nameOk=name=>check(typeof name==='string'&&/^[a-zA-Z0-9_.-]{3,24}$/.test(name)&&!['everyone',(process.env.VICELINK_OWNER||'Admin').toLowerCase(),'vicelink','vimp','vi-engine'].includes(name.toLowerCase()));
  const places=uid=>[...sql('SELECT 1 FROM home_members WHERE uid=?').get(uid)?[{id:0}]:[],...sql('SELECT club FROM club_members WHERE uid=?').all(uid).map(r=>clubOf(r.club)).filter(Boolean).map(c=>({id:c.id,name:c.name}))];
  const picture=(uid,about,value)=>{
    if(value===undefined)return sql('INSERT INTO profiles(uid,bio) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET bio=excluded.bio').run(uid,about);
    const pic=value===null?null:imageData(value,2097152);sql('INSERT OR REPLACE INTO profiles VALUES(?,?,?,?)').run(uid,about,pic?.mime||null,pic?.bytes||null)
  };
  // Who arranges a community lets bots in; in the official one, its owner alone.
  const may=(user,club)=>club===0?user.role==='admin':clubCan(user,club,'rooms');
  const commandsOf=list=>{
    check(Array.isArray(list)&&list.length<=25);const seen=new Set();
    return list.map(c=>{const name=String(c?.name??'').toLowerCase(),about=String(c?.about??'').trim();check(/^[a-z0-9_-]{1,24}$/.test(name)&&!seen.has(name)&&plain(about,80));seen.add(name);return {name,about}})
  };
  return {
    // The account behind a key, while its owner is still welcome.
    user:hash=>sql("SELECT u.id,u.name,u.role,1 AS bot FROM bots b JOIN users u ON u.id=b.uid JOIN users o ON o.id=b.owner WHERE b.hash=? AND u.role!='banned' AND o.role!='banned'").get(hash),
    names:()=>sql('SELECT u.name,b.commands FROM bots b JOIN users u ON u.id=b.uid').all().map(b=>({name:b.name,commands:JSON.parse(b.commands)})),
    of:id=>sql('SELECT uid FROM bots WHERE owner=?').all(id).map(r=>r.uid),
    read(user,params){
      if(params.has('club')){
        const club=Number(params.get('club'));check(Number.isSafeInteger(club)&&may(user,club),403);const q=(params.get('q')||'').slice(0,24).toLowerCase();
        return sql("SELECT u.id,u.name,b.about,b.owner=? AS mine,o.name AS owner FROM bots b JOIN users u ON u.id=b.uid JOIN users o ON o.id=b.owner WHERE (b.owner=? OR b.public=1) AND u.role!='banned' AND o.role!='banned' AND instr(lower(u.name),?)>0 ORDER BY mine DESC,u.name COLLATE NOCASE LIMIT 60").all(user.id,user.id,q)
          .map(b=>({...b,mine:!!b.mine,there:club?!!clubOf(club)?.members.has(b.id):!!sql('SELECT 1 FROM home_members WHERE uid=?').get(b.id)}));
      }
      return {most:botMost,bots:sql('SELECT u.id,u.name,b.about,b.public,b.commands,b.used,p.mime IS NOT NULL AS picture FROM bots b JOIN users u ON u.id=b.uid LEFT JOIN profiles p ON p.uid=u.id WHERE b.owner=? ORDER BY b.ts').all(user.id)
        .map(b=>({...b,public:!!b.public,picture:!!b.picture,commands:JSON.parse(b.commands),clubs:places(b.id)}))};
    },
    write(user,body){
      const {op}=body,key=()=>'vb_'+token(),hashed=k=>'bot:'+digest(k);
      if(op==='create'){
        limit('bot-new'+user.id,5,3600000);nameOk(body.name);const about=body.about??'';check(plain(about,300));
        check(sql('SELECT count(*) AS n FROM bots WHERE owner=?').get(user.id).n<botMost,409);
        const secret=key(),row=sql("INSERT OR IGNORE INTO users(name,email,salt,pw,role) VALUES(?,?,?,?,'member')").run(body.name,'bot:'+token(),token(),Buffer.from(token()+token()).subarray(0,64));
        check(row.changes,409);const id=Number(row.lastInsertRowid);
        sql('INSERT INTO bots(uid,owner,hash,about,ts) VALUES(?,?,?,?,?)').run(id,user.id,hashed(secret),about.trim(),Date.now());picture(id,about.trim(),body.image);changed();
        return {id,key:secret};
      }
      limit('bots'+user.id,30);
      if(op==='add'){
        const club=Number(body.club),bot=Number.isSafeInteger(body.id)&&sql('SELECT uid,owner,public FROM bots WHERE uid=?').get(body.id);
        check(Number.isSafeInteger(club)&&may(user,club),403);check(bot&&(bot.owner===user.id||bot.public),404);
        if(club===0)joinsHome(bot.uid);
        else{const c=clubOf(club);check(c&&!c.archived&&!c.brief,404);check(!sql('SELECT 1 FROM club_bans WHERE club=? AND uid=?').get(club,bot.uid),403);if(!c.members.has(bot.uid)){check(c.members.size<5000,409);joins(c,bot.uid)}}
        changed();return {};
      }
      if(op==='out'){
        const club=Number(body.club),id=body.id;check(Number.isSafeInteger(club)&&Number.isSafeInteger(id)&&sql('SELECT 1 FROM bots WHERE uid=? AND (owner=? OR ?)').get(id,user.id,Number(may(user,club))),403);
        if(club===0)leavesHome(id);else{const c=clubOf(club);if(c?.members.has(id))outs(c,id)}
        changed();return {};
      }
      const bot=owned(user,body.id);
      if(op==='reset'){const secret=key();sql('UPDATE bots SET hash=? WHERE uid=?').run(hashed(secret),bot.id);drops(bot.id);return {key:secret}}
      if(op==='delete'){drops(bot.id);erase(bot.id);changed();return {}}
      check(op==='save');
      const about=body.about??bot.about;check(plain(about,300));
      if(body.name!==undefined&&body.name!==bot.name){nameOk(body.name);check(sql('UPDATE OR IGNORE users SET name=? WHERE id=?').run(body.name,bot.id).changes,409);drops(bot.id)}
      check(body.public===undefined||typeof body.public==='boolean');
      sql('UPDATE bots SET about=?,public=? WHERE uid=?').run(about.trim(),Number(body.public??bot.public),bot.id);picture(bot.id,about.trim(),body.image);changed();
      return {};
    },
    // What a bot asks with its key, besides the messages, which are those of everybody.
    me(user){
      const row=sql('SELECT b.about,b.commands,o.id,o.name FROM bots b JOIN users o ON o.id=b.owner WHERE b.uid=?').get(user.id),room=r=>({id:r.id,name:r.name||r.id,kind:r.cap?'voice':r.forum?'forum':'text',about:r.about||'',write:!r.cap&&writable(user,r.id)});
      return {id:user.id,name:user.name,about:row.about,owner:{id:row.id,name:row.name},commands:JSON.parse(row.commands),clubs:places(user.id).map(p=>p.id===0?{id:0,name:'VIceLink',role:user.role,rooms:homeRooms(user).map(room)}:{...p,role:clubRole(user,p.id),rooms:clubOf(p.id).rooms.filter(r=>clubOpen(user,r)).map(room)})};
    },
    members(user,id){
      const club=clubOf(Number(id)||0);check(club&&clubRole(user,club.id),404);const robots=new Set(sql('SELECT uid FROM bots').all().map(r=>r.uid)),name=sql('SELECT name FROM users WHERE id=?');
      return [...club.members].map(([uid,role])=>({id:uid,name:name.get(uid)?.name,role,bot:robots.has(uid)})).filter(m=>m.name);
    },
    commands(user,body){limit('commands'+user.id,10);sql('UPDATE bots SET commands=? WHERE uid=?').run(JSON.stringify(commandsOf(body.commands)),user.id);changed();return {}},
    used:id=>sql('UPDATE bots SET used=? WHERE uid=? AND coalesce(used,0)<?').run(Date.now(),id,Date.now()-60000)
  };
}
