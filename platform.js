/* Runs the app without any server: storage on this device, an encrypted team
   library file in this repository, browser speech, and optional Claude API. */
'use strict';
{
const LS='rv-store',SK='rv-secret';
const host=location.hostname.match(/^([\w-]+)\.github\.io$/i),seg=location.pathname.split('/')[1];
const REPO={owner:host?host[1]:'aimvivua',repo:host&&seg?seg:'radio-vivu',path:'data/library.json'};
let S={};try{S=JSON.parse(localStorage.getItem(LS)||'{}')}catch{}
const L=new Set(),fire=()=>L.forEach(f=>f());
const persist=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch{throw{code:'quota_exceeded'}}};
addEventListener('storage',e=>{if(e.key===LS){try{S=JSON.parse(e.newValue||'{}')}catch{return}fire()}});
const live=p=>S[p]&&!S[p].del;
const snap=p=>({id:p.split('/').pop(),exists:!!live(p),data:()=>S[p],metadata:{fromCache:false}});
let onChange=()=>{};
const put=(p,d)=>{const old=S[p];S[p]={...d,at:Math.max(Date.now(),(old&&old.at||0)+1)};try{persist()}catch(e){if(old)S[p]=old;else delete S[p];throw e}fire();onChange()};
const sub=(g)=>{L.add(g);setTimeout(()=>L.has(g)&&g());return()=>L.delete(g)};
const doc=p=>({id:p.split('/').pop(),get:async()=>snap(p),set:async d=>put(p,d),delete:async()=>put(p,{del:1}),acquire:async()=>({acquired:true}),onSnapshot:f=>sub(()=>f(snap(p)))});
const col=c=>{const o={doc:i=>doc(c+'/'+(i||Array.from(crypto.getRandomValues(new Uint8Array(10)),b=>b.toString(16).padStart(2,'0')).join(''))),add:async d=>{const r=o.doc();await r.set(d);return r},onSnapshot:f=>sub(()=>f({docs:Object.keys(S).filter(k=>k.startsWith(c+'/')&&live(k)).map(snap)}))};return o};

/* team library */
const okDoc=(p,d)=>d&&typeof d==='object'&&typeof d.at==='number'&&(d.del===1&&p.startsWith('formats/')||(p==='vault/main'?['salt','iv','wrap','lib'].every(k=>typeof d[k]==='string')&&d.n>=1e5&&d.n<=5e6:/^formats\/\w+$/.test(p)&&typeof d.iv==='string'&&typeof d.ct==='string'));
const clean=j=>{const o={};for(const[p,d]of Object.entries(j&&j.docs||{}))if(okDoc(p,d))o[p]=d;return o};
const libOf=o=>o['vault/main']&&o['vault/main'].lib;
const b64e=t=>{let s='';for(const b of new TextEncoder().encode(t))s+=String.fromCharCode(b);return btoa(s)};
const b64d=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
async function gh(tok,opt={}){const r=await fetch(`https://api.github.com/repos/${REPO.owner}/${REPO.repo}/contents/${REPO.path}`+(opt.method?'':'?t='+Date.now()),{...opt,cache:'no-store',headers:{accept:'application/vnd.github+json',authorization:'Bearer '+tok}});return r}
async function readRemote(tok){
 if(tok){const r=await gh(tok);if(r.status===404)return{docs:{},sha:undefined};if(r.status===401||r.status===403)throw{msg:'GitHub refused the token. Check that it is valid and allows Contents: Read and write on '+REPO.repo+'.'};if(!r.ok)throw{msg:'GitHub answered with error '+r.status+'.'};
  const j=await r.json();let t=j.content?b64d(j.content):'';if(!t&&j.size){const x=await fetch(`https://api.github.com/repos/${REPO.owner}/${REPO.repo}/git/blobs/${j.sha}`,{headers:{authorization:'Bearer '+tok}});t=b64d((await x.json()).content)}
  return{docs:clean(JSON.parse(t||'{}')),sha:j.sha}}
 const r=await fetch('./'+REPO.path+'?t='+Date.now(),{cache:'no-store'});if(r.status===404)return{docs:{}};if(!r.ok||r.headers.get('x-offline'))throw{msg:'The team library could not be reached.'};return{docs:clean(await r.json())}}
