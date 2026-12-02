// Zero-dependency backend. Keys live ONLY in process.env (never sent to the browser).
// Gemini is the primary AI provider; Groq is an optional backup used only when Gemini
// is not configured, or when a Gemini call itself fails (quota, outage, bad key, etc).
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
try{for(const l of fs.readFileSync(path.join(__dirname,'.env'),'utf8').split('\n')){const m=l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);if(m&&!l.trim().startsWith('#')&&!(m[1] in process.env))process.env[m[1]]=m[2]}}catch(e){}
const KEY=process.env.GEMINI_API_KEY,MODEL=process.env.GEMINI_MODEL||'gemini-3.8-flash',BASE=process.env.GEMINI_BASE_URL||'https://generativelanguage.googleapis.com/v1beta',PORT=process.env.PORT||3000;
const GKEY=process.env.GROQ_API_KEY,GMODEL=process.env.GROQ_MODEL||'llama-3.3-70b-versatile',GBASE=process.env.GROQ_BASE_URL||'https://api.groq.com/openai/v1';
const PUB=path.join(__dirname,'public'),DATA=path.join(__dirname,'data'),MIME={'.html':'text/html; charset=utf-8','.json':'application/json','.js':'text/javascript','.css':'text/css','.png':'image/png'};
// Other sites allowed to call /api/* from the browser (e.g. the GitHub Pages copy). Comma separated; empty = same site only.
const ORIGINS=(process.env.ALLOWED_ORIGINS||'').split(',').map(o=>o.trim().replace(/[/]+$/,'')).filter(Boolean);
const hits=new Map();const limited=ip=>{const now=Date.now(),a=(hits.get(ip)||[]).filter(t=>now-t<60000);a.push(now);hits.set(ip,a);return a.length>20};
// Behind a host's proxy (Render) every request arrives from the proxy, so use the address it forwards.
// The proxy appends the real client address last, so take the last entry (earlier ones can be faked by the client).
const clientIp=req=>{const x=String(req.headers['x-forwarded-for']||'').split(',').map(s=>s.trim()).filter(Boolean);return x.length?x[x.length-1]:req.socket.remoteAddress};
// AI requests must come from a signed-in Supabase user. The browser sends the user's access token; the server asks
// Supabase whether it is valid (so expired, forged or signed-out tokens are refused) and caches the answer briefly.
// Set AI_REQUIRE_SIGNIN=false only for local development.
const SB_URL=(process.env.SUPABASE_URL||'').replace(/[/]+$/,''),SB_KEY=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.SUPABASE_ANON_KEY||'';
const AUTH_REQUIRED=process.env.AI_REQUIRE_SIGNIN!=='false',authCache=new Map();
async function verifyUser(req){
 const m=/^Bearer[ ]+([A-Za-z0-9._~+/=-]{20,4096})$/.exec(String(req.headers.authorization||''));if(!m)return null;
 const h=crypto.createHash('sha256').update(m[1]).digest('hex'),c=authCache.get(h);if(c&&c.exp>Date.now())return c.user;
 const r=await fetch(SB_URL+'/auth/v1/user',{headers:{apikey:SB_KEY,Authorization:'Bearer '+m[1]}});
 if(!r.ok){if(r.status>=500)throw new Error('Sign-in service unavailable ('+r.status+')');return null}
 const u=await r.json().catch(()=>null);if(!u||!u.id)return null;
 if(authCache.size>5000)authCache.clear();authCache.set(h,{user:{id:u.id},exp:Date.now()+60000});return{id:u.id}}
