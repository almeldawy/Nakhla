/* ===== Grammaire (naḥw) — leçons d’après « سلسلة تعليم اللغة العربية » =====
   Une leçon = texte + analyse + règle du livre, puis exercices.
   La règle revient en révision espacée (1, 3, 7, 16, 35 jours), comme les mots. */
const GTY={i:["اسْمٌ","Nom","ism"],f:["فِعْلٌ","Verbe","fiʿl"],h:["حَرْفٌ","Particule","ḥarf"]};
const GPL={i:["الْأَسْمَاءَ","tous les noms"],f:["الْأَفْعَالَ","tous les verbes"],h:["الْحُرُوفَ","toutes les particules"]};
const GIV=[1,3,7,16,35];
const gL=()=>(typeof GRAMMAIRE!="undefined"?GRAMMAIRE.lecons:[]);
const gS=id=>{S.gr=S.gr||{};return S.gr[id]};
const gDue=id=>{const g=gS(id);return !!g&&g.due<=Date.now()};
const gDueCount=()=>gL().filter(l=>gDue(l.id)).length;
const gTok=s=>s.split(/\s+/).filter(Boolean);
/* un proclitique d’une lettre (وَ فَ بِ لِ) s’écrit collé au mot suivant */
const gJoin=(toks,hl)=>toks.map((w,i)=>{const pro=/^[وفبل][َُِ]?$/.test(w);const h=hl!==undefined&&(Array.isArray(hl)?hl[i]:hl===i);return`<span class="gw${h?" "+(typeof h=="string"?"t-"+h:"hl"):""}">${esc(w)}</span>${pro?"":" "}`}).join("");
const gBadge=t=>`<span class="gb t-${t}"><span class="ar">${GTY[t][0]}</span> ${GTY[t][1]}</span>`;
function gSeg(){return`<div class="gseg" role="tablist"><button role="tab" data-pv="voc" aria-selected="${S.pv!=="gram"}" class="${S.pv!=="gram"?"on":""}">${IC(I.book)}Vocabulaire</button><button role="tab" data-pv="gram" aria-selected="${S.pv==="gram"}" class="${S.pv==="gram"?"on":""}"><span class="ar">النَّحْو</span> Grammaire${gDueCount()?`<i class="gdot">${gDueCount()}</i>`:""}</button></div>`}
function gSegWire(v){v.querySelectorAll("[data-pv]").forEach(b=>b.onclick=()=>{S.pv=b.dataset.pv;save();render()})}
function vPathOrGram(v){(S.pv==="gram"?vGram:vPath)(v);v.insertAdjacentHTML("afterbegin",gSeg());gSegWire(v)}
function vGram(v){
 const L=gL(),B=(GRAMMAIRE.livres||[])[0]||{};
 let h=`<div class="gram"><div class="card gbook"><div class="sub">سِلْسِلَةُ تَعْلِيمِ اللُّغَةِ الْعَرَبِيَّةِ · Niveau ${B.niveau||2}</div><div class="ar gbt">${esc(B.ar||"")}</div><p class="sub">Les leçons suivent votre livre de grammaire : le texte, la règle du livre (en arabe, avec sa traduction), puis des exercices. Chaque règle revient ensuite en révision pour ne pas l’oublier.</p></div>`;
 L.forEach((l,i)=>{const g=gS(l.id),du=gDue(l.id),lv=g?g.lv:0;
  h+=`<div class="card glc${du?" du":""}"><div class="glh"><span class="gn">${i+1}</span><div class="glt"><div class="ar">${esc(l.ar)}</div><b>${esc(l.fr)}</b><div class="sub">${esc(l.resume)}</div></div></div>
  <div class="glm">${g?`<span class="gdots">${GIV.map((_,k)=>`<i class="${k<lv?"on":""}"></i>`).join("")}</span><small class="sub">${du?"Règle à revoir aujourd’hui":"Prochaine révision "+(Math.round((g.due-Date.now())/864e5)<=1?"demain":"dans "+Math.round((g.due-Date.now())/864e5)+" jours")} · meilleur score ${g.best}%</small>`:`<small class="sub">Pas encore étudiée</small>`}</div>
  <div class="row glb">${g?`<button class="btn sec" data-gl="${i}">Revoir la leçon</button><button class="btn" data-gr="${i}">${du?"Réviser la règle":"S’exercer"}</button>`:`<button class="btn" data-gl="${i}" style="flex:1">Commencer la leçon</button>`}</div></div>`});
 (GRAMMAIRE.aVenir||[]).forEach((l,i)=>{h+=`<div class="card glc soon"><div class="glh"><span class="gn">${L.length+i+1}</span><div class="glt"><div class="ar">${esc(l.ar)}</div><b>${esc(l.fr)}</b><div class="sub">Bientôt</div></div></div></div>`});
 v.innerHTML=h+`</div>`;
 v.querySelectorAll("[data-gl]").forEach(b=>b.onclick=()=>gLesson(L[+b.dataset.gl]));
 v.querySelectorAll("[data-gr]").forEach(b=>b.onclick=()=>gRun(L[+b.dataset.gr],true));
}
function gLesson(l){
 scrollTo(0,0);app.className="gv";
 const T=l.texte;
 app.innerHTML=`<div class="gtop"><button class="x" id="x" aria-label="Fermer">${IC(I.x)}</button><b>Leçon ${l.num} · ${esc(l.fr)}</b></div><div class="glesson">
 <h2 class="ar gh">${esc(l.ar)}</h2>
 <section class="card"><h3>📖 Le texte <button class="sp" id="gsp" aria-label="Écouter le texte">${SPK}</button></h3><div class="ar gblk">${esc(T.titre)}</div><p class="ar gblk gtx">${esc(T.ar)}</p><p class="gfr">${esc(T.fr)}</p>${T.note?`<small class="sub">${esc(T.note)}</small>`:""}</section>
 <section class="card"><h3>🔍 Analyse</h3>${l.analyse.map(a=>`<div class="gan"><div class="gan1"><span class="ar gw t-${a.t}">${esc(a.mot)}</span>${gBadge(a.t)}</div><p class="ar gblk">${esc(a.ar)}</p><p class="gfr">${esc(a.fr)}</p></div>`).join("")}</section>
 <section class="card"><h3>📏 La règle</h3>${l.regles.map((r,i)=>`<div class="grl"><span class="gn">${i+1}</span><div><p class="ar gblk">${esc(r.ar)}</p><p class="gfr">${esc(r.fr)}</p></div></div>`).join("")}<div class="gkey">${["i","f","h"].map(gBadge).join("")}</div><small class="sub">Ces trois couleurs reviennent dans tous les exercices.</small></section>
 ${l.pieges&&l.pieges.length?`<section class="card gpg"><h3>⚠️ Pour les francophones</h3>${l.pieges.map(p=>`<p>${esc(p)}</p>`).join("")}<small class="sub">Remarques ajoutées par Nakhla, en plus du livre.</small></section>`:""}
 </div><div class="fbar"><button class="btn" id="ggo" style="width:100%">Commencer les exercices</button></div>`;
 $("#x").onclick=()=>{FC=1;render()};$("#gsp").onclick=()=>speak(T.ar);$("#ggo").onclick=()=>gRun(l,false);
 app.querySelectorAll(".gan1 .gw").forEach(x=>{x.style.cursor="pointer";x.onclick=()=>speak(x.textContent)});
}
function gItems(l,rev){
 const sh=a=>shuffle([...a]),N=rev?{c:4,t:1,f:3,d:1}:{c:5,t:2,f:6,d:2};
 const it=[...sh(l.classer).slice(0,N.c).map(x=>({...x,idx:x.k,k:"cls"})),...sh(l.toucher).slice(0,N.t).map(x=>({k:"tap",...x,want:["f","h","i"][Math.random()*3|0]})),
  ...(()=>{const f=sh(l.completer);const o=[];["f","i","h"].forEach(t=>{const a=f.filter(x=>x.t==t);o.push(...a.slice(0,Math.ceil(N.f/3)))});return o.slice(0,N.f)})().map(x=>({k:"fill",...x})),...sh(l.definir).slice(0,N.d).map(x=>({k:"def",...x}))];
 const out=sh(it);const d=out.findIndex(x=>x.k=="def");if(d>0&&!rev){out.unshift(out.splice(d,1)[0])}return out}
