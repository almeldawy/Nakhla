/* ==========================================================================
   Guide de conversation : phrases par thème (arabe vocalisé + audio, puis le
   français, dans des blocs séparés), variantes (féminin, pluriel, forme polie)
   et petits dialogues. Entraînement : arabe → français, français → arabe,
   écoute → arabe.
   ========================================================================== */
const gdK=(n,i)=>n+"-"+i;
const gdLearned=t=>t.s.filter((_,i)=>{const r=(S.gdr||{})[gdK(t.n,i)];return r&&r.l>=2}).length;
const gdNV=t=>t.s.reduce((a,p)=>a+(p[2]?p[2].length:0),0);
const gdND=t=>(t.d||[]).reduce((a,d)=>a+d.l.length,0);
const gdNT=t=>t.s.length+gdNV(t)+gdND(t);
// lecture enchaînée (dialogue)
function gdPlay(list,onLine){try{speechSynthesis.cancel()}catch(e){}let i=0;
 const nx=()=>{if(i>=list.length){onLine&&onLine(-1);return}onLine&&onLine(i);
  try{const u=new SpeechSynthesisUtterance(list[i].replace(/\(.*?\)/g,""));u.lang="ar-SA";const av=arVoice();if(av)u.voice=av;u.onend=()=>{i++;setTimeout(nx,350)};u.onerror=()=>onLine&&onLine(-1);speechSynthesis.speak(u)}catch(e){onLine&&onLine(-1)}};
 nx()}
function gdListHtml(){gdInit();
 const tot=GUIDE.reduce((a,t)=>a+gdNT(t),0),np=GUIDE.reduce((a,t)=>a+t.s.length,0),lr=GUIDE.reduce((a,t)=>a+gdLearned(t),0),nd=GUIDE.reduce((a,t)=>a+(t.d||[]).length,0);
 return`<h3>Guide de conversation</h3><p class="sub">${tot} phrases en ${GUIDE.length} thèmes : ${np} phrases à apprendre, leurs variantes (féminin, pluriel, forme polie) et ${nd} petits dialogues. Chaque phrase travaillée revient ensuite en révision à intervalles croissants ; elle est acquise après deux bonnes réponses de suite.</p>
 ${gdRevCard()}<div class="gdtot"><b>${lr}</b> / ${np} phrases acquises</div>
 <div class="cjvl">${GUIDE.map((t,k)=>{const l=gdLearned(t),dn=(t.d||[]).length;return`<button class="glr gdt" data-k="${k}"><span class="glt"><span class="ar">${esc(t.ta)}</span><b>${t.n}. ${esc(t.t)}</b><small class="sub">${t.s.length} phrases${dn?` · ${dn} dialogue${dn>1?"s":""}`:""}${S.gdf[t.n]?" · suivi en révision":""} · ${l} acquises</small><span class="gdbar"><i style="width:${Math.round(l/t.s.length*100)}%"></i></span></span></button>`}).join("")}</div>`}
// retour à la liste : l'onglet Conversation s'il est affiché, sinon la fenêtre
const gdOnTab=()=>typeof tab!="undefined"&&tab==="path"&&S.pv==="conv";
function gdHome(){if(gdOnTab()){closeOv();render()}else gdList()}
function gdList(){const d=document.createElement("div");d.className="ov";
 d.innerHTML=`<div class="sh gdsh" role="dialog" aria-label="Guide de conversation">${gdListHtml()}</div>`;
 closeOv();document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.remove()};
 gdRevWire(d,gdList);
 d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{d.remove();gdTheme(+b.dataset.k)})}
