/* ---- Curiosités : « Le saviez-vous ? », « Vrai ou faux ? », « Un peu d’histoire » et le carnet ---- */
const CUR_D=/[ً-ْٰـ]/g;
const cuBase=a=>String(a).replace(/\s*\(.*?\)/g,"").split(/\s*[\/=≠–-]\s*/)[0].replace(CUR_D,"").trim();
let CU_W=null;
function cuIndex(){if(CU_W)return CU_W;CU_W={};if(typeof CURIO=="undefined"||!ALL.length)return CU_W;
 const by={};CURIO.forEach(c=>(c.a||[]).forEach(a=>by[a]=c));
 ALL.forEach(w=>{if(w.ph||w.x)return;const c=by[cuBase(w.a)];if(c&&!CU_W[w.id])CU_W[w.id]=c});return CU_W}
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
 h+=(c.p||[]).map(t=>`<p>${esc(t)}</p>`).join("");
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
 <div class="card cuqc"><div class="sub cul">Vrai ou faux ?</div><p class="cuq">${esc(c.s)}</p><div class="tf"><button type="button" data-v="1">✓ Vrai</button><button type="button" data-v="0">✗ Faux</button></div><div id="cur"></div></div></div><div class="fbar" id="fb"></div>`;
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
 if(m(f+a+"ي"+l))return"qualité";return""}
/* curiosité du jour (accueil) */
function cuDay(){const t=today();if(!S.cuday||S.cuday.d!==t){const L=cuAll().filter(c=>c.k!="h"),n=cuNext()||L[Math.random()*L.length|0];S.cuday={d:t,id:n?n.id:null,r:0}}return cuAll().find(c=>c.id==S.cuday.id)||null}
const cuDayChip=()=>{const c=cuDay();return c&&!S.cuday.r?`<button class="qchip cudc" id="cud">🧐 Curiosité du jour</button>`:""};
function cuDayOpen(){const c=cuDay();if(!c)return;S.cuday.r=1;cuUnlock(c);save();FC=1;render();cuOpen(c)}