function gRun(l,rev){
 const q=gItems(l,rev),n0=q.length;let done=0,ok=0,tot=0,miss=0,xp=0,combo=0;
 const top=()=>`<div class="top"><button class="x" id="x" aria-label="Quitter">${IC(I.x)}</button><div class="bar"><i style="width:${done/n0*100}%"></i></div><b>${combo>=3?"🔥 "+combo:""}</b><span class="tm">${nk("happy",52)}</span></div>`;
 const quit=()=>{S.ps=null;if(xp>0){const m=[];bumpStreak(m);addXP(xp,m)}save();FC=1;render()};
 const step=()=>{if(!q.length)return fin();const e=q.shift();scrollTo(0,0);app.className="exv";let body="",ans=null;
  const opts3=()=>`<div class="opts">${["i","f","h"].map(t=>`<button class="opt gopt" data-t="${t}"><span class="ar">${GTY[t][0]}</span><small>${GTY[t][1]}</small></button>`).join("")}</div>`;
  if(e.k=="cls")body=`<div class="h">Quelle est la nature du mot en couleur ?</div><div class="q gq"><button class="sp" id="sp" aria-label="Écouter">${SPK}</button><div class="ar gsent">${gJoin(gTok(e.p),e.idx)}</div></div>`+opts3();
  if(e.k=="def")body=`<div class="h">Quel type de mot cette définition décrit-elle ?</div><div class="q gq"><div class="ar gdef">${esc(e.q)}</div><div class="gfr">${esc(e.fr)}</div></div>`+opts3();
  if(e.k=="fill")body=`<div class="h">Choisissez le mot qui complète la phrase</div><div class="q gq"><div class="ar gsent">${esc(e.q).replace("___",'<span class="gblank">…</span>')}</div></div><div class="opts">${e.o.map((o,i)=>`<button class="opt ar" data-i="${i}">${esc(o)}</button>`).join("")}</div>`;
  if(e.k=="tap")body=`<div class="h">Touchez ${GPL[e.want][1]} (<span class="ar">${GPL[e.want][0]}</span>)</div><div class="q gq"><button class="sp" id="sp" aria-label="Écouter">${SPK}</button><div class="ar gsent gtap">${e.p.map((w,i)=>`<button class="gtk" data-i="${i}" aria-pressed="false">${esc(w)}</button>`).join("")}</div></div>`;
  app.innerHTML=top()+`<div class="ex">${body}</div><div class="fbar" id="fb">${e.k=="tap"?'<button class="btn" id="vf" style="width:100%">Vérifier</button>':""}</div>`;
  $("#x").onclick=quit;const sp=$("#sp");if(sp)sp.onclick=()=>speak(e.k=="tap"?e.p.join(" "):e.p);
  const grade=(c,extra)=>{tot++;const mo=c?(combo+1>=5?"cool":combo+1>=3?"wink":"cheer"):"sad",tm=$(".tm");if(tm){tm.innerHTML=nk(mo,52);const sv=tm.firstChild;if(sv)sv.classList.add(c?"hop":"shk")}
   if(c){ok++;combo++;xp+=e.retry?5:10;sGood(combo);if(combo==3||combo==5)comboPop(combo)}else{combo=0;miss++;sBad()}
   S.ps={xp,d:today()};save();const fb=$("#fb");fb.className="fbar "+(c?"ok":"ko");
   fb.innerHTML=`<div class="fm gfx"><span class="fi">${IC(c?I.check:I.x)}</span><b>${c?PR[Math.random()*4|0]+(combo>=3?" 🔥×"+combo:""):"Réponse correcte"}</b>${extra||""}</div><button class="btn ${c?"":"red"}" id="nx">Continuer</button>`;
   $("#nx").onclick=()=>{if(c)done++;else q.splice(Math.min(2,q.length),0,{...e,retry:(e.retry||0)+1});step()}};
  const why=t=>`<div class="gwhy">${gBadge(t)} <span>${esc(t=="i"?"Il nomme une personne ou une chose.":t=="f"?"Il indique une action (passée, présente ou future).":"Son sens n’apparaît qu’avec d’autres mots.")}</span></div>`;
  if(e.k=="cls"||e.k=="def"){const bs=[...app.querySelectorAll(".gopt")];bs.forEach(b=>b.onclick=()=>{const c=b.dataset.t===e.t;bs.forEach(x=>{x.disabled=true;if(x.dataset.t===e.t)x.classList.add("ok")});if(!c)b.classList.add("ko");
   grade(c,e.k=="cls"?`<div class="ar gsent sm">${gJoin(gTok(e.p),gTok(e.p).map((_,i)=>i===e.idx?e.t:false))}</div><div>${esc(e.fr)}</div>${why(e.t)}${e.why?`<div class="gnote">${esc(e.why)}</div>`:""}`:why(e.t))})}
  if(e.k=="fill"){const bs=[...app.querySelectorAll(".opt")];bs.forEach(b=>b.onclick=()=>{const c=+b.dataset.i===e.c;bs.forEach(x=>{x.disabled=true;if(+x.dataset.i===e.c)x.classList.add("ok")});if(!c)b.classList.add("ko");
   const full=e.q.replace("___",e.o[e.c].replace(/ـ$/,""));grade(c,`<div class="ar gsent sm">${esc(full)}</div><div>${esc(e.fr)}</div><div class="gwhy">${gBadge(e.t)} <span>Le mot manquant est ${e.t=="i"?"un nom":e.t=="f"?"un verbe":"une particule"}.</span></div>${e.why?`<div class="gnote">${esc(e.why)}</div>`:""}`);
   const ss=app.querySelector(".gsent");if(ss)ss.innerHTML=esc(e.q).replace("___",`<span class="gblank f">${esc(e.o[e.c])}</span>`)})}
  if(e.k=="tap"){const bs=[...app.querySelectorAll(".gtk")];bs.forEach(b=>b.onclick=()=>{if(b.disabled)return;const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);b.classList.toggle("on",on)});
   $("#vf").onclick=()=>{const sel=bs.map(b=>b.getAttribute("aria-pressed")==="true"),want=e.t.map(t=>t===e.want);if(!sel.some(Boolean))return toast("Touchez au moins un mot");const c=sel.every((s,i)=>s===want[i]);
    bs.forEach((b,i)=>{b.disabled=true;b.classList.remove("on");b.classList.add("t-"+e.t[i]);if(sel[i]&&!want[i])b.classList.add("bad");if(!sel[i]&&want[i])b.classList.add("miss")});
    grade(c,`<div>${esc(e.fr)}</div><div class="gkey">${[...new Set(e.t)].map(gBadge).join("")}</div>`)}}
 };
 const fin=()=>{const t=today(),msgs=[];if(!miss)xp+=10;const acc=Math.round(ok/tot*100)||0;
  const g=S.gr[l.id]||{n:0,lv:0,best:0,due:0};g.n++;g.best=Math.max(g.best||0,acc);
  /* règle : monte d’un cran si ≥ 80 % de bonnes réponses du premier coup, sinon redescend */
  g.lv=acc>=80?Math.min(GIV.length,(g.lv||0)+(rev||g.n==1?1:0)||1):Math.max(0,(g.lv||0)-1);g.due=Date.now()+GIV[Math.max(0,g.lv-1)]*864e5*(.9+Math.random()*.2);S.gr[l.id]=g;
  const s0=S.last===t?-1:curStreak();bumpStreak(msgs);const sUp=s0>=0&&S.last===t;const gg=addXP(xp,msgs);S.ses++;const qq=dq();qq.ses++;if(!miss)qq.perf++;
  let gm=5+(!miss?10:0);QS.forEach(([n,f,gl,r],i)=>{if(f(qq)>=gl&&!qq.cl.includes(i)){qq.cl.push(i);gm+=r;msgs.push(`🎯 Quête : ${n} (+💎${r})`)}});S.gem+=gm;gm+=gg;S.ps=null;save();
  document.querySelectorAll(".cpop").forEach(x=>x.remove());scrollTo(0,0);app.className="endv";
  const nx=Math.round((g.due-Date.now())/864e5);
  app.innerHTML=`<div class="end"><div class="enk">${nk(acc>=80?"wow":"cheer",170)}</div><h2 class="eh">${!miss?"Sans faute !":acc>=80?"Règle acquise !":"Bien joué, continue !"}</h2><div class="sub" style="margin-top:-6px">Grammaire · ${esc(l.fr)}</div><div class="est"><div class="es y"><small>Total XP</small><div>${IC(I.star)}<b data-cu="${xp}" data-pre="+">+${xp}</b></div></div><div class="es g"><small>Précision</small><div>${IC(I.check)}<b data-cu="${acc}" data-suf="%">${acc}%</b></div></div><div class="es b"><small>Gemmes</small><div>${IC(I.gem)}<b data-cu="${gm}" data-pre="+">+${gm}</b></div></div></div><div class="card"><b>📏 Révision de la règle</b><div class="sub" style="margin-top:4px">${acc>=80?`La règle reviendra ${nx<=1?"demain":"dans "+nx+" jours"}, pour l’ancrer dans la mémoire.`:"Moins de 80 % : la règle reviendra demain. Relisez la leçon si besoin."}</div></div>${msgs.map(m=>`<p>${m}</p>`).join("")}</div><div class="fbar"><div class="row" style="gap:10px"><button class="btn sec" id="c" style="flex:1">${acc>=80?"Retour":"Relire la leçon"}</button><button class="btn" id="cn" style="flex:2">Continuer</button></div></div>`;
  const go=()=>{countUp(app);confetti();fan()};
  if(sUp){const cs=curStreak(),d=document.createElement("div");d.className="ov stov";d.innerHTML=`<div class="stbox" role="dialog" aria-label="Série"><div class="bflame">${FLAME}<b data-cu="${cs}">${cs}</b></div><h2>${cs>1?"jours de série !":"jour de série !"}</h2><p class="sub">Reviens demain pour continuer !</p>${weekHtml()}<button class="btn" id="skx" style="width:100%;margin-top:18px">Continuer</button></div>`;document.body.appendChild(d);countUp(d);fan();d.querySelector("#skx").onclick=()=>{d.remove();go()}}else go();
  const cf=()=>document.querySelectorAll(".cf,.stov").forEach(x=>x.remove());
  $("#c").onclick=()=>{cf();if(acc>=80){S.pv="gram";tab="path";FC=1;render()}else gLesson(l)};$("#cn").onclick=()=>{cf();S.pv="gram";tab="path";FC=1;render()}};
 step();
}