/* onglet « Conversation » de la page d'accueil */
function vConv(v){v.classList.add("v-tp");v.innerHTML=`<div class="tabpg gdpg0">${gdListHtml()}</div>`;gdRevWire(v,gdHome);v.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>gdTheme(+b.dataset.k))}
function gdTheme(k,hide){const t=GUIDE[k];gdInit();const fol=!!S.gdf[t.n];const d=document.createElement("div");d.className="ov";const dn=(t.d||[]).length;
 d.innerHTML=`<div class="sh gdsh" role="dialog" aria-label="${esc(t.t)}"><div class="ar lcti">${esc(t.ta)}</div><p class="lcfr"><b>${t.n}. ${esc(t.t)}</b> · ${t.s.length} phrases</p>
 <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center;margin:6px 0 10px"><button class="btn" id="gdq">S’entraîner</button>${dn?`<button class="btn sec" id="gdd">Dialogues (${dn})</button>`:""}<button class="btn sec" id="gdh">${hide?"Afficher le français":"Masquer le français"}</button><button class="btn sec${fol?" gdfon":""}" id="gdfo" aria-pressed="${fol}">${fol?"✓ Suivi en révision":"Suivre en révision"}</button></div>
 <p class="sub gdfx">${fol?`Ce thème vous donne de nouvelles phrases chaque jour dans « Révision des phrases » (${GD_NEW} par jour au total).`:`Touchez « Suivre en révision » pour apprendre ce thème peu à peu : ${GD_NEW} nouvelles phrases par jour, puis des rappels espacés.`}</p>
 <div class="gdl">${t.s.map((p,i)=>{const[a,f,v]=p;const r=S.gdr[gdK(t.n,i)],ok=r&&r.l>=2;return`<div class="gdp${ok?" ok":""}"><p class="ar gblk"><button class="sp sm" data-say="${esc(a)}" aria-label="Écouter">${SPK}</button>${esc(a)}</p>${hide?`<button class="gdr" data-i="${i}">Voir la traduction</button><p class="gfr" hidden>${esc(f)}</p>`:`<p class="gfr">${esc(f)}</p>`}${v?`<button class="gdvb" aria-expanded="false">Variantes (${v.length})</button><div class="gdv" hidden>${v.map(([lb,va,vf])=>`<div class="gdvi"><small class="gdvl">${esc(lb)}</small><p class="ar gblk"><button class="sp sm" data-say="${esc(va)}" aria-label="Écouter">${SPK}</button>${esc(va)}</p><p class="gfr">${esc(vf)}</p></div>`).join("")}</div>`:""}</div>`}).join("")}</div>
 <button class="btn sec" id="gdb" style="width:100%;margin-top:12px">Tous les thèmes</button></div>`;
 closeOv();document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.remove()};
 d.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
 d.querySelectorAll(".gdr").forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=false;b.remove()});
 d.querySelectorAll(".gdvb").forEach(b=>b.onclick=()=>{const x=b.nextElementSibling;x.hidden=!x.hidden;b.setAttribute("aria-expanded",String(!x.hidden));b.textContent=(x.hidden?"Variantes":"Masquer les variantes")+(x.hidden?` (${x.children.length})`:"")});
 d.querySelector("#gdh").onclick=()=>gdTheme(k,!hide);d.querySelector("#gdb").onclick=gdHome;
 if(dn)d.querySelector("#gdd").onclick=()=>gdDialogs(k);
 d.querySelector("#gdfo").onclick=()=>{S.gdf[t.n]=fol?0:1;save();toast(fol?"Thème retiré des nouvelles phrases (les phrases déjà commencées restent en révision).":"Thème suivi : "+GD_NEW+" nouvelles phrases par jour dans la révision.");gdTheme(k,hide)};
 d.querySelector("#gdq").onclick=()=>gdQuiz(k)}
