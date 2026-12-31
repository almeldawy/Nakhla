/* ---- Curiosités : « Le saviez-vous ? », « Vrai ou faux ? », « Un peu d’histoire » et le carnet ---- */
const CUR_D=/[ً-ْٰـ]/g;
const cuBase=a=>String(a).replace(/\s*\(.*?\)/g,"").split(/\s*[\/=≠–-]\s*/)[0].replace(CUR_D,"").trim();
let CU_W=null;
function cuIndex(){if(CU_W)return CU_W;CU_W={};if(typeof CURIO=="undefined"||!ALL.length)return CU_W;
 const by={};CURIO.forEach(c=>(c.a||[]).forEach(a=>(by[a]=by[a]||[]).push(c)));
 ALL.forEach(w=>{if(w.ph||w.x||CU_W[w.id])return;const c=(by[cuBase(w.a)]||[]).find(c=>!c.fx||new RegExp(c.fx).test(String(w.f)));if(c)CU_W[w.id]=c});return CU_W}
const cuOf=w=>w&&cuIndex()[w.id]||null;
const cuAll=()=>typeof CURIO=="undefined"?[]:CURIO;
const cuGot=id=>!!(S.cu&&S.cu[id]);
function cuUnlock(c){if(!c)return false;S.cu=S.cu||{};if(S.cu[c.id])return false;S.cu[c.id]=Date.now();return true}
const cuHist=id=>cuAll().find(c=>c.k=="h"&&c.l===id);
/* titre de la carte selon la sorte */
function cuHead(c,ans){if(c.k=="q")return ans===undefined?"🧐 Vrai ou faux ?":(ans===c.v?"✅ Bonne réponse : ":"❌ Raté : ")+(c.v?"vrai !":"faux !");
 if(c.k=="h")return"📜 Un peu d’histoire";return"💡 Le saviez-vous ?"}
function cuBody(c,full){
 let h="";if(c.k=="q"&&full)h+=`<p class="cuq">${esc(c.s)}</p>`;
 if(c.k=="h")h+=`<p class="cut"><b>${esc(c.t)}</b></p>`;
 if(c.ar)h+=`<div class="ar cuar">${esc(c.ar)}</div>`;
 h+=(c.p||[]).map(t=>`<p>${esc(t).replace(/ﷺ/g,"<span class=\"saw\">ﷺ</span>")}</p>`).join("");
 if(c.c)h+=`<div class="cuc"><div class="ar">${esc(c.c.ar)}</div><p>${esc(c.c.fr)} <small>(${esc(c.c.ref)})</small></p></div>`;
 if(c.w&&c.w.length)h+=`<div class="cuw"><div class="cuwh">🔤 Les mots arabes</div><div class="cuwl">${c.w.map(x=>`<button type="button" class="cuwi" data-cusp="${esc(x.ar)}"><span class="ar">${esc(x.ar)}</span><small>${esc(x.fr)}</small></button>`).join("")}</div></div>`;
 return h}
function cuCard(c,o={}){if(!c)return"";const fav=S.cuf&&S.cuf[c.id];
 return`<div class="anec" data-cu="${c.id}"><h4>${cuHead(c,o.ans)}${c.g&&c.k=="m"?`<small class="cug">${esc(c.g)}</small>`:""}</h4>${cuBody(c,o.full)}${o.noAct?"":`<div class="acts"><button type="button" data-cuf="${c.id}" aria-pressed="${!!fav}">${fav?"★ Dans mes favoris":"☆ Favori"}</button><button type="button" data-cush="${c.id}">${IC(I.share)} Partager</button>${c.ar?`<button type="button" data-cusp="${esc(c.ar)}">${SPK}</button>`:""}</div>`}</div>`}
function cuWire(root){if(!root)return;
 root.querySelectorAll("[data-cuf]").forEach(b=>b.onclick=e=>{e.stopPropagation();S.cuf=S.cuf||{};const id=b.dataset.cuf;if(S.cuf[id])delete S.cuf[id];else S.cuf[id]=1;save();const on=!!S.cuf[id];b.setAttribute("aria-pressed",on);b.textContent=on?"★ Dans mes favoris":"☆ Favori"});
 root.querySelectorAll("[data-cush]").forEach(b=>b.onclick=e=>{e.stopPropagation();cuShare(cuAll().find(c=>c.id==b.dataset.cush))});
 root.querySelectorAll("[data-cusp]").forEach(b=>b.onclick=e=>{e.stopPropagation();speak(b.dataset.cusp)})}