const send=(res,code,obj)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))};
// img (optional): a PNG Buffer shown to Gemini with the first user turn (the original MathCounts problem page).
const toContents=(input,img)=>(typeof input=='string'?[{role:'user',content:input}]:input).map((t,i)=>({role:t.role=='assistant'?'model':'user',parts:[{text:String(t.content).slice(0,30000)},...(img&&i==0?[{inline_data:{mime_type:'image/png',data:img.toString('base64')}}]:[])]}));
const toMessages=input=>(typeof input=='string'?[{role:'user',content:input}]:input).map(t=>({role:t.role=='assistant'?'assistant':'user',content:String(t.content).slice(0,30000)}));
// Key types: Google AI Studio keys (AIza...) use the generativelanguage endpoint with an x-goog-api-key header.
// Vertex AI Express keys (AQ....) use the aiplatform endpoint with ?key=. Auto-detected; override with GEMINI_BASE_URL / GEMINI_EXPRESS_BASE.
const EXPRESS=process.env.GEMINI_EXPRESS_BASE||'https://aiplatform.googleapis.com/v1/publishers/google';
const redact=(s,k)=>k?String(s).split(k).join('[key]'):String(s);
// One Gemini call against one endpoint. kind: 'express' (aiplatform, ?key=) or 'studio' (generativelanguage, x-goog-api-key).
async function geminiCall(input,kind,img,model,ms){
 model=model||geminiModel;
 const url=kind=='express'?`${EXPRESS}/models/${model}:generateContent?key=${encodeURIComponent(KEY)}`:`${BASE}/models/${model}:generateContent`;
 const headers={'Content-Type':'application/json'};if(kind!='express')headers['x-goog-api-key']=KEY;
 const r=await fetch(url,{method:'POST',headers,signal:AbortSignal.timeout(ms||GEMINI_MS),body:JSON.stringify({contents:toContents(input,img),generationConfig:{temperature:0.4}})}).catch(timedOut('Gemini'));
 const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(redact((j.error&&j.error.message)||('Gemini error '+r.status),KEY));e.status=r.status;
  // Google retires models ("models/X is no longer available ... use models/Y"): switch to the model it names and try again once.
  const m=/no longer available[\s\S]*?use models\/([A-Za-z0-9._-]+)/i.exec(e.message);
  if(m&&model===geminiModel&&m[1]!==geminiModel&&!retired.has(m[1])){retired.add(geminiModel);console.warn(`Gemini model ${geminiModel} is retired; switching to ${m[1]}. Set GEMINI_MODEL=${m[1]} to make this permanent.`);geminiModel=m[1];return geminiCall(input,kind,img,null,ms)}
  throw e}
 const c=j.candidates&&j.candidates[0],t=(c&&c.content&&c.content.parts||[]).map(p=>p.text||'').join('');
 // An empty answer (blocked, or cut off before any text) counts as a failure, so the backup AI gets a chance.
 if(!t.trim()){const e=new Error('Gemini returned no text'+(c&&c.finishReason?' ('+c.finishReason+')':(j.promptFeedback&&j.promptFeedback.blockReason?' ('+j.promptFeedback.blockReason+')':'')));e.status=502;throw e}
 return t}
