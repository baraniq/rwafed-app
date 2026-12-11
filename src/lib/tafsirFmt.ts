// @ts-nocheck
/* منسّق نصوص التفسير منقول حرفيًا من روافد ك (hadi/js/hadi-4.js، الأسطر 256–385):
   يميّز النص القرآني (tq) وقول المعصوم (tm) وكلام المفسّر، ويفصل العناوين والهوامش والمصادر،
   ويصحّح الكلمات الملتصقة في التفسير الروائي. لا يُعدَّل هنا إلا ما يلزم ليعمل خارج روافد ك (AY والدوال المساعدة). */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function norm(s){return s.replace(/[ً-ٰٟۖ-ۭـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
let AY=[];
/** نص الآيات للبحث بصيغة روافد ك: بلا تشكيل، والبسملة محذوفة من أول السور عدا الفاتحة */
export function setAyat(ayat){if(AY.length)return;AY=ayat.map(a=>{const strip=a[1]===1&&a[0]!==1;const q=norm(a[6]||'');return{q:strip?q.replace(/^بسم الله الرحمن الرحيم\s*/,''):q}})}
let QSTR=null,QSTR2=null;
function tnq(s){return norm(String(s)).replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/يي/g,'ي').replace(/[^ء-ي\s]/g,' ').replace(/(^|\s)([وفبلك])\s+(?=\S)/g,'$1$2').replace(/\s+/g,' ').trim()}
function qIndex(){if(!QSTR)QSTR=' '+AY.map(a=>tnq(a.q||'')).join(' | ')+' ';return QSTR}
function qIndex2(){if(!QSTR2)QSTR2=' '+AY.map(a=>tnq(a.q||'')).join(' ')+' ';return QSTR2}
const QSTOP=new Set('في من على الى إلى عن ان أن إن ما لا هو هي هذا هذه ذلك تلك الذي التي كان قد ثم او أو و ف ب ل لم لن اي أي كل بل قال يقول الله'.split(' '));
function isQuran(s,min=2){const n=tnq(s);if(!n)return false;const w=n.split(' ');if(w.length<min)return false;if(w.length===1&&(QSTOP.has(w[0])||w[0].length<3))return false;return qIndex().includes(' '+n+' ')||qIndex().includes(' '+n)}
let QG=null;function qGrams(){if(!QG){QG=new Set();const w=qIndex2().trim().split(' ');for(let i=0;i+3<w.length;i++)QG.add(w[i]+' '+w[i+1]+' '+w[i+2]+' '+w[i+3])}return QG}
/* unquoted Qur'an inside narrations and prose: runs of ≥min words that follow the mushaf word for word */
function quranRuns(t,min){const G=qGrams(),tk=[];const re=/\S+/g;let m;
  while((m=re.exec(t))){const w=tnq(m[0]);if(!w)continue;const last=tk[tk.length-1];
    if(last&&last.pre){last.w+=w;last.e=m.index+m[0].length;last.pre=false;continue}
    tk.push({w,s:m.index,e:m.index+m[0].length,pre:/^[وفبلك]$/.test(w)})}
  const out=[];let i=0;while(i+3<tk.length){const g=tk[i].w+' '+tk[i+1].w+' '+tk[i+2].w+' '+tk[i+3].w;
    if(G.has(g)){let j=i+3;while(j+1<tk.length&&G.has(tk[j-2].w+' '+tk[j-1].w+' '+tk[j].w+' '+tk[j+1].w))j++;
      if(j-i+1>=min)out.push([tk[i].s,tk[j].e]);i=j+1}else i++}
  return out}
function isQuranX(s){const n=tnq(s);if(!n||n.split(' ').length<2)return false;return qIndex2().includes(' '+n+' ')}
const HON='\\s*(?:\\((?:ع|ص|عليه السلام|عليهم السلام|عليها السلام|عليهما السلام|صلى الله عليه و ?آ?ا?له(?: و ?سلم)?|صلي الله عليه و ?آله)\\)|عليه السلام|عليهم السلام|عليها السلام|صلى الله عليه و ?آ?ا?له(?: و ?سلم)?|صلي الله عليه و ?آله(?: و ?سلم)?)?';
const SPK='(?:(?:رسول الله|أمير المؤمنين|امير المؤمنين|أميرالمؤمنين|الإمام [^\\s،:()]{2,14}|الامام [^\\s،:()]{2,14}|الصادق|الباقر|الرضا|الكاظم|السجاد|الجواد|الهادي|العسكري|أبي عبد الله|ابي عبد الله|أبو عبد الله|ابو عبد الله|أبي جعفر|ابي جعفر|أبو جعفر|ابو جعفر|أبي الحسن|ابي الحسن|أبو الحسن|ابو الحسن)'+HON+'|(?:النبي|الرسول|علي|على|الحسن|الحسين|فاطمة|الزهراء|المهدي)'+HON.slice(0,-1)+')';
const RE_MASUM=new RegExp('(?:عن|قال|فقال|يقول|روي عن|وعن|و عن)\\s*'+SPK+'\\s*(?:أنه|انه)?\\s*(?:قال|يقول|في قوله)?\\s*:?\\s*','g');
const RE_MASUM2=/(?:قال|فقال)\s*(?:\((?:ع|ص)\)|عليه السلام|عليهم السلام|صلى الله عليه و ?آ?ا?له(?: و ?سلم)?)\s*:?\s*/g;
const RE_QTAG=/(?:(?:في |و ?)?(?:قوله|بقوله|يقول|قال(?: الله)?)\s*(?:تعالى|سبحانه|عز و ?جل|جل و ?علا|جل شأنه|تبارك و ?تعالى)|قوله|فتقول|تقول الآية|تقول|يقول|حيث يقول|إذ يقول|اذ يقول|بقوله)\s*:\s*/g;
const RE_CTX=/(?:روا?ية|روايات|روي|يروى|الحديث|حديث|الخبر|قال|يقول|فقال|سئل|سأل|(?:\(|\s)(?:ع|ص)\)|عليه السلام|عليهم السلام|عليها السلام|صلى الله عليه|صلي الله عليه|رسول الله|أمير المؤمنين|امير المؤمنين|الإمام|الامام|الصادق|الباقر|الرضا)[^«»"]{0,70}$/;
/* returns [[start,end,cls]] on the raw text */
function tmarks(t,tid){const R=[];
  /* «…» and "…" quotes: Qur'an if it matches the mushaf; the Ma'sum's speech only when the context says so; otherwise the commentator's own quotation (left plain) */
  const quote=(m,q,o)=>{const one=tnq(q).split(' ').length===1;
    const pre=t.slice(Math.max(0,o-40),o);
    if(isQuran(q,one?1:2)||isQuranX(q)||(!one&&/(?:(?:تعالى|تعالي|سبحانه|عز و ?جل|جل و ?علا|جل شأنه)\s*:?|(?:الآية|آية|قوله|بقوله)\s*:)\s*$/.test(pre)))R.push([o,o+m.length,'tq']);
    else if(!one&&RE_CTX.test(t.slice(Math.max(0,o-90),o)))R.push([o,o+m.length,'tm']);return m};
  t.replace(/«([^»]{1,600})»/g,quote);
  t.replace(/"([^"\n]{2,600})"/g,(m,q,o)=>tnq(q).split(' ').length>=2?quote(m,q,o):m);
  /* shubbar weaves Qur'an words in (…) */
  if(tid==='shubbar')t.replace(/\(\s*([^()]{1,240}?)\s*\)/g,(m,q,o)=>{if(!/^(ع|ص|عليه السلام|عليهم السلام|رض|قده|ره)$/.test(q.trim())&&!/^[٠-٩\d\s–-]+$/.test(q))R.push([o,o+m.length,'tq']);return m});
  /* after «قوله تعالى:» take the longest run of words that exists in the mushaf (may cross into the next verse) */
  let m;RE_QTAG.lastIndex=0;while((m=RE_QTAG.exec(t))){const st=m.index+m[0].length;if(t[st]==='«'||t[st]==='"')continue;const strong=/تعالى|سبحانه|عز|جل|تبارك/.test(m[0]);const rest=t.slice(st,st+700);const W=rest.split(/(\s+)/);let best=0,acc='';
    for(let i=0;i<W.length;i+=2){if(/[«»():.؟!\[\]،؛]/.test(W[i])&&i>0)break;acc+=(i?W[i-1]:'')+W[i];if(((i===0&&strong)||i>=2)&&(i===0?isQuran(acc,1):(isQuran(acc)||isQuranX(acc))))best=acc.length;if(acc.length>420)break}
    if(!best&&strong){const w0=W[0].replace(/[.،:؛]+$/,'');if(/^(?:الم|المص|الر|المر|كهيعص|طه|طسم|طس|يس|ص|حم|عسق|ق|ن)$/.test(tnq(w0)))best=w0.length}
    if(best)R.push([st,st+best,'tq'])}
  for(const[a,b]of quranRuns(t,tid==='ahl'?4:tid==='shubbar'?99:5))R.push([a,b,'tq']);
  /* speech of the Ma'sum (peace be upon them) */
  for(const re of [RE_MASUM,RE_MASUM2]){re.lastIndex=0;while((m=re.exec(t))){const st=m.index+m[0].length;if(st>=t.length)break;
    if(t[st]==='«'){const e=t.indexOf('»',st);if(e>0&&e-st<900){R.push([m.index,st,'ts']);if(!R.some(r=>r[0]===st))R.push([st,e+1,isQuran(t.slice(st+1,e))?'tq':'tm'])}continue}
    if(!/قال|يقول/.test(m[0]))continue;
    const seg=t.slice(st,st+520);const e=seg.search(/[.؟!\n\u2029]|\s(?:أقول|اقول|و قال|وقال|قلت)\s/);const len=e<0?Math.min(seg.length,360):e+1;
    if(len>8){const body=t.slice(st,st+len).replace(/[.؟!\s]+$/,'');R.push([m.index,st,'ts']);R.push([st,st+len,(isQuran(body)||isQuranX(body))?'tq':'tm'])}}}
  /* inline source citations: (المصدر: …) and «… ج ١ ص ٢» */
  t.replace(/\((?:المصدر|المصادر|راجع|انظر)\s*:?[^()]{3,140}\)/g,(x,o)=>{R.push([o,o+x.length,'tsrc']);return x});
  t.replace(/(?:[^\s.،:«»()]{2,24}\s){0,3}(?:ج|الجزء|المجلد)\s*[٠-٩\d]+\s*[،,]?\s*(?:ص|صفحة)\s*[٠-٩\d]+(?:\s*[-–ـ]\s*[٠-٩\d]+)?(?:\s*[،,]?\s*ح\s*[٠-٩\d]+)?/g,(x,o)=>{R.push([o,o+x.length,'tsrc']);return x});
  t.replace(/(?:المصدر السابق|نفس المصدر|المصدر نفسه)\s*:?\s*(?:(?:ص|صفحة)\s*[٠-٩\d]+(?:\s*[-–ـ]\s*[٠-٩\d]+)?)?(?:\s*[،,]?\s*ح\s*[٠-٩\d]+)?/g,(x,o)=>{R.push([o,o+x.length,'tsrc']);return x});
  /* footnote numbers glued to words */
  t.replace(/([^\s٠-٩\d(\[\-–:])([٠-٩]{1,2})(?=[\s.،:؛»]|$)/g,(x,a,n,o)=>{R.push([o+1,o+1+n.length,'fn']);return x});
  /* resolve overlaps: earlier & longer wins, Qur'an beats speech */
  const pr={tq:4,fn:3,tsrc:2,tm:1,ts:0};R.sort((a,b)=>a[0]-b[0]||pr[b[2]]-pr[a[2]]||(b[1]-b[0])-(a[1]-a[0]));
  const out=[];let end=-1;for(const r of R){if(r[0]>=end){out.push(r);end=r[1]}}
  return out}
const tesc=x=>esc(x).replace(/\u2029/g,' ').replace(/\u2012/g,' – ');
function inl(t,tid){const M=tmarks(t,tid);let h='',p=0;for(const[s,e,c]of M){h+=tesc(t.slice(p,s));h+=c==='fn'?`<sup class="fn" data-n="${tesc(t.slice(s,e))}">${tesc(t.slice(s,e))}</sup>`:`<span class="${c}">${tesc(t.slice(s,e))}</span>`;p=e}return h+tesc(t.slice(p))}
const HEADS=/^(?:\(?\s*)(بيان|بحث روائي|بحث فلسفي|بحث علمي|بحث أخلاقي|بحث اخلاقي|بحث قرآني|بحث تاريخي|بحث اجتماعي|كلام في [^)]{2,60}|التفسير|سبب النزول|شأن النزول|شان النزول|اشارات|إشارات|التعاليم|الدروس|ملاحظات|ملاحظة|بحوث|نكات|النكات|الإعراب|الاعراب|اللغة|المعنى|القراءة|الآية|الآيات|خلاصة|الخلاصة|سؤال|الجواب|مقدمة|ملاحظتان|ملاحظات مهمة|تنبيه|تنبيهات|بحثان|جواب|السؤال)(?:\s*\))?\s*:?\s*$/;
const AD=d=>+String(d).replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x));
/* footnotes listed at the end ("١تفسير … ج ١ ص ٢ ٢المصدر السابق …") → separate hāmish */
function splitNotes(t){const re=/(^|[\s.:؛،»)])([٠-٩]{1,2})\s?(?=[^\s٠-٩\-–)(.])/g,C=[];let m;while((m=re.exec(t))){const i=m.index+m[1].length;if(/(?:^|\s)(?:ج|ص|ح|الجزء|المجلد|صفحة|الآية|آية|رقم|الخطبة|حكمة|ط|و)\s*$/.test(t.slice(Math.max(0,i-12),i)))continue;C.push({i,n:AD(m[2]),s:m.index+m[0].length})}
  let best=null;for(let k=0;k<C.length;k++){if(C[k].n!==1||C[k].i<t.length*.35)continue;const ch=[C[k]];let want=2;for(let j=k+1;j<C.length;j++)if(C[j].n===want){ch.push(C[j]);want++}
    if(ch.length>=2&&(!best||ch.length>best.length))best=ch}
  if(!best){/* notes that start later than ١ (earlier ones lost) */for(let k=0;k<C.length;k++){if(C[k].i<t.length*.5)continue;const ch=[C[k]];let want=C[k].n+1;for(let j=k+1;j<C.length;j++)if(C[j].n===want){ch.push(C[j]);want++}if(ch.length>=3&&(!best||ch.length>best.length))best=ch}}
  if(!best)return{body:t,notes:[]};
  const notes=best.map((c,i)=>({n:c.n,t:t.slice(c.s,i+1<best.length?best[i+1].i:t.length).trim()})).filter(x=>x.t);
  return{body:t.slice(0,best[0].i).trim(),notes}}
