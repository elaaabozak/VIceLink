// Lists the files of the page that the Windows app carries, starting from visocial.html and legal.html, and writes carry.h and carry.rc.
// Usage: node carry.mjs ../VIMP/site
import {readFileSync,writeFileSync,existsSync,statSync,mkdirSync,copyFileSync} from 'node:fs';
const site=process.argv[2],seen=new Set(),todo=['visocial.html','legal.html'],mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',png:'image/png',jpeg:'image/jpeg',svg:'image/svg+xml',ico:'image/x-icon',woff2:'font/woff2',wasm:'application/wasm'};
// Never carried: pages of the site itself, which open in the browser.
const skip=/^(?:start|index|admin|dev|maintenance)\.(?:html|js)$/;
while(todo.length){
  const name=todo.pop();if(seen.has(name)||skip.test(name)||!existsSync(site+'/'+name))continue;
  seen.add(name);
  if(!/\.(?:html|js|css)$/.test(name))continue;
  const text=readFileSync(site+'/'+name,'utf8');
  for(const [,file] of text.matchAll(/["'`(]\/([a-z0-9-]+\.(?:html|js|css|png|jpeg|svg|ico|woff2|wasm))/g))todo.push(file);
  // '/vl-pic-'+name+'.jpeg': the names are in the list "pictures".
  if(name==='visocial.js')for(const [,pic] of text.matchAll(/["' ]([a-z]{3,12})(?=["' ])/g))todo.push(`vl-pic-${pic}.jpeg`,`vl-pic-${pic}-ocean.jpeg`);
}
const files=[...seen].sort();mkdirSync('carry',{recursive:true});let total=0,head='',rc='';
files.forEach((name,i)=>{
  let from=site+'/'+name;
  if(name==='visocial.html'){
    // The page knows by this mark that it comes with the app. The version of the app is not for it to read.
    const html=readFileSync(from,'utf8').replace('<html lang="fr">','<html lang="fr" data-carried>').replace(/<meta name="vicelink-app"[^>]*>/,'');
    if(!html.includes('data-carried'))throw Error('visocial.html: <html lang="fr"> not found');
    from='carry/visocial.html';writeFileSync(from,html);
  }
  total+=statSync(from).size;head+=`{L"/${name}",${1000+i},L"${mime[name.split('.').pop()]}"},\n`;rc+=`${1000+i} RCDATA "${from}"\n`;
});
writeFileSync('carry.h',head);writeFileSync('carry.rc',rc);console.log(files.length+' files, '+(total/1048576).toFixed(2)+' MB\n'+files.join(' '));