function gdDialogs(k,j,hide){const t=GUIDE[k],D=t.d||[];j=j||0;const g=D[j];const d=document.createElement("div");d.className="ov";
 d.innerHTML=`<div class="sh gdsh" role="dialog" aria-label="Dialogues"><div class="ar lcti">${esc(g.ta)}</div><p class="lcfr"><b>${esc(g.t)}</b> · dialogue ${j+1} / ${D.length}</p>
 <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center;margin:6px 0 10px"><button class="btn" id="gdpa">▶ Écouter tout le dialogue</button><button class="btn sec" id="gdh">${hide?"Afficher le français":"Masquer le français"}</button></div>
 <div class="gdl gddl">${g.l.map(([w,a,f],i)=>`<div class="gdp gdln${i%2?" b":""}" data-l="${i}"><small class="gdw">${esc(w)}</small><p class="ar gblk"><button class="sp sm" data-say="${esc(a)}" aria-label="Écouter">${SPK}</button>${esc(a)}</p>${hide?`<button class="gdr">Voir la traduction</button><p class="gfr" hidden>${esc(f)}</p>`:`<p class="gfr">${esc(f)}</p>`}</div>`).join("")}</div>
 <div class="row" style="gap:8px;margin-top:12px"><button class="btn sec" id="gdpv" style="flex:1"${j?"":" disabled"}>Précédent</button><button class="btn sec" id="gdnx" style="flex:1"${j<D.length-1?"":" disabled"}>Suivant</button></div>
 <div class="cjvl gddx">${D.map((x,i)=>`<button class="chip${i===j?" on":""}" data-j="${i}">${i+1}. ${esc(x.t)}</button>`).join("")}</div>
 <button class="btn sec" id="gdb" style="width:100%;margin-top:12px">Retour au thème</button></div>`;
 closeOv();document.body.appendChild(d);const stop=()=>{try{speechSynthesis.cancel()}catch(e){}};d.onclick=e=>{if(e.target===d){stop();d.remove()}};
 d.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
 d.querySelectorAll(".gdr").forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=false;b.remove()});
 const ln=[...d.querySelectorAll(".gdln")];
 d.querySelector("#gdpa").onclick=()=>gdPlay(g.l.map(x=>x[1]),i=>ln.forEach((e,n)=>e.classList.toggle("hl",n===i)));
 d.querySelector("#gdh").onclick=()=>{stop();gdDialogs(k,j,!hide)};
 d.querySelector("#gdpv").onclick=()=>{stop();gdDialogs(k,j-1,hide)};d.querySelector("#gdnx").onclick=()=>{stop();gdDialogs(k,j+1,hide)};
 d.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{stop();gdDialogs(k,+b.dataset.j,hide)});
 d.querySelector("#gdb").onclick=()=>{stop();gdTheme(k)}}
/* ---- Répétition espacée des phrases ----
   S.gdr[clé]={l:niveau,d:date ISO de la prochaine révision}. Intervalles comme pour les mots :
   1, 3, 7, 16, 35, 90, 180 puis 365 jours. Une erreur remet la phrase au niveau 0 (à revoir aujourd'hui)
   et elle repasse une fois en fin de séance. S.gdf = thèmes suivis (nouvelles phrases chaque jour). */
const GD_INT=[0,1,3,7,16,35,90,180,365],GD_NEW=5,GD_MAX=15;
const gdDay=n=>iso(new Date(Date.now()+n*864e5));
function gdInit(){S.gd=S.gd||{};S.gdr=S.gdr||{};S.gdf=S.gdf||{};S.gdn=S.gdn||{};
 // reprise de l'ancien compteur : les phrases déjà travaillées entrent en révision
 for(const k in S.gd)if(!S.gdr[k])S.gdr[k]={l:Math.min(S.gd[k],2),d:today()}}
const gdByKey=key=>{const[n,i]=key.split("-").map(Number);const k=GUIDE.findIndex(t=>t.n===n);return k<0||!GUIDE[k].s[i]?null:[k,i]};
const gdDue=()=>{gdInit();const td=today();return Object.keys(S.gdr).filter(x=>S.gdr[x].d<=td&&gdByKey(x)).sort((a,b)=>S.gdr[a].d<S.gdr[b].d?-1:S.gdr[a].d>S.gdr[b].d?1:S.gdr[a].l-S.gdr[b].l)};
function gdNewToday(){gdInit();const left=Math.max(0,GD_NEW-(S.gdn[today()]||0));if(!left)return[];const o=[];
 for(const t of GUIDE){if(!S.gdf[t.n])continue;t.s.forEach((_,i)=>{const x=gdK(t.n,i);if(!S.gdr[x]&&o.length<left)o.push(x)});if(o.length>=left)break}return o}
