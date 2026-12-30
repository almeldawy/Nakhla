/* ==========================================================================
   Lectures graduées : de courts textes par niveau. On touche un mot pour
   voir son sens (et sa forme de base) ; la traduction est donnée phrase par
   phrase, l’arabe et le français dans des blocs séparés.
   ========================================================================== */
const LC_PUN=/[،.؟!:«»]/g;
const lcKey=t=>t.replace(LC_PUN,"");
const lcPlain=s=>String(s).replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
let LC_N=null;
function lcGloss(tok){const k=lcKey(tok);if(typeof LECT_G=="undefined")return null;if(LECT_G[k])return LECT_G[k];
 if(!LC_N){LC_N={};for(const x in LECT_G){const n=lcPlain(x);if(!LC_N[n])LC_N[n]=LECT_G[x]}}return LC_N[lcPlain(k)]||null}
/* mot du vocabulaire correspondant à la forme de base (pour « mots connus » et la fiche) */
let LC_V=null;
function lcWord(lemma){if(!lemma)return null;if(!LC_V){LC_V={};(typeof ALL!="undefined"?ALL:[]).forEach(w=>{String(w.a).split("/").forEach(p=>{const k=lcPlain(p.replace(/\(.*?\)/g,"").trim().split(/[\s–-]/)[0]);if(k&&!LC_V[k])LC_V[k]=w})})}
 const first=lemma.split(" ")[0];return LC_V[lcPlain(first)]||null}
function lcStats(t){let n=0,k=0;t.s.forEach(([a])=>a.split(/\s+/).forEach(tok=>{const g=lcGloss(tok);if(!g||!g[1])return;const w=lcWord(g[1]);if(!w)return;n++;if(S.due[w.id]!==undefined)k++}));return n?Math.round(k/n*100):0}
const lcId=t=>"lc"+LECT.indexOf(t);
function lcListHtml(){S.lect=S.lect||{};const cn=typeof curNv=="function"?curNv():1;const lv=[...new Set(LECT.map(t=>t.nv))];
 return`<h3>Lectures</h3><p class="sub">De courts textes classés par niveau. Touchez un mot pour voir son sens ; la traduction est donnée phrase par phrase.</p>
 ${lv.map(n=>`<div class="gun">Niveau ${n}${n==cn?" · votre niveau":""}</div><div class="cjvl">${LECT.filter(t=>t.nv==n).map(t=>{const id=lcId(t),pc=lcStats(t);return`<button class="glr lci" data-i="${LECT.indexOf(t)}"><span class="glt"><span class="ar">${esc(t.ta)}</span><b>${esc(t.t)}</b><small class="sub">${S.lect[id]?"✓ lu · ":""}mots connus : ${pc} %</small></span></button>`}).join("")}</div>`).join("")}`}
function lcList(){const d=document.createElement("div");d.className="ov";
 d.innerHTML=`<div class="sh lcsh" role="dialog" aria-label="Lectures">${lcListHtml()}</div>`;
 closeOv();document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.remove()};
 d.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{d.remove();lcRead(+b.dataset.i)})}
/* onglet « Lecture » de la page d'accueil */
function vLect(v){v.classList.add("v-tp");v.innerHTML=`<div class="tabpg lcpg0">${lcListHtml()}</div>`;v.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>lcRead(+b.dataset.i))}
function lcRead(i){const t=LECT[i],id=lcId(t);S.lect=S.lect||{};
 const d=document.createElement("div");d.className="ov";
 const body=t.s.map(([a],si)=>`<span class="lcs" data-s="${si}">${a.split(/\s+/).map(tok=>`<button class="lcw" data-t="${esc(tok)}">${esc(tok)}</button>`).join(" ")}</span>`).join(" ");
 d.innerHTML=`<div class="sh lcsh lcrd" role="dialog" aria-label="${esc(t.t)}">
 <div class="ar lcti">${esc(t.ta)}</div><p class="lcfr"><b>${esc(t.t)}</b> · niveau ${t.nv}</p>
 <div class="row" style="gap:8px;justify-content:center;margin:6px 0 4px"><button class="btn sec" id="lcall">${SPK} Écouter le texte</button></div>
 <div class="ar lctx">${body}</div>
 <div id="lcpop" class="lcpop" hidden></div>
 <details class="lctr"><summary>Traduction phrase par phrase</summary>${t.s.map(([a,f])=>`<div class="lcp"><p class="ar gblk"><button class="sp sm" data-say="${esc(a)}" aria-label="Écouter">${SPK}</button>${esc(a)}</p><p class="gfr">${esc(f)}</p></div>`).join("")}</details>
 <button class="btn" id="lcok" style="width:100%;margin-top:14px">${S.lect[id]?"Texte déjà lu · Fermer":"J’ai lu ce texte (+10 XP)"}</button></div>`;
 closeOv();document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.remove()};
 d.querySelector("#lcall").onclick=()=>speak(t.s.map(s=>s[0]).join(" "));
 d.querySelectorAll(".lctr [data-say]").forEach(b=>b.onclick=e=>{e.preventDefault();speak(b.dataset.say)});
 const pop=d.querySelector("#lcpop");
 d.querySelectorAll(".lcw").forEach(b=>b.onclick=()=>{d.querySelectorAll(".lcw.on").forEach(x=>x.classList.remove("on"));b.classList.add("on");
  const tok=lcKey(b.dataset.t),g=lcGloss(tok),w=g&&lcWord(g[1]);speak(tok);
  pop.hidden=false;pop.innerHTML=`<div class="ar lcpw">${esc(tok)}</div><p class="lcpg">${g?esc(g[0]):"Pas de traduction pour ce mot."}</p>${g&&g[1]?`<p class="sub lcpl">Forme de base :</p><div class="ar lcpb">${esc(g[1])}</div>`:""}${w?`<button class="btn sec" id="lcf" style="width:100%;margin-top:8px">Voir la fiche du mot</button>`:""}`;
  const f=pop.querySelector("#lcf");if(f)f.onclick=()=>{d.remove();fiche(w)};
  pop.scrollIntoView({block:"nearest",behavior:"smooth"})});
 d.querySelector("#lcok").onclick=()=>{if(!S.lect[id]){S.lect[id]=today();const m=[];addXP(10,m);bumpStreak(m);save();toast("+10 XP · texte lu")}d.remove();if(tab=="path")render()}}