function cuText(c){const L=[];if(c.k=="q")L.push("Vrai ou faux ? "+c.s,"Réponse : "+(c.v?"vrai.":"faux."));else L.push((c.k=="h"?"Un peu d’histoire — ":"Le saviez-vous ? — ")+c.t);
 if(c.ar)L.push(c.ar);(c.p||[]).forEach(t=>L.push(t));if(c.c)L.push(c.c.ar,c.c.fr+" ("+c.c.ref+")");if(c.w&&c.w.length){L.push("","Les mots arabes :");c.w.forEach(x=>L.push(x.ar,"   "+x.fr))}L.push("","— Nakhla, pour apprendre le vocabulaire arabe");return L.join("\n")}
async function cuShare(c){if(!c)return;const t=cuText(c),ti="Une curiosité de Nakhla";
 if(APK&&NA&&typeof NA.shareText=="function"){try{if(NA.shareText(ti,t))return}catch(e){}}
 if(navigator.share){try{await navigator.share({title:ti,text:t});return}catch(e){if(e&&e.name=="AbortError")return}}
 let ok=false;try{if(APK&&NA&&NA.copy)ok=NA.copy(t)}catch(e){}if(!ok)try{await navigator.clipboard.writeText(t);ok=true}catch(e){}
 if(ok)return toast("Curiosité copiée : collez-la où vous voulez");
 const d=document.createElement("div");d.className="ov";d.innerHTML=`<div class="sh"><h3>Partager</h3><textarea class="in" rows="10" readonly style="width:100%;box-sizing:border-box">${esc(t)}</textarea><button class="btn" style="width:100%;margin-top:10px">Fermer</button></div>`;d.onclick=e=>{if(e.target===d||e.target.tagName=="BUTTON")d.remove()};document.body.appendChild(d)}
/* prochaine curiosité à débloquer (vocabulaire d’abord, dans l’ordre du fichier) */
function cuNext(){const L=cuAll().filter(c=>!cuGot(c.id)&&c.k!="h");const known=L.find(c=>c.k=="m"&&ALL.some(w=>cuOf(w)===c&&S.due[w.id]!==undefined));return known||L.find(c=>c.k=="m")||L[0]||null}
/* question « Vrai ou faux ? » pour la pause : une nouvelle d’abord, sinon une ancienne de temps en temps */
function cuPauseQ(){const Q=cuAll().filter(c=>c.k=="q"),n=Q.filter(c=>!cuGot(c.id));if(n.length)return n[Math.random()*Math.min(3,n.length)|0];return Math.random()<.35?Q[Math.random()*Q.length|0]:null}
function cuPause(c,top,onDone){
 scrollTo(0,0);app.className="exv";
 app.innerHTML=top()+`<div class="ex cupz"><div class="cupk">${nk("happy",96)}</div><div class="pmb cupb">Petite pause curiosité ! 🧐</div>
 <div class="card cuqc"><div class="sub cul">Vrai ou faux ?</div><p class="cuq">${esc(c.s)}</p><div class="tf"><button type="button" data-v="1">✓ Vrai</button><button type="button" data-v="0">✗ Faux</button></div><div id="cur"></div></div></div><div class="fbar" id="fb"></div>`;if(window.papierQuiz)papierQuiz();
 $("#x").onclick=()=>onDone(null,true);
 app.querySelectorAll(".tf button").forEach(b=>b.onclick=()=>{const ans=b.dataset.v=="1",ok=ans===c.v;
  app.querySelectorAll(".tf button").forEach(x=>{x.disabled=true;if((x.dataset.v=="1")===c.v)x.classList.add("ok");else if(x===b)x.classList.add("ko")});
  ok?sGood(1):sBad();const tm=$(".tm");if(tm){tm.innerHTML=nk(ok?"wow":"cheer",52)}
  const nw=cuUnlock(c);$("#cur").innerHTML=cuCard(c,{ans});cuWire($("#cur"));
  $("#fb").className="fbar "+(ok?"ok":"ko");$("#fb").innerHTML=`<button class="btn" id="nx" style="width:100%">${ok?"Continuer la séance (+5 XP)":"Continuer la séance"}</button>`;
  save();$("#nx").onclick=()=>onDone(ok,false,nw)})}