function gdMark(key,good){gdInit();const r=S.gdr[key]||{l:0,d:today()},isNew=!S.gdr[key];
 if(isNew)S.gdn[today()]=(S.gdn[today()]||0)+1;
 if(good){r.l=Math.min(r.l+1,GD_INT.length-1);r.d=gdDay(GD_INT[r.l])}else{r.l=0;r.d=gdDay(1)}
 S.gdr[key]=r;S.gd[key]=good?(S.gd[key]||0)+1:0}
const gdNext=()=>{gdInit();const td=today(),f=Object.values(S.gdr).map(r=>r.d).filter(d=>d>td).sort()[0];if(!f)return"";const n=Math.round((new Date(f)-new Date(td))/864e5);return n===1?"demain":"dans "+n+" jours"};
function gdRevCard(){gdInit();const due=gdDue().length,nw=gdNewToday().length,fol=Object.keys(S.gdf).filter(n=>S.gdf[n]).length,tot=Object.keys(S.gdr).length;
 const fc=[...Array(7)].map((_,i)=>{const d=gdDay(i);return Object.values(S.gdr).filter(r=>i?r.d===d:r.d<=d).length}),mx=Math.max(1,...fc);
 return`<div class="card gdrc"><b>🧠 Révision des phrases du guide</b><div style="font-size:1.4rem;font-weight:800;margin:6px 0">${due} phrase${due>1?"s":""} à revoir${nw?` · ${nw} nouvelle${nw>1?"s":""}`:""}</div>
 ${due+nw?`<button class="btn" id="gdrv" style="width:100%">Réviser maintenant (${Math.min(GD_MAX,due)+nw})</button>`:`<div class="sub">${tot?"Rien à revoir aujourd’hui"+(gdNext()?" · prochaine révision : "+gdNext():"")+".":"Aucune phrase en révision pour l’instant."} ${fol?"":"Ouvrez un thème et touchez « Suivre en révision » pour recevoir "+GD_NEW+" nouvelles phrases par jour."}</div>`}
 ${tot?`<div class="wk" style="margin-top:10px">${fc.map((x,i)=>`<div><b class="sub" style="font-size:.7rem">${x||""}</b><i style="height:${x/mx*50}px"></i><small>${i?"DLMMJVS"[new Date(Date.now()+i*864e5).getDay()]:"Auj."}</small></div>`).join("")}</div><div class="sub" style="margin-top:6px">${tot} phrase${tot>1?"s":""} en révision · ${fol} thème${fol>1?"s":""} suivi${fol>1?"s":""}</div>`:""}</div>`}
function gdRevWire(root,after){const b=root.querySelector("#gdrv");if(b)b.onclick=()=>gdReview(after)}
function gdReview(after){const due=gdDue().slice(0,GD_MAX),nw=gdNewToday();const items=[...due,...nw].map(gdByKey).filter(Boolean);
 if(!items.length){toast("Rien à réviser pour l’instant.");return}
 gdRun(items,"Révision des phrases",after||gdHome,new Set(nw))}
function gdQuiz(k){const t=GUIDE[k];gdInit();
 // priorité aux phrases à revoir, puis aux moins sues
 const sc=i=>{const r=S.gdr[gdK(t.n,i)];return r?(r.d<=today()?-1:r.l):0};
 const idx=shuffle(t.s.map((_,i)=>i)).sort((a,b)=>sc(a)-sc(b)).slice(0,Math.min(10,t.s.length));
 gdRun(idx.map(i=>[k,i]),t.t,()=>gdTheme(k))}