/* a line of verses with their numbers: «الم (١) ذلك الكتاب … (٢)» */
function verseLine(p){const parts=p.split(/\s*\(([٠-٩]{1,3})\)\s*/);if(parts.length<3)return null;const segs=[];
  for(let i=0;i<parts.length;i+=2){const tx=parts[i].trim(),n=parts[i+1];if(!tx&&n==null)continue;if(!tx)return null;
    if(!(isQuran(tx,1)||isQuranX(tx)||/^(?:الم|المص|الر|المر|كهيعص|طه|طسم|طس|يس|ص|حم|عسق|ق|ن)$/.test(tnq(tx))))return null;segs.push([tx,n||''])}
  return segs.length?segs:null}
const BASM=/^بسم الله الرحمن الرحيم$/;
/* long paragraphs → readable chunks: at sentence ends, else at a comma / «و» / «(» outside quotes */
function chunk(p,tid){const out=[];let cur='';for(const s of p.split(/(?<=[.؟!])\s+/)){cur+=(cur?' ':'')+s;if(cur.length>600){out.push(cur);cur=''}}if(cur)out.push(cur);
  const fin=[];for(let c of out){while(c.length>1100){let cut=-1,dq=0,dp=0;for(let i=0;i<c.length;i++){const ch=c[i];if(ch==='«')dq++;else if(ch==='»')dq=Math.max(0,dq-1);else if(ch==='(')dp++;else if(ch===')')dp=Math.max(0,dp-1);
        if(i>=560&&!dq&&(tid==='shubbar'?(ch==='('&&dp===1&&c[i-1]===' '):(!dp&&(ch==='،'||(ch===' '&&c[i+1]==='و'&&c[i+2]===' '))))){cut=ch==='('?i:i+1;break}}
      if(cut<0||cut>c.length-200)break;fin.push(c.slice(0,cut).trim());c=c.slice(cut).trim()}fin.push(c)}
  return fin}