/* carnet de curiosités */
function cuCarnetHtml(){const A=cuAll(),g=A.filter(c=>cuGot(c.id)).length;
 return`<div class="card cuk"><b>Carnet de curiosités ${g}/${A.length}</b><div class="sub" style="margin:4px 0 8px">Au moins une nouvelle curiosité à chaque séance terminée, et d’autres en chemin : pauses « Vrai ou faux ? », mots et leçons de grammaire.</div><div class="gpb"><i style="width:${A.length?g/A.length*100:0}%"></i></div><button class="btn" id="cuo" style="width:100%;margin-top:10px">Ouvrir mon carnet</button></div>`}
function cuCarnet(f){const A=cuAll();f=f||"all";const F=[["all","Tout"],["fav","★ Favoris"],["m","Mots"],["q","Vrai ou faux"],["h","Histoire"]];
 const L=A.filter(c=>f=="all"||(f=="fav"?S.cuf&&S.cuf[c.id]:c.k==f));const got=L.filter(c=>cuGot(c.id)).sort((a,b)=>S.cu[b.id]-S.cu[a.id]),lk=L.filter(c=>!cuGot(c.id));
 const d=document.createElement("div");d.className="ov";
 d.innerHTML=`<div class="sh cush"><h3>🗂️ Mon carnet de curiosités</h3><div class="sub">${A.filter(c=>cuGot(c.id)).length} / ${A.length} découvertes</div>
 <div class="cuf" role="tablist">${F.map(([k,n])=>`<button type="button" class="chip ${k==f?"on":""}" data-f="${k}" aria-selected="${k==f}">${n}</button>`).join("")}</div>
 <div class="cug2">${got.map(c=>`<button type="button" class="cui" data-ci="${c.id}">${c.ar?`<span class="ar">${esc(c.ar)}</span>`:`<span class="cue">${c.k=="h"?"📜":"🧐"}</span>`}<b>${esc(c.k=="q"?c.s:c.t)}</b><small>${c.k=="m"?esc(c.g||""):c.k=="q"?"Vrai ou faux":"Grammaire"}</small></button>`).join("")}
 ${lk.slice(0,f=="all"?6:40).map(c=>`<div class="cui lk"><span class="cue">🔒</span><small>${c.k=="h"?"Leçon de grammaire":c.k=="q"?"Pause « Vrai ou faux ? »":"À découvrir"}</small></div>`).join("")}</div>
 ${!got.length?`<p class="sub" style="text-align:center">${f=="fav"?"Touchez « ☆ Favori » sur une curiosité pour la retrouver ici.":"Rien encore dans cette rubrique : continuez vos séances !"}</p>`:""}
 ${f=="all"&&lk.length>6?`<div class="sub" style="text-align:center;margin-top:6px">+ ${lk.length-6} autres à découvrir</div>`:""}
 <button class="btn sec" id="cux" style="width:100%;margin-top:12px">Fermer</button></div>`;
 d.onclick=e=>{if(e.target===d)d.remove()};d.querySelector("#cux").onclick=()=>d.remove();
 d.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{d.remove();cuCarnet(b.dataset.f)});
 d.querySelectorAll("[data-ci]").forEach(b=>b.onclick=()=>cuOpen(cuAll().find(c=>c.id==b.dataset.ci)));
 document.body.appendChild(d)}
function cuOpen(c){if(!c)return;const d=document.createElement("div");d.className="ov";
 d.innerHTML=`<div class="sh">${cuCard(c,{full:1,ans:c.k=="q"?c.v:undefined})}<button class="btn" style="width:100%;margin-top:12px">Fermer</button></div>`;
 d.onclick=e=>{if(e.target===d)d.remove()};d.querySelector(".sh>.btn").onclick=()=>d.remove();cuWire(d);document.body.appendChild(d)}
