/* ==========================================================================
   Guide de conversation : 800 phrases en 20 thèmes. Chaque phrase : l’arabe
   (vocalisé, audio) puis le français, dans des blocs séparés.
   Entraînement : arabe → français, français → arabe, écoute → arabe.
   ========================================================================== */
const gdK=(n,i)=>n+"-"+i;
const gdLearned=t=>t.s.filter((_,i)=>((S.gd||{})[gdK(t.n,i)]||0)>=2).length;
function gdList(){S.gd=S.gd||{};const d=document.createElement("div");d.className="ov";
 const tot=GUIDE.reduce((a,t)=>a+t.s.length,0),lr=GUIDE.reduce((a,t)=>a+gdLearned(t),0);
 d.innerHTML=`<div class="sh gdsh" role="dialog" aria-label="Guide de conversation"><h3>Guide de conversation</h3><p class="sub">${tot} phrases utiles en 20 thèmes, pour le voyage et la vie de tous les jours. Une phrase est acquise après deux bonnes réponses à l’entraînement.</p>
 <div class="gdtot"><b>${lr}</b> / ${tot} phrases acquises</div>
 <div class="cjvl">${GUIDE.map((t,k)=>{const l=gdLearned(t);return`<button class="glr gdt" data-k="${k}"><span class="glt"><span class="ar">${esc(t.ta)}</span><b>${t.n}. ${esc(t.t)}</b><small class="sub">${t.s.length} phrases · ${l} acquises</small><span class="gdbar"><i style="width:${Math.round(l/t.s.length*100)}%"></i></span></span></button>`}).join("")}</div></div>`;
 closeOv();document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.remove()};
 d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{d.remove();gdTheme(+b.dataset.k)})}
function gdTheme(k,hide){const t=GUIDE[k];S.gd=S.gd||{};const d=document.createElement("div");d.className="ov";
 d.innerHTML=`<div class="sh gdsh" role="dialog" aria-label="${esc(t.t)}"><div class="ar lcti">${esc(t.ta)}</div><p class="lcfr"><b>${t.n}. ${esc(t.t)}</b> · ${t.s.length} phrases</p>
 <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center;margin:6px 0 10px"><button class="btn" id="gdq">S’entraîner</button><button class="btn sec" id="gdh">${hide?"Afficher le français":"Masquer le français"}</button></div>
 <div class="gdl">${t.s.map(([a,f],i)=>{const ok=(S.gd[gdK(t.n,i)]||0)>=2;return`<div class="gdp${ok?" ok":""}"><p class="ar gblk"><button class="sp sm" data-say="${esc(a)}" aria-label="Écouter">${SPK}</button>${esc(a)}</p>${hide?`<button class="gdr" data-i="${i}">Voir la traduction</button><p class="gfr" hidden>${esc(f)}</p>`:`<p class="gfr">${esc(f)}</p>`}</div>`}).join("")}</div>
 <button class="btn sec" id="gdb" style="width:100%;margin-top:12px">Tous les thèmes</button></div>`;
 closeOv();document.body.appendChild(d);d.onclick=e=>{if(e.target===d)d.remove()};
 d.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
 d.querySelectorAll(".gdr").forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=false;b.remove()});
 d.querySelector("#gdh").onclick=()=>gdTheme(k,!hide);d.querySelector("#gdb").onclick=gdList;
 d.querySelector("#gdq").onclick=()=>gdQuiz(k)}
function gdQuiz(k){const t=GUIDE[k],N=Math.min(10,t.s.length);S.gd=S.gd||{};
 // priorité aux phrases pas encore acquises
 const idx=shuffle(t.s.map((_,i)=>i)).sort((a,b)=>(S.gd[gdK(t.n,a)]||0)-(S.gd[gdK(t.n,b)]||0)).slice(0,N);
 let n=0,ok=0;const d=document.createElement("div");d.className="ov";closeOv();document.body.appendChild(d);
 const step=()=>{if(n>=N){const m=[];const xp=ok*2;if(xp){addXP(xp,m);bumpStreak(m)}save();
   d.innerHTML=`<div class="sh gdsh" role="dialog"><h3>Entraînement terminé</h3><p class="cjsc"><b>${ok} / ${N}</b> bonnes réponses${xp?` · +${xp} XP`:""}</p><p class="sub">${esc(t.t)} : ${gdLearned(t)} phrases acquises sur ${t.s.length}.</p><button class="btn" id="gdr" style="width:100%">Recommencer</button><button class="btn sec" id="gdf" style="width:100%;margin-top:10px">Revoir les phrases</button></div>`;
   d.querySelector("#gdr").onclick=()=>{d.remove();gdQuiz(k)};d.querySelector("#gdf").onclick=()=>{d.remove();gdTheme(k)};return}
  const i=idx[n++],[a,f]=t.s[i],mode=["af","fa","la"][Math.floor(Math.random()*3)];
  const others=shuffle(t.s.map((_,j)=>j).filter(j=>j!==i)).slice(0,3);
  const opts=shuffle([i,...others]);const isAr=mode!=="af";
  const q=mode==="af"?`<p class="cjqq">Que signifie cette phrase ?</p><p class="ar gblk gdqa">${esc(a)}</p>`:mode==="fa"?`<p class="cjqq">Comment dit-on en arabe :</p><p class="gfr gdqf">${esc(f)}</p>`:`<p class="cjqq">Écoutez, puis choisissez la phrase entendue.</p><div style="text-align:center"><button class="sp spl" id="gdpl" aria-label="Écouter">${SPK}</button></div>`;
  d.innerHTML=`<div class="sh gdsh" role="dialog" aria-label="Entraînement"><small class="sub">${esc(t.t)} · question ${n} / ${N}</small>${q}<div class="gdo">${opts.map(j=>`<button class="opt${isAr?" ar":""}" data-j="${j}">${esc(isAr?t.s[j][0]:t.s[j][1])}</button>`).join("")}</div><div id="gdfb"></div></div>`;
  if(mode==="la"){speak(a);d.querySelector("#gdpl").onclick=()=>speak(a)}
  d.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(d.querySelector(".opt.ok"))return;const good=+b.dataset.j===i;const key=gdK(t.n,i);
   if(good){ok++;S.gd[key]=(S.gd[key]||0)+1}else S.gd[key]=0;
   d.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.j===i)x.classList.add("ok");else if(x===b)x.classList.add("ko")});
   if(mode!=="la")try{speak(a)}catch(e){}
   d.querySelector("#gdfb").innerHTML=`<div class="gnote gpi"><p><b>${good?"Bonne réponse.":"La bonne réponse :"}</b></p><p class="ar gblk">${esc(a)}</p><p>${esc(f)}</p></div><button class="btn" id="gdn" style="width:100%;margin-top:10px">${n>=N?"Voir le résultat":"Question suivante"}</button>`;
   d.querySelector("#gdn").onclick=step;save()})};
 step()}