function fmtTafsir(raw,tid){let t=String(raw||'').replace(/\r/g,'');let NOTES=[];
  if(tid==='amthal'||tid==='noor'||tid==='mizan'){const sp=splitNotes(t);t=sp.body;NOTES=sp.notes}
  if(tid==='ahl'){t=t.replace(/ ([ً-ْ]) ?/g,'$1').replace(/([ء-ي]) (?=[ً-ْ])/g,'$1')
      /* words glued in the source: «هَذِهِالْآيَةَ» «اللَّهِحَتَّى» */
      .replace(/([ء-ي][ً-ْ]*[ء-ي][ً-ْ]*[ء-ي][ًٌٍَُِّ]+)(ال(?:ْ[ء-ي]|[ء-ي][َُِ]?ّ|[ء-ي]ّ))/g,'$1 $2')
      .replace(/(الل[َّ]*[َّ]*هِ?|اللهِ)(?=[ء-ي])/g,'$1 ')}
  const B=[];
  /* al-Mizan surah header: (٢) «سورة البقرة و هي مائتان و ست و ثمانون آية» (٢٨٦) */
  t=t.replace(/^\s*\([٠-٩]{1,3}\)\s*«\s*(سورة[^»]{2,120})»\s*\([٠-٩]{1,3}\)\s*/,(m,x)=>{B.push({k:'sh',t:x.replace(/\s+و\s+/g,' و')});return ''});
  /* opening verse block */
  t=t.replace(/^\s*(?:الآية\s*)?(?:\[(سورة[^\]]{3,60})\]\s*)?([^()\n]{8,1600}?)\s*\(([٠-٩]{1,3})\)\s*/,(m,ref,v,n)=>{if(/\n/.test(v)||!isQuran(v.split(' ').slice(0,6).join(' ')))return m;B.push({k:'verse',ref:ref||'',t:v.trim(),n});return ''});
  t=t.replace(/^\s*⟨\s*(.+?)\s*⟩\s*\n?/,(m,x)=>{B.push({k:'h',t:x});return ''});
  /* inline section titles of al-Mizan: (بيان) (بحث روائي) … */
  t=t.replace(/\s*\((بيان|بحث روائي|بحث [^()]{2,30}|كلام في [^()]{2,60})\)\s*/g,'\n\n¶H:$1\n\n');
  /* passage reference [سورة البقرة (٢): الآيات ١ الى ٥] */
  t=t.replace(/\s*\[\s*(سورة [^\]()]{2,30})\s*\([٠-٩]{1,3}\)\s*:\s*(الآيات|الآية|الايات|الاية)\s*([^\]]{1,30})\]\s*/g,(m,s,w,r)=>'\n\n¶R:'+s.trim()+' · '+(w.includes('ات')?'الآيات ':'الآية ')+r.replace(/\s*(?:الى|إلى)\s*/,'\u2012')+'\n\n');
  /* sub-titles in square brackets */
  t=t.replace(/\s*\[([^\]\n]{3,80})\]\s*/g,(m,x)=>/سورة|آية/.test(x)?m:'\n\n¶S:'+x+'\n\n');
  /* noor bullets and enumerations on their own lines */
  t=t.replace(/(^|[\s:])-\s+(?=\S)/g,'$1\n¶L:').replace(/\s(?=(?:أولاً|أولا|ثانياً|ثانيا|ثالثاً|ثالثا|رابعاً|رابعا|خامساً|خامسا|سادساً|سادسا)\s*[:–-])/g,'\n¶L:').replace(/(^|\s)(?=[٠-٩]{1,2}\s?[-–ـ]\s?\S)/g,'$1\n¶N:');
  /* re-join lines the source broke mid-sentence; keep real paragraph ends, headings and lists */
  const L0=t.split(/\n+/).map(x=>x.trim()).filter(Boolean),L=[];
  const isHead=x=>x.startsWith('¶')||HEADS.test(x)||(/:$/.test(x)&&x.split(' ').length<=9&&!/قال|قوله|يقول|تقول|عن /.test(x));
  for(const x of L0){const prev=L[L.length-1];
    if(prev!=null&&/^[٠-٩\d]{1,2}\s*[.،]?$/.test(x)&&!prev.startsWith('¶')){L[L.length-1]=prev+x;continue}
    if(prev!=null&&!isHead(prev)&&!isHead(x)&&!/[.؟!:»)\]"…؛]$/.test(prev)&&!verseLine(prev)&&!verseLine(x)&&!BASM.test(tnq(prev))){L[L.length-1]=prev+'\u2029'+x;continue}
    L.push(x)}
  for(let para of L){
    if(para.startsWith('¶H:')){B.push({k:'h',t:para.slice(3)});continue}
    if(para.startsWith('¶S:')){B.push({k:'h2',t:para.slice(3)});continue}
    if(para.startsWith('¶R:')){B.push({k:'ref',t:para.slice(3)});continue}
    if(para.startsWith('¶L:')){B.push({k:'li',t:para.slice(3)});continue}
    if(para.startsWith('¶N:')){B.push({k:tid==='ahl'?'nar':'li',t:para.slice(3)});continue}
    if(BASM.test(tnq(para))){B.push({k:'vb',segs:[[para,'']]});continue}
    const vl=verseLine(para);if(vl){const last=B[B.length-1];if(last&&last.k==='vb')last.segs.push(...vl);else B.push({k:'vb',segs:vl});continue}
    const hm=para.match(/^([^:.،«»()]{2,48}):\s*(.*)$/);
    if(hm&&(HEADS.test(hm[1])||(hm[1].split(' ').length<=6&&!/قال|قوله|تعالى|يقول|تقول|عن |روي|سئل/.test(hm[1])&&hm[2].length>40))){B.push({k:'h',t:hm[1]});if(hm[2])B.push({k:'p',t:hm[2]});continue}
    if(HEADS.test(para)){B.push({k:'h',t:para.replace(/[():]/g,'').trim()});continue}
    if(/:$/.test(para)&&para.split(' ').length<=9&&!/قال|قوله|يقول|تقول|عن /.test(para)){B.push({k:'h2',t:para.replace(/:$/,'')});continue}
    /* very long paragraphs: break at sentence ends roughly every ~650 chars */
    if(para.length>900){for(const c of chunk(para,tid))B.push({k:tid==='ahl'?'nar':'p',t:c})}
    else B.push({k:'p',t:para})}
  /* a verse box that repeats only the single ayah already shown above is dropped */
  const B2=B.filter(b=>b.k!=='verse'&&!(b.k==='vb'&&b.segs.length===1&&b.segs[0][1]));
  return B2.map(b=>b.k==='sh'?`<div class="tsh">${esc(b.t)}</div>`:b.k==='ref'?`<div class="tref">${esc(b.t).replace(/\u2012/g,' – ')}</div>`:
    b.k==='vb'?`<div class="tv">${b.segs.map(([x,n])=>esc(x)+(n?` <span class="tvn">${esc(n)}</span>`:'')).join(' ')}</div>`:
    b.k==='h'?`<h4 class="th">${esc(b.t)}</h4>`:b.k==='h2'?`<h5 class="th2">${esc(b.t)}</h5>`:
    b.k==='li'?`<p class="tli">${inl(b.t,tid)}</p>`:b.k==='nar'?`<div class="tnar">${inl(b.t,tid)}</div>`:`<p>${inl(b.t,tid)}</p>`).join('')+
    (NOTES.length?`<div class="tnotes"><b>الهوامش والمصادر</b>${NOTES.map(x=>`<p id="tn-${x.n}"><span class="tnn">${esc(String(x.n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]))}</span>${inl(x.t,tid)}</p>`).join('')}</div>`:'')}


export { fmtTafsir, inl, tmarks, AD };