/* indice de schème pour la famille de mots */
function famTag(x,r){if(!r)return"";const R=r.split(" ").map(s=>s.replace(CUR_D,"")),b=arSplit(x.a)[0].replace(/\s*\(.*?\)/g,"").replace(CUR_D,"").replace(/^ال/,"").replace(/[ةٌ]$/,"");
 if(R.length!=3||R.some(s=>s.length!=1))return"";const [f,a,l]=R,m=s=>b===s;
 if(m(f+"ا"+a+l))return"celui qui fait";if(m("م"+f+a+"و"+l))return"participe passif";
 if(m("م"+f+a+"ا"+l)&&x.a.includes("مِ"))return"instrument";if(m("م"+f+a+l)||m("م"+f+a+l+"ة"))return x.a.startsWith("مِ")?"instrument":"lieu, objet";
 return""}
/* curiosité du jour (accueil) */
function cuDay(){const t=today();if(!S.cuday||S.cuday.d!==t){const L=cuAll().filter(c=>c.k!="h"),n=cuNext()||L[Math.random()*L.length|0];S.cuday={d:t,id:n?n.id:null,r:0}}return cuAll().find(c=>c.id==S.cuday.id)||null}
const cuDayChip=()=>{const c=cuDay();return c&&!S.cuday.r?`<button class="qchip cudc" id="cud">🧐 Curiosité du jour</button>`:""};
function cuDayOpen(){const c=cuDay();if(!c)return;S.cuday.r=1;cuUnlock(c);save();FC=1;render();cuOpen(c)}
/* Astuce de la famille : toujours liée au mot affiché (son propre schème), jamais à un autre mot de la famille. */
function famTip(w,f){if(!w||!w.r)return"";const R=w.r.split(" ").map(s=>s.replace(CUR_D,""));if(R.length!=3||R.some(s=>s.length!=1))return"";
 const [F,A,L]=R,v0=arSplit(w.a)[0].replace(/\s*\(.*?\)/g,"").trim(),v=v0.split("/")[0].trim();if(/\s/.test(v))return"";
 const b=v.replace(CUR_D,"").replace(/^ال/,"").replace(/[ةٌ]$/,""),m=s=>b===s;
 const vform=x=>arSplit(x.a)[0].replace(/\s*\(.*?\)/g,"").split("/")[0].trim();
 const verb=(pre,dbl)=>{const x=(f||[]).find(x=>{if(x===w)return false;const vf=vform(x);return /َ$/.test(vf)&&(pre?vf.startsWith(pre=="أ"?"أَ":pre):/^.َ/.test(vf))&&vf.replace(CUR_D,"")==pre+F+A+L&&vf.includes("ّ")==dbl});return x?{a:vform(x),f:x.f}:null};
 const isVerb=/َ$/.test(v)||/\/\s*ي/.test(w.a);
 let t="",vb=null;
 if(isVerb){
  if(b==F+"ا"+A+L){t="Le alif après la 1re lettre forme un verbe de forme III, qui exprime souvent une action faite avec quelqu’un.";vb=verb("",false)}
  else if(b==F+A+L&&v.includes("ّ")){t="La chadda sur la 2e lettre forme un verbe de forme II, qui exprime souvent l’intensité ou le fait de faire faire.";vb=verb("",false)}
  else if(b=="است"+F+A+L){t="Les lettres alif, sîn et tâʾ au début forment un verbe de forme X, qui exprime souvent l’idée de demander.";vb=verb("",false)}
  else if(b=="ت"+F+"ا"+A+L){t="Le tâʾ au début et le alif après la 1re lettre forment un verbe de forme VI, qui exprime souvent une action réciproque.";vb=verb("",false)}
 }else if(m(F+"ا"+A+L)){t="Ce mot suit le schème fâʿil, celui du participe actif : il désigne celui ou ce qui fait l’action, ou qui est dans cet état.";vb=verb("",false)}
 else if(m("م"+F+A+"و"+L)||(L=="ي"&&/يّ[ٌُ]?$/.test(v)&&m("م"+F+A+L))){t="Ce mot suit le schème mafʿûl : il désigne ce qui subit l’action.";vb=verb("",false)}
 else if(v.replace(/^ال/,"").startsWith("مِ")&&(m("م"+F+A+L)||m("م"+F+A+"ا"+L)||m("م"+F+A+L+"ة"))){t="Le mîm au début, avec une kasra, annonce souvent un instrument : l’outil qui sert à l’action.";vb=verb("",false)}
 else if(v.replace(/^ال/,"").startsWith("مَ")&&(m("م"+F+A+L)||m("م"+F+A+L+"ة"))){t="Le mîm au début, avec une fatḥa, annonce souvent le lieu de l’action, ou ce qui en résulte.";vb=verb("",false)}
 else if(v.replace(/^ال/,"").startsWith("مُ")&&m("م"+F+A+L)&&v.includes("ّ")){const act=/ِّ|ِ[^\u064B-\u0652]*$/.test(v.replace(/[ٌُةً]+$/,"").slice(-3))||v.includes("ّ"+"ِ")||v.includes("ِ"+"ّ");
  t=act?"Le mîm au début, avec une ḍamma, et la chadda sur la 2e lettre : celui qui fait l’action d’un verbe de forme II.":"Le mîm au début, avec une ḍamma, et la chadda sur la 2e lettre suivie d’une fatḥa : ce qui subit l’action d’un verbe de forme II.";vb=verb("",true)}
 else if(m("ت"+F+A+"ي"+L)){t="Le schème tafʿîl est le maṣdar des verbes de forme II : il nomme l’action elle-même.";vb=verb("",true)}
 else if(m("إ"+F+A+"ا"+L)){t="Le schème ifʿâl est le maṣdar des verbes de forme IV : il nomme l’action elle-même.";vb=verb("أ",false)}
 else if(m("است"+F+A+"ا"+L)){t="Le schème istifʿâl est le maṣdar des verbes de forme X, qui expriment souvent l’idée de demander.";vb=verb("است",false)}
 else if(m("ت"+F+"ا"+A+L)){t="Le schème tafâʿul est le maṣdar des verbes de forme VI, qui expriment souvent une action réciproque.";vb=verb("ت",false)}
 else if(m(F+A+"ي"+L)){t="Ce mot suit le schème faʿîl, très fréquent pour les adjectifs qui décrivent une qualité (comme « grand » ou « beau »).";vb=verb("",false)}
 else if(/يّ[ٌُ]?$/.test(v)&&L!="ي"&&b.endsWith(L+"ي")&&b.length>=4){t="La terminaison -iyy forme un adjectif de relation (nisba) : « qui se rapporte à… »."}
 if(!t)return"";if(vb&&vb.a==v)vb=null;
 if(vb)t+=` Même racine que le verbe « ${vb.f} ».`;
 return`<div class="anec fhint"><h4>🧩 Le schème de ce mot</h4><div class="ar fhw" dir="rtl">${vb?esc(vb.a)+" ← ":""}${esc(v)}</div><p>${esc(t)}</p></div>`}
/* Astuces mnémotechniques propres à chaque mot (data/astuces.js) */
let AST_I=null;
function astOf(w){if(!w||w.ph||w.x||typeof ASTUCES=="undefined")return null;if(!AST_I){AST_I={};ASTUCES.forEach(x=>(AST_I[x.k]=AST_I[x.k]||[]).push(x))}
 const k=cuBase(w.a).replace(/^ال/,"");return (AST_I[k]||[]).find(x=>!x.fx||new RegExp(x.fx).test(String(w.f)))||null}
function astHtml(w,compact){const x=astOf(w);if(!x)return"";
 return`<div class="ast"><h4>💡 Astuce pour retenir</h4>${compact?"":`<div class="ar astw" dir="rtl">${esc(dA(w.a))}</div>`}<div class="asts">Se prononce à peu près : « ${esc(x.s)} »</div><p>${esc(x.t)}</p></div>`}