function gdRun(items,title,back,news){gdInit();news=news||new Set();const Q=items.slice(),N0=Q.length,again=new Set();let n=0,ok=0;
 const d=document.createElement("div");d.className="ov";closeOv();document.body.appendChild(d);
 const step=()=>{if(!Q.length){const m=[];const xp=ok*2;if(xp){addXP(xp,m);bumpStreak(m)}save();const nx=gdNext();
   d.innerHTML=`<div class="sh gdsh" role="dialog"><h3>Séance terminée</h3><p class="cjsc"><b>${ok} / ${n}</b> bonnes réponses${xp?` · +${xp} XP`:""}</p><p class="sub">${gdDue().length?`Encore ${gdDue().length} phrase${gdDue().length>1?"s":""} à revoir aujourd’hui.`:`Plus rien à revoir aujourd’hui${nx?" · prochaine révision : "+nx:""}.`} Les phrases bien sues reviendront dans 1, 3, 7, 16, 35 jours, puis de plus en plus rarement.</p><button class="btn" id="gdr" style="width:100%">Continuer</button><button class="btn sec" id="gdf" style="width:100%;margin-top:10px">Retour</button></div>`;
   d.querySelector("#gdr").onclick=()=>{d.remove();gdDue().length?gdReview(back):back()};d.querySelector("#gdf").onclick=()=>{d.remove();back()};return}
  const[k,i]=Q.shift(),t=GUIDE[k],[a,f]=t.s[i],key=gdK(t.n,i);n++;
  const mode=news.has(key)&&!again.has(key)?"af":["af","fa","la"][Math.floor(Math.random()*3)];
  const others=shuffle(t.s.map((_,j)=>j).filter(j=>j!==i&&t.s[j][1]!==f)).slice(0,3);
  const opts=shuffle([i,...others]);const isAr=mode!=="af";
  const q=mode==="af"?`<p class="cjqq">Que signifie cette phrase ?</p><p class="ar gblk gdqa">${esc(a)}</p>`:mode==="fa"?`<p class="cjqq">Comment dit-on en arabe :</p><p class="gfr gdqf">${esc(f)}</p>`:`<p class="cjqq">Écoutez, puis choisissez la phrase entendue.</p><div style="text-align:center"><button class="sp spl" id="gdpl" aria-label="Écouter">${SPK}</button></div>`;
  const tag=news.has(key)&&!again.has(key)?" · nouvelle phrase":again.has(key)?" · à nouveau":"";
  d.innerHTML=`<div class="sh gdsh" role="dialog" aria-label="Entraînement"><small class="sub">${esc(title)} · ${Math.min(n,N0)} / ${N0}${tag}</small>${title!==t.t?`<small class="sub" style="display:block">${esc(t.t)}</small>`:""}${q}<div class="gdo">${opts.map(j=>`<button class="opt${isAr?" ar":""}" data-j="${j}">${esc(isAr?t.s[j][0]:t.s[j][1])}</button>`).join("")}</div><div id="gdfb"></div></div>`;
  if(mode==="la"){speak(a);d.querySelector("#gdpl").onclick=()=>speak(a)}
  d.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(d.querySelector(".opt.ok"))return;const good=+b.dataset.j===i;
   if(!again.has(key))gdMark(key,good);
   if(good)ok++;else if(!again.has(key)){again.add(key);Q.push([k,i])}
   d.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.j===i)x.classList.add("ok");else if(x===b)x.classList.add("ko")});if(window.fxAnswer)fxAnswer(good,b);
   if(mode!=="la")try{speak(a)}catch(e){}
   const r=S.gdr[key];const when=good&&!again.has(key)?`<p class="sub">Prochaine révision : ${GD_INT[r.l]===1?"demain":"dans "+GD_INT[r.l]+" jours"}.</p>`:!good?`<p class="sub">Elle reviendra en fin de séance, puis demain.</p>`:"";
   d.querySelector("#gdfb").innerHTML=`<div class="gnote gpi"><p><b>${good?"Bonne réponse.":"La bonne réponse :"}</b></p><p class="ar gblk">${esc(a)}</p><p>${esc(f)}</p>${when}</div><button class="btn" id="gdn" style="width:100%;margin-top:10px">${Q.length?"Question suivante":"Voir le résultat"}</button>`;
   d.querySelector("#gdn").onclick=step;save()})};
 step()}
