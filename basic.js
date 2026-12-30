/* Built-in report maker. No AI, no network: it places each dictated finding
   under the matching heading, removes the normal line it contradicts, and
   lists everything it could not settle. */
'use strict';
{
const SYN={KIDNEY:'kidney|kidneys|renal|calyx|calyceal|pelvicalyceal',URETER:'ureter|ureters|ureteric|vuj|puj|vesicoureteric',BLADDER:'(?<!gall ?)bladder|vesical',PROSTATE:'prostate|prostatic|seminal',UTERUS:'uterus|uterine|endometri\\w*|myometri\\w*|fibroid',ADNEXA:'adnexa\\w*|ovar\\w*',OVARIES:'ovar\\w*|adnexa\\w*',LIVER:'liver|hepatic|hepatomegaly',GALL:'gall ?bladder|gb|cholelithiasis',DUCT:'cbd|common bile duct',PANCREAS:'pancrea\\w*',SPLEEN:'spleen|splenic|splenomegaly',
BONES:'bones?|vertebra\\w*|ribs?|fractures?|lytic|sclerotic|calvarium|osteophytes?',LUNG:'lungs?|lobes?|lobar|consolidation|ground glass|ggo|nodules?|cavit\\w*|fibrosis|bronchiectasis|zones?|collapse|atelectasis|emphysema\\w*|opacit\\w*',PLEURA:'pleura\\w*|pneumothorax|effusion',COSTOPHRENIC:'costophrenic|cp angles?|effusion|pneumothorax|pleura\\w*',MEDIASTINUM:'mediastin\\w*|lymph ?nodes?|cardiomegaly|heart|pericardi\\w*',CARDIAC:'cardiac|heart|cardiomegaly|cardiothoracic',HILA:'hil\\w+',DIAPHRAGM:'diaphragm\\w*|domes?',TRACHEA:'trachea\\w*',AIRWAYS:'trachea\\w*|bronch(?:us|i)',
PARENCHYMA:'parenchym\\w*|frontal|parietal|temporal|occipital|white matter|corona radiata|centrum semiovale',BASAL:'basal ganglia|thalam\\w*|capsul\\w*|putamen|caudate|lentiform',POSTERIOR:'cerebell\\w*|brain ?stem|pons|pontine|medulla|fourth ventricle',BRAINSTEM:'cerebell\\w*|brain ?stem|pons|pontine|medulla',VENTRICULAR:'ventric\\w*|hydrocephalus|septum pellucidum|midline shift',VENTRICLES:'ventric\\w*|hydrocephalus|midline shift',EXTRA:'subdural|extradural|epidural|subarachnoid|sdh|edh|sah',SINUSES:'sinus\\w*|mastoid\\w*|orbit\\w*',DIFFUSION:'diffusion|restriction|dwi|adc',DISCS:'dis[ck]s? (?:desiccation|dehydration|height)',ALIGNMENT:'listhesis|spondylolisthesis|lordosis|alignment',VERTEBRAE:'vertebra\\w*|marrow|schmorl\\w*|haemangioma|hemangioma',CANAL:'canal|stenosis',CONUS:'conus|cauda',SELLA:'sella\\w*|pituitar\\w*',PARASPINAL:'paraspinal|sacroiliac|si joints?'};
const WEAK={PARENCHYMA:'infarct\\w*|haematoma|hematoma|haemorrhage|hemorrhage|bleed|gliosis|hypodens\\w*|hyperdens\\w*|atrophy|lesions?|mass|ischa?emi\\w*'};
const GROUP=['calcul\\w*|stones?|concretions?|lithiasis|cholelithiasis|nephrolithiasis|urolithiasis','hydronephros\\w*|hydroureter\\w*|hydroureteronephrosis','dilat\\w*|hydroureter\\w*','mass\\w*|lesions?|sol|tumou?rs?|growth|cysts?|abscess\\w*','effusions?','consolidation\\w*','collapse|atelectasis','ground glass opacit\\w*|ground glass|ggo','nodules?','cavit\\w*','bronchiectasis','pneumothorax','thicken\\w*|thickness','fractures?|intact','haemorrhages?|hemorrhages?|haematomas?|hematomas?|bleeds?|extradural|subdural|subarachnoid|sdh|edh|sah','infarcts?|infarction|ischa?emi\\w*','midline shift|shift','lymph nodes?|lymphadenopathy|nodes?','ascites|free fluid','bulges?|protrusions?|extrusions?|herniations?|compression|indentation|indenting','restriction|restricted','blooming|susceptibility','spondylolisthesis|listhesis|anterolisthesis|retrolisthesis','lytic|expansile|sclerotic','opacit\\w*'];
const FIX=[[/\bcancretions?\b/gi,'concretion'],[/\bhydro nephrosis\b/gi,'hydronephrosis'],[/\bhypo ?dens(?=e|ity)/gi,'hypodens'],[/\bhyper ?dens(?=e|ity)/gi,'hyperdens'],[/\bcalculas\b|\bcalcules\b/gi,'calculus'],[/\bkidny\b/gi,'kidney'],[/\bplural effusion/gi,'pleural effusion'],[/\blever\b/gi,'liver'],[/(\d)\s*(?:\*|×|x|X|by|into)\s*(?=\d)/g,'$1 x '],[/\bcentimet(?:er|re)s?\b/gi,'cm'],[/\bmillimet(?:er|re)s?\b/gi,'mm'],[/(\d) point (\d)/gi,'$1.$2'],[/\bfull stop\b/gi,'.']];
const rx=(s,f='i')=>new RegExp('\\b(?:'+s+')\\b',f),cap=s=>s.charAt(0).toUpperCase()+s.slice(1),NUM='\\d+(?:\\.\\d+)?';
const HEAD=/^([A-Z][A-Z0-9 ,.&\/()-]*):\s*(.*)$/;
const side=t=>/\b(bilateral|both)\b/i.test(t)?'B':(l=>l[0]&&l[1]?'B':l[0]?'R':l[1]?'L':'')([/\bright\b|\brt\b/i.test(t),/\bleft\b|\blt\b/i.test(t)]);
function keysOf(h){if(/GALL/i.test(h))return[SYN.GALL];const w=h.toUpperCase().match(/[A-Z]+/g)||[],k=[];for(const x of w){const y=SYN[x]?x:SYN[x+'S']?x+'S':SYN[x.replace(/S$/,'')]?x.replace(/S$/,''):'';if(y)k.push(SYN[y])}return k}
function fit(sec,c){const h=sec.h;let n=0;for(const k of keysOf(h)){const m=c.match(rx(k,'gi'));if(m)n+=3+m.length}
 if(/CEREBRAL|BRAIN PARENCHYMA/i.test(h)&&rx(WEAK.PARENCHYMA).test(c))n+=1;
 const lv=h.match(/^([CTLS]\d)\s*-\s*([CTLS]?\d)/);if(lv){const m=c.match(/\b([CTLS])\s?(\d)\s*[-\/ ]\s*([CTLS])?\s?(\d)\b/i);return m&&(m[1]+m[2]).toUpperCase()===lv[1]&&lv[2].endsWith(m[4])?20:0}
 if(!n)for(const w of h.toLowerCase().match(/[a-z]{4,}/g)||[])if(!/^(right|left|normal|system|spaces|visualised|tissues?|soft|both)$/.test(w)&&rx(w).test(c))n+=3;
 if(!n&&/KIDNEY/.test(h)&&/hydro(uretero)?nephros/i.test(c))n=2;
 const hs=side(h),cs=side(c);if(n&&(hs==='R'||hs==='L')&&(cs==='R'||cs==='L'))n=hs===cs?n+.5:0;return n}
/* take contradicted items out of "no A, B or C" lists */
function strip(sent,groups){const hit=s=>groups.some(g=>rx(g).test(s));if(!hit(sent))return sent;
 const m=sent.match(/^(.*?\b(?:no(?: obvious| significant| evidence of| sign of| focal)*|not)\s+)(.+?)((?:\s+(?:is|are)\s+(?:seen|noted|present))?(?:\s+(?:on|in|at)\s+(?:this|the|either)\b.*)?\.?)$/i);
 if(!m||/\bnot\s+$/i.test(m[1]))return/\b(no|not|normal|clear|intact|within normal|maintained|preserved|patent)\b/i.test(sent)?'':sent;
 const it=m[2].split(/\s*,\s*|\s+or\s+|\s*\/\s*/).filter(Boolean),keep=it.filter(x=>!hit(x));if(!keep.length||(hit(it.at(-1))&&/\s/.test(it.at(-1))&&keep.every(x=>/^(extradural|subdural|subarachnoid|\w+al)$/i.test(x))))return'';
 return m[1]+(keep.length>1?keep.slice(0,-1).join(', ')+' or '+keep.at(-1):keep[0])+m[3]}
const groups0=c=>GROUP.filter(g=>rx(g).test(c));
const SIZE=/\b(?:enlarged|small|shrunken|bulky|atroph\w*|\w+megaly|(?:reduced|increased) (?:in )?size)\b/i;
const GENERIC=/\b(?:clear|unremarkable|no gross abnormality|normal (?:\w+ ){0,2}(?:attenuation|signal|echo\w*)|normal in (?:attenuation|signal|echo\w*|size \([^)]*\) and echo\w*|size and echo\w*|morphology)|appears? normal|within normal limits|heart size is normal)\b|^Normal\.$/i;
const GLOBAL=['hydronephros\\w*|hydroureteronephrosis','midline shift|midline','ascites|free fluid','lymph nodes?|lymphadenopathy','pneumothorax','pleural effusions?','infarcts?|infarction','haemorrhages?|hemorrhages?|haematomas?|hematomas?','fractures?'];
const sents=x=>x.split(/(?<=\.)\s+(?=[A-Z])/).map(y=>y.trim()).filter(Boolean);
const NEG=/^(?:there (?:is|are) )?(?:no|not|without)\b|\b(?:is|are|appears?|looks?) (?:normal|clear|unremarkable|intact|not (?:seen|dilated))\b|\bwithin normal limits\b|^\s*[\w ]{0,40}\bnormal\W*$/i;
const REST=/\b(rest|otherwise|everything|remaining|other(?:s| organs| findings)?)\b.*\b(normal|unremarkable|clear|nad)\b|^\W*(nad|normal study|normal scan)\W*$/i;
function make(f,find,sex){const checks=[];let t=find;for(const[a,b]of FIX)t=t.replace(a,b);
 const blocks=[];for(const l of f.body.split('\n')){const m=l.trim().match(HEAD),last=blocks.at(-1);if(m)blocks.push({h:m[1].trim(),b:m[2]?[m[2]]:[]});else if(!l.trim())blocks.push({gap:1});else if(last&&last.h&&!last.gap)last.b.push(l.trim());else blocks.push({p:l.trim()})}
 const impI=blocks.findIndex(b=>b.h&&/^(IMPRESSION|CONCLUSION|OPINION)/.test(b.h)),secs=blocks.slice(0,impI<0?undefined:impI).filter(b=>b.h);
 if(sex==='Female'){const p=secs.find(b=>/PROSTATE/.test(b.h));if(p){p.h='UTERUS AND ADNEXA';p.b=['No gross abnormality on this study.'];checks.push('Prostate was replaced with uterus and adnexa. Confirm that line on the images.')}}
 else if(!sex&&secs.some(b=>/PROSTATE|UTERUS|OVAR/.test(b.h)))checks.push('Sex is not given. Confirm that the pelvic organs in the report are right.');
 const parts=[];for(const s of t.split(/\n+|;|\.(?!\d)|\b(?:but|however|except(?: for)?|whereas)\b/i)){let hold='';for(const raw of s.split(/,|\band (?=(?:right|left) (?:kidney|ureter|lung|ovary)\b)/i)){const c=(hold?hold+', ':'')+raw.trim();if(!raw.trim()){continue}if(REST.test(raw)&&!GROUP.some(g=>rx(g).test(raw))){if(hold)parts.push(hold);hold='';parts.push(raw.trim());continue}
   if(secs.some(b=>fit(b,raw))||/\b(ascites|free fluid|lymph|hydronephros)/i.test(raw)){if(hold)parts.push(c);else parts.push(raw.trim());hold=''}else if(parts.length&&s.indexOf(raw)>0&&!hold&&parts.at(-1).src===undefined&&!REST.test(parts.at(-1)))parts[parts.length-1]+=', '+raw.trim();else hold=c}if(hold)parts.push(hold)}
 const fills=[],gone=[],abn=[],extra=[],touched=new Set();let restSaid=false;
 for(let c of parts){c=c.replace(/\s+/g,' ').replace(/^(?:and|also|there (?:is|are)|seen)\s+(?=\w)/i,'').replace(/^(?:an?|the)\s+/i,'').trim();if(!c)continue;if(REST.test(c)&&!GROUP.some(g=>rx(g).test(c))){restSaid=true;continue}
  const sc=secs.map(b=>[fit(b,c),b]).sort((a,b)=>b[0]-a[0]),best=sc[0]&&sc[0][0]?sc[0][1]:null,neg=NEG.test(c)&&!/\d\s*(?:mm|cm)\b|\bnot normal\b|\babnormal/i.test(c);
  if(neg&&groups0(c).length&&groups0(c).every(g=>blocks.some(b=>(b.p||(b.b||[]).join(' ')).split('.').some(x=>/\bno\b|\bnot\b/i.test(x)&&rx(g).test(x)))))continue;
  let to=best?[best]:[];if(best&&side(c)==='B'&&side(best.h)){const base=best.h.replace(/RIGHT|LEFT/,'');to=secs.filter(b=>b.h.replace(/RIGHT|LEFT/,'')===base)}
  if(best&&!side(c)&&side(best.h)&&secs.some(b=>b!==best&&b.h.replace(/RIGHT|LEFT/,'')===best.h.replace(/RIGHT|LEFT/,''))){checks.unshift('Side not stated: "'+c+'". It is under ADDITIONAL FINDINGS.');to=[]}
  const dim=c.match(new RegExp('('+NUM+')\\s*x\\s*('+NUM+')(?:\\s*x\\s*'+NUM+')?\\s*(cm|mm)?','i')),one=c.match(new RegExp('('+NUM+')\\s*(cm|mm)','i')),groups=GROUP.filter(g=>rx(g).test(c));
  const left=c.replace(new RegExp(NUM+'|\\b(?:x|cm|mm|right|left|rt|lt|kidneys?|liver|spleen|prostate|uterus|size|sized|measur\\w*|about|approx\\w*|is|of|in|the|span|canal|ap|diameter|at|and)\\b|[LCTS]\\d\\b|[^a-z0-9]','gi'),'');
  if(to.length===1&&!left&&(dim||one)){const b=to[0],i=b.b.findIndex(x=>x.includes('___'));if(i>=0){const pat=dim?/___ x ___( cm| mm)?/:/___( cm| mm)?/;if(pat.test(b.b[i])&&!(!dim&&/___ x ___/.test(b.b[i]))){b.b[i]=b.b[i].replace(pat,(_,u)=>dim?dim[1]+' x '+dim[2]+' '+(dim[3]||(u||' cm').trim()):one[1]+' '+one[2]);fills.push(b.h);if(dim&&!dim[3])checks.push(b.h+': no unit was dictated for '+dim[1]+' x '+dim[2]+'. The unit in the format was used.');continue}}}
  const line=cap(c).replace(/\s*[.,]*$/,'.');
  if(!to.length){extra.push(line);if(!neg)abn.push(c);continue}
  if(neg){for(const b of to){const terms=groups.length&&groups.every(g=>b.b.some(x=>/\bno\b|\bnot\b/i.test(x)&&rx(g).test(x)));if(!terms&&!/\bnormal\b/i.test(c))b.b.push(line)}continue}
  abn.push(c);
  for(const b of to){touched.add(b);const kept=[];for(const x of sents(b.b.join(' '))){const y=!b.mine?.includes(x)&&(GENERIC.test(x)||SIZE.test(c)&&/normal (?:in )?size|size (?:is|and|are) normal/i.test(x))?'':b.mine?.includes(x)?x:strip(x,groups);if(y)kept.push(y);else gone.push(b.h+': "'+x+'"')}const own=/^[CTLS]\d/.test(b.h)?cap(line.replace(/^(?:at\s+)?[CTLS]\d\s*[-\/]\s*[CTLS]?\d\s*(?:level\s*)?(?:shows?\s+)?/i,'')):line;(b.mine=b.mine||[]).push(own);b.b=[kept.concat(own).join(' ')]}
  const gl=GLOBAL.filter(g=>rx(g).test(c)&&!(g[0]==='m'&&!/shift/i.test(c)));for(const b of secs){if(to.includes(b)||!gl.length)continue;const hs=side(b.h),cs=side(c);if(hs&&hs!=='B'&&cs&&cs!=='B'&&hs!==cs)continue;const o=sents(b.b.join(' '));const n=o.map(x=>b.mine?.includes(x)?x:strip(x,gl));if(n.join()!==o.join()){b.b=[n.filter(Boolean).join(' ')||'___'];checks.push(b.h+': changed because it conflicted with "'+c+'". Confirm.')}}
  const also=sc.filter(x=>x[0]>=3&&!to.includes(x[1])&&!(side(c)&&side(x[1].h)&&side(c)!==side(x[1].h))).map(x=>x[1].h);if(also.length)checks.push('"'+c+'" also concerns '+also.join(', ')+'. Correct the normal wording there.');
  if(/\b(calcul|stone|concretion|nodule|mass|lesion|cyst|abscess|h(?:a)?ematoma|bleed|h(?:a)?emorrhage)/i.test(c)&&!/\d\s*(?:mm|cm)/i.test(c))checks.push('No size given for: '+c+'.')}
 for(const p of blocks)if(p.p&&!/^\d+\./.test(p.p)&&blocks.indexOf(p)>0){const gs=GROUP.filter(g=>abn.some(c=>rx(g).test(c)));if(/^no\b/i.test(p.p)){const own=GROUP.slice(17,19).filter(g=>gs.includes(g));if(own.length){const n=strip(p.p,own);p.p=n}}}
 if(touched.size)checks.push('Confirm the normal wording kept beside your findings in: '+[...touched].map(b=>b.h).join(', ')+'.');
 if(gone.length)checks.push('Normal lines removed, add back what still applies. '+[...new Set(gone)].join(' '));
 if(fills.length)checks.push('Sizes filled in for '+[...new Set(fills)].join(', ')+'. Confirm that "normal size" still fits.');
 if(extra.length)checks.push('Some findings did not match a heading and are under ADDITIONAL FINDINGS. Move them where they belong.');
 if(!restSaid)checks.push('You did not say the rest is normal. Sections you did not mention still carry normal text.');
 const out=[],imp=abn.map((c,i)=>(i+1)+'. '+c.replace(/[.,\s]*$/,'').toUpperCase()+'.');
 const emit=b=>b.gap?'':b.p!==undefined?b.p:b.h+':'+(b.b.length?' '+b.b.join(' '):'');
 const upto=impI<0?blocks.length:impI;for(let i=0;i<upto;i++)if(!(blocks[i].p===''))out.push(emit(blocks[i]));
 if(extra.length)out.push('','ADDITIONAL FINDINGS: '+extra.join(' '),'');
 if(abn.length){out.push('','IMPRESSION:',...imp);if(impI>=0){const tail=[];let on=false;for(let i=impI+1;i<blocks.length;i++){const b=blocks[i];if(b.h)on=true;if(on)tail.push(emit(b))}if(tail.length)out.push('',...tail)}}
 else if(impI>=0)for(let i=impI;i<blocks.length;i++){const b=blocks[i];out.push(b.h&&i===impI?b.h+':'+(b.b.length?'\n'+b.b.join('\n'):''):emit(b))}
 else out.push('','IMPRESSION:','1. NO SIGNIFICANT ABNORMALITY DETECTED.');
 const report=out.join('\n').replace(/\n{3,}/g,'\n\n').trim(),lost=[...new Set(t.match(new RegExp(NUM,'g'))||[])].filter(n=>!report.includes(n));if(lost.length)checks.unshift('These dictated numbers are not in the report: '+lost.join(', ')+'.');
 return{report,checks:[...new Set(checks)]}}
window.basicReport=make;
/* add one finding to a section, dropping the normal lines it contradicts */
window.mergeFinding=(text,find)=>{const g=groups0(find),o=sents(text).map(x=>(GENERIC.test(x)||SIZE.test(find)&&/normal (?:in )?size|size (?:is|and|are) normal/i.test(x)||/^(?:Normal|Seen|Clear|None|Intact|Patent)\b[^_\d]*\.$/.test(x))?'':strip(x,g)).filter(Boolean);return o.concat(find).join(' ')};
window.findingGroups=c=>GROUP.map((g,i)=>rx(g).test(c)?i:-1).filter(i=>i>=0);window.sideOf=side;
}