// The site's host (Render, behind Cloudflare) drops any request that runs past 100 seconds, so each AI call has a time
// limit that leaves room for the backup AI. A timed-out call fails like any other error.
const GEMINI_MS=+process.env.GEMINI_TIMEOUT_MS||30000,GROQ_MS=+process.env.GROQ_TIMEOUT_MS||30000,REQUEST_MS=90000;
const timedOut=who=>e=>{const x=new Error(e&&(e.name=='TimeoutError'||e.name=='AbortError')?who+' took too long to answer':who+' could not be reached ('+(e&&e.message||e)+')');x.status=504;throw x};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// AQ. keys normally belong to Vertex AI (aiplatform). If that endpoint refuses the key (API disabled, wrong
// project type, permission), try the AI Studio endpoint before giving up, and remember whichever one worked.
let geminiKind=null,geminiModel=MODEL;const retired=new Set();
const BUSY=[429,500,503,504]; // overloaded, briefly rate limited or too slow: another model may well answer
// A model that was just busy is skipped for two minutes, so students do not wait out the same timeout on every request.
const busyUntil=new Map(),isBusy=m=>(busyUntil.get(m)||0)>Date.now(),markBusy=m=>busyUntil.set(m,Date.now()+120000);
let lastAnsweredBy=null; // the Gemini model that gave the last answer (shown in the check)
// The standard Gemini models this key may use (AI Studio endpoint): gemini-X.Y-flash, -flash-lite and -pro only (not
// experimental or special-purpose ones), newest generation first and, within one, flash, flash-lite, then pro.
// Reused for an hour. Used only when the main model is busy.
let gemList=null;
async function geminiModels(){
 if(gemList&&Date.now()-gemList.at<3600000)return gemList.list;
 const r=await fetch(`${BASE}/models?pageSize=200`,{headers:{'x-goog-api-key':KEY},signal:AbortSignal.timeout(8000)});const j=await r.json().catch(()=>({}));
 const ver=n=>+/gemini-(\d+(?:\.\d+)?)/.exec(n)[1],rank=n=>/flash-lite$/.test(n)?1:/flash$/.test(n)?0:2;
 const list=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>String(m.name||'').replace(/^models\//,''))
  .filter(n=>/^gemini-\d+(?:\.\d+)?-(?:flash|flash-lite|pro)$/.test(n))
  .sort((x,y)=>ver(y)-ver(x)||rank(x)-rank(y));
 gemList={at:Date.now(),list};return list}
// deadline: when the whole request must be finished (the host drops requests after 100 s); time is kept back for Groq.
async function gemini(input,img,deadline){
 deadline=deadline||Date.now()+REQUEST_MS;const left=()=>deadline-Date.now()-(GKEY?GROQ_MS:0);
 const call=async(kind,m)=>{const t=await geminiCall(input,kind,img,m,Math.min(GEMINI_MS,left()));lastAnsweredBy=m||geminiModel;return t};
 let first;
 if(!geminiKind){
  // AQ. keys normally belong to Vertex AI (aiplatform). If that endpoint refuses the key (API disabled, wrong project
  // type, permission), try the AI Studio endpoint, and remember the one that accepted the key.
  const order=KEY.startsWith('AQ.')&&!process.env.GEMINI_BASE_URL?['express','studio']:['studio'];const errs=[];
  for(const kind of order){try{const t=await call(kind);geminiKind=kind;return t}
   catch(e){errs.push(e);if(BUSY.includes(e.status)){geminiKind=kind;markBusy(geminiModel);first=e;break}if(e.status&&e.status<500)continue;throw e}}
  if(!first){ // every endpoint refused the key: report each one's answer (the second is often the useful one)
   if(errs.length<2)throw errs[0];
   const e=new Error(errs.map((x,i)=>(order[i]=='express'?'Vertex AI endpoint: ':'AI Studio endpoint: ')+x.message).join(' | '));e.status=errs[errs.length-1].status;throw e}}
 else if(!(geminiKind=='studio'&&isBusy(geminiModel))){try{return await call(geminiKind)}catch(e){if(!BUSY.includes(e.status))throw e;markBusy(geminiModel);first=e}}
 if(geminiKind!='studio'){if(first)throw first;return call(geminiKind)}
 // The main model is busy: try up to three other standard Gemini models this key can use (ones not busy just now first).
 const alts=(await geminiModels().catch(()=>[])).filter(m=>m!==geminiModel&&!retired.has(m)).sort((x,y)=>isBusy(x)-isBusy(y)).slice(0,3);
 for(const m of alts){
  if(left()<8000)break;
  try{const t=await call('studio',m);console.warn(`Gemini ${geminiModel} is busy; ${m} answered instead.`);return t}
  catch(e){if(BUSY.includes(e.status))markBusy(m);else if(e.status!=404&&e.status!=400)break}}
 // The main model was skipped as busy and nothing else answered: give it one more chance if there is time.
 if(!first&&left()>=8000){try{return await call('studio')}catch(e){if(BUSY.includes(e.status))markBusy(geminiModel);first=e}}
 if(!first){first=new Error('Gemini is busy right now');first.status=503}
 throw first}
// Which kind of key is set, for the check below (never the key itself).
const keyKind=k=>!k?'none':k.startsWith('AQ.')?'Vertex AI express key (starts with AQ.)':k.startsWith('AIza')?'Google AI Studio key (starts with AIza)':'unrecognised key format';
const STARTED=new Date().toISOString();
// Groq's API is OpenAI-compatible: POST {model, messages} with a Bearer token.
// If the configured model is retired or not enabled for this account, pick an available chat model automatically.
const GPREF=['llama-3.3-70b-versatile','openai/gpt-oss-120b','meta-llama/llama-4-maverick-17b-128e-instruct','meta-llama/llama-4-scout-17b-16e-instruct','openai/gpt-oss-20b','llama-3.1-8b-instant'];
let groqModel=GMODEL;
async function groqCall(input,model){
 const r=await fetch(`${GBASE}/chat/completions`,{method:'POST',signal:AbortSignal.timeout(GROQ_MS),headers:{'Content-Type':'application/json',Authorization:`Bearer ${GKEY}`},body:JSON.stringify({model,messages:toMessages(input),temperature:0.4})}).catch(timedOut('Groq'));
 const j=await r.json().catch(()=>({}));if(!r.ok){const e=new Error(redact((j.error&&j.error.message)||('Groq error '+r.status),GKEY));e.status=r.status;e.code=j.error&&j.error.code;throw e}
 return(j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||''}
async function groqModels(){const r=await fetch(`${GBASE}/models`,{headers:{Authorization:`Bearer ${GKEY}`}});const j=await r.json().catch(()=>({}));
 return(j.data||[]).filter(m=>m.active!==false).map(m=>m.id).filter(id=>!/whisper|tts|guard|playai|orpheus|compound|prompt/i.test(id))}
async function groq(input){
 try{return await groqCall(input,groqModel)}catch(e){
  // Rate or size limits are counted per model on Groq: another model usually still has room.
  if(e.status==429||e.status==413||e.code=='rate_limit_exceeded'){
   const avail=await groqModels().catch(()=>[]);const alt=GPREF.filter(m=>avail.includes(m)).find(m=>m!=groqModel&&!['llama-3.1-8b-instant','openai/gpt-oss-20b'].includes(m));
   if(alt){console.warn(`Groq ${groqModel} hit its limit; trying ${alt}.`);return await groqCall(input,alt)}}
  if(!(e.code=='model_not_found'||e.code=='model_decommissioned'||/does not exist|do not have access|decommissioned/i.test(e.message)))throw e;
  const avail=await groqModels().catch(()=>[]);const pick=[...GPREF.filter(m=>avail.includes(m)),...avail].find(m=>m!=groqModel);
  if(!pick)throw e;console.warn(`Groq model ${groqModel} unavailable; switching to ${pick}. Set GROQ_MODEL=${pick} to make this permanent.`);
  groqModel=pick;return await groqCall(input,pick)}}
// Gemini first (if configured); fall back to Groq only on a Gemini failure or when Gemini isn't configured at all.
// Groq gets the text only (the prompts include the problem's text).
async function askAI(input,img){
 if(KEY){try{return await gemini(input,img,Date.now()+REQUEST_MS)}catch(e){console.error('Gemini failed:',e.message);if(!GKEY)throw e;try{return await groq(input)}catch(e2){console.error('Groq failed:',e2.message);throw new Error(`Primary AI (Gemini) failed: ${e.message}. Backup AI (Groq) also failed: ${e2.message}`)}}}
 if(GKEY)return await groq(input);
 throw new Error('No AI key is set on the server.')}
// /api/health?check=1: asks each configured AI for one word and reports whether it answered (and the error if not).
// Results are reused for a minute, so the check cannot be used to run up the AI bill.
let lastCheck=null;
async function aiCheck(){
 if(lastCheck&&Date.now()-lastCheck.at<60000)return lastCheck.res;
 const one=async(name,fn)=>{const t0=Date.now();try{const t=await fn('Reply with the single word OK.');return{ok:true,ms:Date.now()-t0,reply:String(t).trim().slice(0,20)}}catch(e){return{ok:false,ms:Date.now()-t0,status:e.status||null,error:String(e.message||e).slice(0,700)}}};
 const res={checked:new Date().toISOString(),serverStarted:STARTED,geminiKey:keyKind(KEY),geminiModel,gemini:KEY?await one('gemini',gemini):'not configured',groq:GKEY?await one('groq',groq):'not configured'};
 res.geminiAnsweredBy=res.gemini&&res.gemini.ok?lastAnsweredBy:null;res.geminiBusyNow=[...busyUntil].filter(([m,t])=>t>Date.now()).map(([m])=>m);
 if(KEY&&geminiKind=='studio')res.geminiModelsAvailable=await geminiModels().catch(e=>'could not list: '+e.message);
 lastCheck={at:Date.now(),res};return res}
// Sign-in check shared by the AI endpoints. Returns the user (or {} when sign-in is off), or null after sending the error.
async function gate(req,res,count=true){
 if(!KEY&&!GKEY){send(res,503,{error:'Neither GEMINI_API_KEY nor GROQ_API_KEY is set on the server.'});return null}
 if(AUTH_REQUIRED&&(!SB_URL||!SB_KEY)){send(res,503,{error:'AI sign-in is not configured on the server (set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY).'});return null}
 let who={};if(AUTH_REQUIRED){try{who=await verifyUser(req)}catch(e){console.error('Auth check failed:',e.message);send(res,503,{error:'Could not check your sign-in right now. Try again shortly.'});return null}
  if(!who){send(res,401,{error:'Sign in to use the AI tutor.'});return null}}
 if(count&&(limited(clientIp(req))||(who.id&&limited('user:'+who.id)))){send(res,429,{error:'Too many requests'});return null}
 return who}
async function readJson(req,res,max){let body='';for await(const c of req){body+=c;if(body.length>max){send(res,413,{error:'Too large'});return null}}
 try{return JSON.parse(body||'{}')}catch(e){send(res,400,{error:'Bad JSON'});return null}}
// MathCounts lessons and full solutions, each verified before use (mc-lessons.js).
const MCL=require('./mc-lessons.js')({askAI,pubDir:PUB,sbUrl:SB_URL,sbSecret:process.env.SUPABASE_SECRET_KEY||'',modelName:()=>KEY?geminiModel:groqModel});
const LESSONS=require('./lessons.js')({askAI,dataDir:DATA,sbUrl:SB_URL,sbKey:SB_KEY,sbSecret:process.env.SUPABASE_SECRET_KEY||''});
http.createServer(async(req,res)=>{const url=req.url.split('?')[0];
 if(url.startsWith('/api/')){const o=req.headers.origin;if(o&&ORIGINS.includes(o)){res.setHeader('Access-Control-Allow-Origin',o);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization')}
  if(req.method=='OPTIONS'){res.writeHead(204);return res.end()}}
 if(url=='/api/health'&&/[?&]check=1/.test(req.url))return send(res,200,await aiCheck());
 if(url=='/api/health')return send(res,200,{ai:!!(KEY||GKEY),provider:KEY?'gemini':(GKEY?'groq':null),backup:!!(KEY&&GKEY),model:KEY?geminiModel:(GKEY?groqModel:null),auth:AUTH_REQUIRED});
 if(url=='/api/ai'&&req.method=='POST'){const who=await gate(req,res);if(!who)return;const b=await readJson(req,res,200000);if(!b)return;
  // b.mc: a MathCounts problem id whose original image goes to the AI with the prompt.
  let img=null;if(b.mc!=null){if(!/^20[0-9]{2}[NSP][ST][0-9]{2}$/.test(String(b.mc)))return send(res,400,{error:'Bad problem id'});try{img=fs.readFileSync(path.join(PUB,'mathcounts','img',b.mc+'.png'))}catch(e){}}
  try{if(!b.input)throw new Error('Missing input');return send(res,200,{text:await askAI(b.input,img)})}catch(e){return send(res,500,{error:String(e.message||e)})}}
 // Saved lessons: returns the stored lesson for a problem, or writes, checks and stores one (one AI call per problem).
 if(url=='/api/lesson'&&req.method=='POST'){const who=await gate(req,res);if(!who)return;const b=await readJson(req,res,2000);if(!b)return;
  if(!/^20[0-2][0-9][AB][0-9]{1,2}$/.test(String(b.id||'')))return send(res,400,{error:'Bad problem id'});
  try{return send(res,200,await LESSONS.get(b.id,KEY?geminiModel:groqModel))}catch(e){console.error('Lesson failed:',b.id,e.message);return send(res,e.status||502,{error:String(e.message||e)})}}
 // A MathCounts lesson: ready, or still being written and checked ({status:'working'}: ask again). Asking again does not
 // count against the rate limit; starting work on a new problem does.
 if(url=='/api/mc-lesson'&&req.method=='POST'){const who=await gate(req,res,false);if(!who)return;const b=await readJson(req,res,2000);if(!b)return;
  if(!/^20[0-9]{2}[NSP][ST][0-9]{2}$/.test(String(b.id||'')))return send(res,400,{error:'Bad problem id'});
  try{return send(res,200,await MCL.get(b.id,25000,()=>!(limited(clientIp(req))||(who.id&&limited('user:'+who.id)))))}catch(e){return send(res,e.status||502,{error:String(e.message||e)})}}
 let f=url=='/'?'/index.html':url;const root=f.startsWith('/data/')?DATA:PUB;const file=path.normalize(path.join(root,f.startsWith('/data/')?f.slice(6):f));
 if(!file.startsWith(root))return send(res,403,{error:'Forbidden'});
 fs.readFile(file,(e,d)=>{if(e)return send(res,404,{error:'Not found'});res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream'});res.end(d)})
}).listen(PORT,()=>console.log(`Vertex on http://localhost:${PORT}  (AI ${KEY?'enabled: '+MODEL+(GKEY?' with Groq backup':''):GKEY?'enabled: '+GMODEL+' (Groq only)':'DISABLED: set GEMINI_API_KEY or GROQ_API_KEY'})`));