/* newest copy of each item wins */
function merge(a,b){const o={...a};for(const p in b)if(!o[p]||b[p].at>o[p].at)o[p]=b[p];return o}
let remoteOther=null,chain=Promise.resolve();
async function syncNow(tok){const R=await readRemote(tok);const rl=libOf(R.docs),ll=libOf(S);
 if(rl&&ll&&rl!==ll){remoteOther=R.docs;return'other'}remoteOther=null;
 const m=merge(S,R.docs);if(JSON.stringify(m)!==JSON.stringify(S)){S=m;persist();fire()}
 if(!tok)return rl?'pulled':'none';
 const pend=Object.keys(S).some(p=>!R.docs[p]||S[p].at>R.docs[p].at);if(!pend||!libOf(S))return'same';
 const w=await gh(tok,{method:'PUT',body:JSON.stringify({message:'Update report formats',content:b64e(JSON.stringify({v:1,docs:S},null,1)),sha:R.sha})});
 if(w.status===409||w.status===422)throw{retry:1,msg:'Someone else saved at the same moment. Try again.'};if(!w.ok)throw{msg:w.status===403||w.status===404||w.status===401?'The token cannot write to '+REPO.repo+'. It needs Contents: Read and write.':'GitHub answered with error '+w.status+'.'};return'pushed'}
const sync=tok=>chain=chain.catch(()=>{}).then(()=>syncNow(tok).catch(e=>e.retry?syncNow(tok):Promise.reject(e)));

/* Claude */
async function ask(key,model,text,signal){let r;try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal,headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model,max_tokens:8000,messages:[{role:'user',content:text}]})})}catch(e){throw{msg:signal&&signal.aborted?'':'Claude could not be reached. Check the internet connection.'}}
 const j=await r.json().catch(()=>({}));if(!r.ok)throw{msg:r.status===401?'The Claude API key was refused. Check it in Manage.':r.status===429?'The Claude usage limit was reached. Wait a little and try again.':r.status===404?'The Claude model name was not found. Check it in Manage.':'Claude could not answer: '+String(j.error&&j.error.message||r.status).slice(0,160)};
 return{text:(j.content||[]).filter(c=>c.type==='text').map(c=>c.text).join(''),truncated:j.stop_reason==='max_tokens'}}

/* speech */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let dict=null;
if(SR){const h={p(){},f(){},s(){}};let rec=null,want=false,why='',got=0;const mob=/Android/i.test(navigator.userAgent);
 const run=()=>{rec=new SR();rec.lang=dict.lang;rec.continuous=!mob;rec.interimResults=true;
  rec.onstart=()=>h.s({state:'listening'});
  rec.onresult=e=>{let p='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal){if(t.trim()){got=Date.now();h.f({text:t})}}else p+=t}h.p({text:p})};
  rec.onerror=e=>{const m={'not-allowed':'not_granted','service-not-allowed':'not_granted','audio-capture':'not_granted','network':'upstream_error','language-not-supported':'unavailable'}[e.error];if(m){why=m;want=false}};
  rec.onend=()=>{h.p({text:''});if(want&&Date.now()-got<45000)return setTimeout(()=>{if(!want)return end();try{run()}catch{want=false;why='upstream_error';end()}},150);end()};rec.start()};
 const end=()=>{want=false;rec=null;h.s({state:'idle',reason:why||'stopped'});const w=waiters;waiters=[];w.forEach(f=>f())};let waiters=[];
 dict={lang:'en-IN',active:()=>!!rec||want,async start(){if(rec)return;want=true;why='';got=Date.now();h.s({state:'starting'});try{run()}catch{why='upstream_error';end()}},stop(){want=false;if(!rec)return Promise.resolve();return new Promise(r=>{waiters.push(r);setTimeout(r,2500);try{rec.stop()}catch{r()}})},onPartial:f=>h.p=f,onFinal:f=>h.f=f,onState:f=>h.s=f}}

const downloads={async save({filename,data}){const a=document.createElement('a'),u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:'application/octet-stream'}));a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}};
window.RV={REPO,SR:!!SR,ask,sync,hasLocal:()=>!!live('vault/main'),onChange:f=>onChange=f,secret:{get:()=>{try{return JSON.parse(localStorage.getItem(SK))}catch{return null}},set:o=>localStorage.setItem(SK,JSON.stringify(o))},
 adopt(){if(!remoteOther)return;S=remoteOther;remoteOther=null;persist();localStorage.removeItem(SK)},wipe(){localStorage.removeItem(LS);localStorage.removeItem(SK);localStorage.removeItem('rv-sign')}};
window.claude={use:async n=>({db:{doc,collection:col},dictation:dict,downloads})[n]||null};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
