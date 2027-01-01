/* ===== Grammaire (naḥw) — leçons d’après « سلسلة تعليم اللغة العربية » =====
   Une leçon = texte + analyse + règle du livre, puis exercices.
   La règle revient en révision espacée (1, 3, 7, 16, 35 jours), comme les mots. */
const GTY={i:["اسْمٌ","Nom","ism"],f:["فِعْلٌ","Verbe","fiʿl"],h:["حَرْفٌ","Particule","ḥarf"]};
const GPL={i:["الْأَسْمَاءَ","tous les noms"],f:["الْأَفْعَالَ","tous les verbes"],h:["الْحُرُوفَ","toutes les particules"]};
const GIV=[1,3,7,16,35];
/* Explication par défaut des questions portant sur le mot lui-même (lettre, schème, racine…) :
   la traduction seule n’explique pas la réponse. */
function gW(w){if(!w)return"";if(typeof w=="string")return`<div class="gnote">${esc(w)}</div>`;return`<div class="gnote gpi"><p>${esc(w[0])}</p>${w.slice(1).map(([ar,fr])=>`<div class="gex"><p class="ar gblk">${gFmt(ar)}</p><p class="gfr">${esc(fr)}</p></div>`).join("")}</div>`}
const GWHY=[[/ʿayn al-fiʿl de ce/,"La ʿayn al-fiʿl est la 2e lettre de la racine : celle qui prend la place du ʿayn dans le modèle faʿala."],
 [/fâʾ al-fiʿl de ce/,"La fâʾ al-fiʿl est la 1re lettre de la racine : celle qui prend la place du fâʾ dans le modèle faʿala."],
 [/lâm al-fiʿl de ce/,"La lâm al-fiʿl est la 3e lettre de la racine : celle qui prend la place du lâm dans le modèle faʿala."],
 [/schème/,"On remplace les lettres de la racine par fâʾ, ʿayn et lâm, en gardant les voyelles et les lettres ajoutées."],
 [/racine de ce/,"On enlève les lettres ajoutées et on rétablit la lettre faible tombée ou transformée."],
 [/lettres ont été ajoutées/,"On compare avec le verbe nu de trois lettres : tout le reste est ajouté."],
 [/Combien de lettres a l’accompli/,"On compte les lettres de l’accompli (3e personne du masculin singulier), sans les voyelles."]];
(typeof GRAMMAIRE!="undefined"&&typeof GRAM_CP!="undefined"?GRAMMAIRE.lecons:[]).forEach(l=>{if(!l.cp&&GRAM_CP[l.id])l.cp=GRAM_CP[l.id]});
(typeof GRAMMAIRE!="undefined"&&typeof GRAM_EX2!="undefined"?GRAMMAIRE.lecons:[]).forEach(l=>{if(GRAM_EX2[l.id]&&l.ex&&!l._ex2){l.ex=l.ex.concat(GRAM_EX2[l.id]);l._ex2=1}});
(typeof GRAMMAIRE!="undefined"?GRAMMAIRE.lecons:[]).forEach(l=>(l.ex||[]).forEach((e,i)=>{if(e&&!e.w&&typeof GRAM_W!="undefined"&&GRAM_W[l.id+"#"+i])e.w=GRAM_W[l.id+"#"+i];if(e&&e.k=="q"&&!e.w){const m=GWHY.find(([r])=>r.test(e.h));if(m)e.w=m[1]}}));
const gL=()=>(typeof GRAMMAIRE!="undefined"?GRAMMAIRE.lecons:[]);
const gS=id=>{S.gr=S.gr||{};return S.gr[id]};
const gDue=id=>{const g=gS(id);return !!g&&g.due<=Date.now()};
const gDueCount=()=>gL().filter(l=>gDue(l.id)).length;
const gTok=s=>s.split(/\s+/).filter(Boolean);
/* un proclitique d’une lettre (وَ فَ بِ لِ) s’écrit collé au mot suivant */
const gJoin=(toks,hl)=>toks.map((w,i)=>{const pro=/^[وفبل][َُِ]?$/.test(w);const h=hl!==undefined&&(Array.isArray(hl)?hl[i]:hl===i);return`<span class="gw${h?" "+(typeof h=="string"?"t-"+h:"hl"):""}">${esc(w)}</span>${pro?"":" "}`}).join("");
const gBadge=t=>`<span class="gb t-${t}"><span class="ar">${GTY[t][0]}</span> ${GTY[t][1]}</span>`;
function gSeg(){const pv=["gram","conj","lect","conv"].includes(S.pv)?S.pv:"voc";
 let cd=0;try{cd=typeof gdDue=="function"?gdDue().length+gdNewToday().length:0}catch(e){}
 const T=[["voc",`<span class="ar">الْمُفْرَدَات</span>`,"Vocabulaire",0],["gram",`<span class="ar">النَّحْو</span>`,"Grammaire",gDueCount()],["conj",`<span class="ar">التَّصْرِيف</span>`,"Conjugaison",0]];
 if(typeof LECT!="undefined")T.push(["lect",`<span class="ar">الْقِرَاءَة</span>`,"Lecture",0]);
 if(typeof GUIDE!="undefined")T.push(["conv",`<span class="ar">الْمُحَادَثَة</span>`,"Conversation",cd]);
 return`<div class="gseg gseg${T.length}" role="tablist">${T.map(([k,ic,n,b])=>`<button role="tab" data-pv="${k}" aria-selected="${pv===k}" class="${pv===k?"on":""}">${ic} ${n}${b?`<i class="gdot">${b}</i>`:""}</button>`).join("")}</div>`}
function gSegWire(v){v.querySelectorAll("[data-pv]").forEach(b=>b.onclick=()=>{S.pv=b.dataset.pv;save();render()})}
function vPathOrGram(v){(S.pv==="gram"?vGram:S.pv==="conj"&&typeof vConj=="function"?vConj:S.pv==="lect"&&typeof vLect=="function"?vLect:S.pv==="conv"&&typeof vConv=="function"?vConv:vPath)(v);v.insertAdjacentHTML("afterbegin",gSeg());gSegWire(v);const o=v.querySelector(".gseg .on");if(o&&o.scrollIntoView)try{o.parentNode.scrollLeft=o.offsetLeft-o.parentNode.clientWidth/2+o.clientWidth/2}catch(e){}}
const gB=()=>(GRAMMAIRE.livres||[]);
const gOf=id=>gL().filter(l=>l.livre===id);
const gRg=l=>l.regles||(l.r||[]).map(([ar,fr])=>({ar,fr}));
/* mise en forme d’une phrase d’exercice : [[mot]] = mot en couleur, ___ = blanc */
const gFmt=(s,fill)=>esc(s).replace(/\[\[(.+?)\]\]/g,'<span class="gw hl">$1</span>').replace("___",fill!==undefined?`<span class="gblank f">${esc(fill)}</span>`:'<span class="gblank">…</span>');
const gPlain=s=>s.replace(/\[\[|\]\]/g,"").replace("___","…");
const isAr=s=>/[؀-ۿ]/.test(s);
function vGram(v){
 const BK=gB();let cur=BK.find(b=>b.id===S.gb)||BK[0];
 const lv=[...new Set(BK.map(b=>b.niveau))];
 const due=gL().filter(l=>gDue(l.id));
 let h=`<div class="gram"><div class="card gbook"><div class="sub">سِلْسِلَةُ تَعْلِيمِ اللُّغَةِ الْعَرَبِيَّةِ</div>
 <div class="glv" role="tablist" aria-label="Niveau"><span class="glvl">Niveau</span>${lv.map(n=>`<button role="tab" data-lv="${n}" class="${cur.niveau===n?"on":""}" aria-selected="${cur.niveau===n}" aria-label="Niveau ${n}">${n}</button>`).join("")}</div>
 <div class="gseg gbk" role="tablist" style="grid-template-columns:repeat(${BK.filter(b=>b.niveau===cur.niveau).length},1fr)">${BK.filter(b=>b.niveau===cur.niveau).map(b=>{const L=gOf(b.id),d=L.filter(l=>gS(l.id)).length;return`<button role="tab" data-bk="${b.id}" class="${b.id===cur.id?"on":""}" aria-selected="${b.id===cur.id}"><span class="ar">${esc(b.ar)}</span><small>${esc(b.fr)} · ${d}/${L.length}</small></button>`}).join("")}</div></div>`;
 if(due.length)h+=`<div class="card glc du gdue"><b>📏 ${due.length} règle${due.length>1?"s":""} à revoir aujourd’hui</b><div class="gdl">${due.slice(0,4).map(l=>`<button class="chip" data-gd="${l.id}"><span class="ar">${esc(l.ar)}</span></button>`).join("")}${due.length>4?`<small class="sub">+${due.length-4}</small>`:""}</div><button class="btn" data-gd="${due[0].id}" style="width:100%;margin-top:8px">Réviser « ${esc(due[0].fr)} »</button></div>`;
 const L=gOf(cur.id),nx=L.find(l=>!gS(l.id));const dn=L.filter(l=>gS(l.id)).length;
 h+=`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b>${esc(cur.fr)} · Niveau ${cur.niveau}</b><small class="sub">${dn} / ${L.length} leçons</small></div><div class="gpb"><i style="width:${L.length?dn/L.length*100:0}%"></i></div><p class="sub" style="margin:8px 0 0">${cur.struct?"Le niveau 1 n’a pas de livre de grammaire : ces leçons reprennent, dans l’ordre, les structures présentées au début de chaque leçon du livre d’expression (التعبير). Elles préparent le naḥw et le ṣarf du niveau 2.":(cur.id[0]=="c"?"Ces leçons ne viennent pas du livre : elles ont été rédigées pour Nakhla afin de compléter le naḥw et le ṣarf de ce niveau (écriture, temps composés, pluriels, nombres, condition…). Même déroulement : la règle (arabe, puis traduction), des exemples, puis des exercices, avec révision espacée.":"Les leçons suivent l’ordre de votre livre : la règle du livre (arabe, puis traduction), des exemples, puis des exercices. Chaque règle revient ensuite en révision espacée.")}</p></div><div class="glist">`;
 let u=null;L.forEach(l=>{const g=gS(l.id),du=gDue(l.id),st=g?(du?"du":"ok"):(l===nx?"nx":"");
  if(l.unite!==undefined&&l.unite!==u){u=l.unite;h+=`<div class="gun">Unité ${u}</div>`}
  h+=`<button class="glr ${st}" data-gid="${l.id}"><span class="gn">${g?(du?"!":"✓"):l.num}</span><span class="glt"><span class="ar">${esc(l.ar)}</span><b>${esc(l.fr)}</b>${g?`<span class="gdots">${GIV.map((_,k)=>`<i class="${k<g.lv?"on":""}"></i>`).join("")}</span>`:l===nx?`<small class="gnx">À suivre</small>`:""}</span></button>`});
 v.innerHTML=h+`</div></div>`;
 v.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{const n=+b.dataset.lv,f=BK.find(x=>x.niveau===n&&x.id[0]===cur.id[0])||BK.find(x=>x.niveau===n);S.gb=f.id;save();render()});
 v.querySelectorAll("[data-bk]").forEach(b=>b.onclick=()=>{S.gb=b.dataset.bk;save();render()});
 v.querySelectorAll("[data-gd]").forEach(b=>b.onclick=()=>gRun(gL().find(l=>l.id===b.dataset.gd),true));
 v.querySelectorAll("[data-gid]").forEach(b=>b.onclick=()=>gLesson(gL().find(l=>l.id===b.dataset.gid)));
}
function gCell(c){c=String(c);return isAr(c)?`<td class="ar">${gFmt(c)}</td>`:`<td>${esc(c)}</td>`}
function gCp(cp){if(!cp||!cp.length)return"";return`<section class="card gcp"><h3>🧭 Comprendre</h3>${cp.map(it=>{if(typeof it=="string")return`<p class="gcpp">${esc(it)}</p>`;if(Array.isArray(it))return`<div class="gex"><p class="ar gblk"><button class="sp sm" data-say="${esc(gPlain(it[0]))}" aria-label="Écouter">${SPK}</button>${gFmt(it[0])}</p><p class="gfr">${esc(it[1])}</p></div>`;return`<div class="gtb">${it.t?`<h4>${esc(it.t)}</h4>`:""}<div class="gtbw"><table>${it.h?`<thead><tr>${it.h.map(h=>`<th${isAr(h)?' class="ar"':""}>${isAr(h)?gFmt(h):esc(h)}</th>`).join("")}</tr></thead>`:""}<tbody>${it.r.map(r=>`<tr>${r.map(gCell).join("")}</tr>`).join("")}</tbody></table></div>${it.n?`<p class="gtbn">${esc(it.n)}</p>`:""}</div>`}).join("")}</section>`}
function gLesson(l){
 scrollTo(0,0);app.className="gv";
 const T=l.texte,R=gRg(l),g=gS(l.id),B=gB().find(b=>b.id===l.livre)||{};
 app.innerHTML=`<div class="gtop"><button class="x" id="x" aria-label="Fermer">${IC(I.x)}</button><b>${esc(B.fr||"")} ${B.niveau||""} · Leçon ${l.num}</b></div><div class="glesson">
 <h2 class="ar gh">${esc(l.ar)}</h2><p class="gfr" style="text-align:center;margin-top:-6px"><b>${esc(l.fr)}</b></p>
 ${cuHist(l.id)?`<section class="card cuh">${cuCard(cuHist(l.id))}</section>`:""}
 ${T?`<section class="card"><h3>📖 Le texte <button class="sp" id="gsp" aria-label="Écouter le texte">${SPK}</button></h3><div class="ar gblk">${esc(T.titre)}</div><p class="ar gblk gtx">${esc(T.ar)}</p><p class="gfr">${esc(T.fr)}</p>${T.note?`<small class="sub">${esc(T.note)}</small>`:""}</section>`:""}
 ${l.analyse?`<section class="card"><h3>🔍 Analyse</h3>${l.analyse.map(a=>`<div class="gan"><div class="gan1"><span class="ar gw t-${a.t}">${esc(a.mot)}</span>${gBadge(a.t)}</div><p class="ar gblk">${esc(a.ar)}</p><p class="gfr">${esc(a.fr)}</p></div>`).join("")}</section>`:""}
 <section class="card"><h3>📏 ${B.struct?"La structure":B.id&&B.id[0]=="c"?"La règle":"La règle du livre"}</h3>${R.map((r,i)=>`<div class="grl"><span class="gn">${i+1}</span><div><p class="ar gblk">${esc(r.ar)}</p><p class="gfr">${esc(r.fr)}</p></div></div>`).join("")}${B.struct?`<small class="sub">Structures et exemples tirés du livre d’expression ; explication rédigée par Nakhla.</small>`:B.id&&B.id[0]=="c"?`<small class="sub">Leçon rédigée pour Nakhla (règle, exemples et exercices).</small>`:""}${l.analyse?`<div class="gkey">${["i","f","h"].map(gBadge).join("")}</div><small class="sub">Ces trois couleurs reviennent dans tous les exercices.</small>`:""}</section>
 ${gCp(l.cp)}
${l.x&&l.x.length?`<section class="card"><h3>💬 Exemples</h3>${l.x.map(([ar,fr])=>`<div class="gex"><p class="ar gblk"><button class="sp sm" data-say="${esc(gPlain(ar))}" aria-label="Écouter">${SPK}</button>${gFmt(ar)}</p><p class="gfr">${esc(fr)}</p></div>`).join("")}</section>`:""}
 ${(l.pieges||l.p)&&(l.pieges||l.p).length?`<section class="card gpg"><h3>⚠️ Pour les francophones</h3>${(l.pieges||l.p).map(p=>typeof p=="string"?`<p>${esc(p)}</p>`:`<div class="gpi"><p>${esc(p.t)}</p>${(p.x||[]).map(([ar,fr])=>`<div class="gex"><p class="ar gblk"><button class="sp sm" data-say="${esc(gPlain(ar))}" aria-label="Écouter">${SPK}</button>${gFmt(ar)}</p><p class="gfr">${esc(fr)}</p></div>`).join("")}</div>`).join("")}<small class="sub">Remarques ajoutées par Nakhla, en plus du livre.</small></section>`:""}
 </div><div class="fbar"><button class="btn" id="ggo" style="width:100%">${g?"S’exercer encore":"Commencer les exercices"}</button></div>`;
 {const h=cuHist(l.id);if(h){if(cuUnlock(h))save();cuWire(app)}}$("#x").onclick=()=>{FC=1;render()};if(T)$("#gsp").onclick=()=>speak(T.ar);$("#ggo").onclick=()=>gRun(l,false);
 app.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
 app.querySelectorAll(".gan1 .gw").forEach(x=>{x.style.cursor="pointer";x.onclick=()=>speak(x.textContent)});
}
function gItems(l,rev){
 if(l.ex){const e=shuffle([...l.ex]);return rev?e.slice(0,6):e.slice(0,10)}
 const sh=a=>shuffle([...a]),N=rev?{c:4,t:1,f:3,d:1}:{c:5,t:2,f:6,d:2};
 const it=[...sh(l.classer).slice(0,N.c).map(x=>({...x,idx:x.k,k:"cls"})),...sh(l.toucher).slice(0,N.t).map(x=>({k:"tap",...x,want:["f","h","i"][Math.random()*3|0]})),
  ...(()=>{const f=sh(l.completer);const o=[];["f","i","h"].forEach(t=>{const a=f.filter(x=>x.t==t);o.push(...a.slice(0,Math.ceil(N.f/3)))});return o.slice(0,N.f)})().map(x=>({k:"fill",...x})),...sh(l.definir).slice(0,N.d).map(x=>({k:"def",...x}))];
 const out=sh(it);const d=out.findIndex(x=>x.k=="def");if(d>0&&!rev){out.unshift(out.splice(d,1)[0])}return out}
function gRun(l,rev){
 const q=l.mini?[...l.ex]:gItems(l,rev),n0=q.length;let done=0,ok=0,tot=0,miss=0,xp=0,combo=0;
 const top=()=>`<div class="top"><button class="x" id="x" aria-label="Quitter">${IC(I.x)}</button><div class="bar"><i style="width:${done/n0*100}%"></i></div><b>${combo>=3?"🔥 "+combo:""}</b><span class="tm">${nk("happy",52)}</span></div>`;
 const quit=()=>{S.ps=null;if(xp>0){const m=[];bumpStreak(m);addXP(xp,m)}save();FC=1;render()};
 const step=()=>{if(!q.length)return fin();const e=q.shift();window.gCur=e;scrollTo(0,0);app.className="exv";let body="",ans=null;
  const opts3=()=>`<div class="opts">${["i","f","h"].map(t=>`<button class="opt gopt" data-t="${t}"><span class="ar">${GTY[t][0]}</span><small>${GTY[t][1]}</small></button>`).join("")}</div>`;
  if(e.k=="cls")body=`<div class="h">Quelle est la nature du mot en couleur ?</div><div class="q gq"><button class="sp" id="sp" aria-label="Écouter">${SPK}</button><div class="ar gsent">${gJoin(gTok(e.p),e.idx)}</div></div>`+opts3();
  if(e.k=="def")body=`<div class="h">Quel type de mot cette définition décrit-elle ?</div><div class="q gq"><div class="ar gdef">${esc(e.q)}</div><div class="gfr">${esc(e.fr)}</div></div>`+opts3();
  if(e.k=="fill")body=`<div class="h">Choisissez le mot qui complète la phrase</div><div class="q gq"><div class="ar gsent">${esc(e.q).replace("___",'<span class="gblank">…</span>')}</div></div><div class="opts">${e.o.map((o,i)=>`<button class="opt ar" data-i="${i}">${esc(o)}</button>`).join("")}</div>`;
  if(e.k=="tap")body=`<div class="h">Touchez ${GPL[e.want][1]} (<span class="ar">${GPL[e.want][0]}</span>)</div><div class="q gq"><button class="sp" id="sp" aria-label="Écouter">${SPK}</button><div class="ar gsent gtap">${e.p.map((w,i)=>`<button class="gtk" data-i="${i}" aria-pressed="false">${esc(w)}</button>`).join("")}</div></div>`;
  let oo=null;if(e.k=="q"){oo=shuffle(e.o.map((o,i)=>({o,ok:i===0})));body=`<div class="h">${esc(e.h)}</div>${e.q?`<div class="q gq"><button class="sp" id="sp" aria-label="Écouter">${SPK}</button><div class="${isAr(e.q)?"ar gsent":"gfrq"}">${gFmt(e.q)}</div></div>`:""}<div class="opts${oo.length>3||oo.some(x=>x.o.length>18)?" col":""}">${oo.map((x,i)=>`<button class="opt${isAr(x.o)?" ar":""}" data-i="${i}">${esc(x.o)}</button>`).join("")}</div>`}
  if(e.k=="t")body=`<div class="h">${esc(e.h)}</div><div class="q gq"><button class="sp" id="sp" aria-label="Écouter">${SPK}</button><div class="ar gsent gtap">${gTok(e.p).map((w,i)=>`<button class="gtk" data-i="${i}" aria-pressed="false">${esc(w)}</button>`).join("")}</div></div>`;
  app.innerHTML=top()+`<div class="ex">${body}</div><div class="fbar" id="fb">${e.k=="tap"||e.k=="t"?'<button class="btn" id="vf" style="width:100%">Vérifier</button>':""}</div>`;if(window.papierQuiz)papierQuiz();
  $("#x").onclick=quit;const sp=$("#sp");if(sp)sp.onclick=()=>speak(e.k=="tap"?e.p.join(" "):e.k=="q"?gPlain(e.q):e.p);
  const grade=(c,extra)=>{tot++;if(window.fxAnswer)fxAnswer(c);const mo=c?(combo+1>=5?"cool":combo+1>=3?"wink":"cheer"):"sad",tm=$(".tm");if(tm){tm.innerHTML=nk(mo,52);const sv=tm.firstChild;if(sv)sv.classList.add(c?"hop":"shk")}
   if(c){ok++;combo++;xp+=e.retry?5:10;sGood(combo);if(combo==3||combo==5)comboPop(combo)}else{combo=0;miss++;sBad()}
   S.ps={xp,d:today()};save();const fb=$("#fb");fb.className="fbar "+(c?"ok":"ko");
   fb.innerHTML=`<div class="fm gfx"><span class="fi">${IC(c?I.check:I.x)}</span><b>${c?PR[Math.random()*4|0]+(combo>=3?" 🔥×"+combo:""):"Pas tout à fait…"}</b>${extra||""}</div><button class="btn ${c?"":"red"}" id="nx">Continuer</button>`;
   $("#nx").onclick=()=>{if(c)done++;else q.splice(Math.min(2,q.length),0,{...e,retry:(e.retry||0)+1});step()}};
  const why=t=>`<div class="gwhy">${gBadge(t)} <span>${esc(t=="i"?"Il nomme une personne ou une chose.":t=="f"?"Il indique une action (passée, présente ou future).":"Son sens n’apparaît qu’avec d’autres mots.")}</span></div>`;
  if(e.k=="cls"||e.k=="def"){const bs=[...app.querySelectorAll(".gopt")];bs.forEach(b=>b.onclick=()=>{const c=b.dataset.t===e.t;bs.forEach(x=>{x.disabled=true;if(x.dataset.t===e.t)x.classList.add("ok")});if(!c)b.classList.add("ko");
   grade(c,e.k=="cls"?`<div class="ar gsent sm">${gJoin(gTok(e.p),gTok(e.p).map((_,i)=>i===e.idx?e.t:false))}</div><div>${esc(e.fr)}</div>${why(e.t)}${e.why?`<div class="gnote">${esc(e.why)}</div>`:""}`:why(e.t))})}
  if(e.k=="fill"){const bs=[...app.querySelectorAll(".opt")];bs.forEach(b=>b.onclick=()=>{const c=+b.dataset.i===e.c;bs.forEach(x=>{x.disabled=true;if(+x.dataset.i===e.c)x.classList.add("ok")});if(!c)b.classList.add("ko");
   const full=e.q.replace("___",e.o[e.c].replace(/ـ$/,""));grade(c,`<div class="ar gsent sm">${esc(full)}</div><div>${esc(e.fr)}</div><div class="gwhy">${gBadge(e.t)} <span>Le mot manquant est ${e.t=="i"?"un nom":e.t=="f"?"un verbe":"une particule"}.</span></div>${e.why?`<div class="gnote">${esc(e.why)}</div>`:""}`);
   const ss=app.querySelector(".gsent");if(ss)ss.innerHTML=esc(e.q).replace("___",`<span class="gblank f">${esc(e.o[e.c])}</span>`)})}
  if(e.k=="q"){const bs=[...app.querySelectorAll(".opt")];bs.forEach(b=>b.onclick=()=>{const x=oo[+b.dataset.i],c=x.ok;bs.forEach(y=>{y.disabled=true;if(oo[+y.dataset.i].ok)y.classList.add("ok")});if(!c)b.classList.add("ko");
   const hasB=e.q.includes("___"),ss=app.querySelector(".gq .gsent,.gq .gfrq");if(hasB&&ss)ss.innerHTML=gFmt(e.q,e.o[0]);
   grade(c,`${c?"":`<div class="gans"><small>La bonne réponse :</small><div class="${isAr(e.o[0])?"ar":"gansf"}">${esc(e.o[0])}</div></div>`}${hasB&&isAr(e.q)?`<div class="ar gsent sm">${gFmt(e.q,e.o[0])}</div>`:""}${e.fr?`<div>${!hasB&&e.q.trim()&&!/\s/.test(e.q.replace(/\[\[|\]\]/g,"").trim())?"<small class=\"sub\">Sens du mot : </small>":""}${esc(e.fr)}</div>`:""}${gW(e.w)}`)})}
  if(e.k=="t"){const bs=[...app.querySelectorAll(".gtk")];bs.forEach(b=>b.onclick=()=>{if(b.disabled)return;const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);b.classList.toggle("on",on)});
   $("#vf").onclick=()=>{const sel=bs.map(b=>b.getAttribute("aria-pressed")==="true"),want=bs.map((_,i)=>e.a.includes(i));if(!sel.some(Boolean))return toast("Touchez au moins un mot");const c=sel.every((s,i)=>s===want[i]);
    bs.forEach((b,i)=>{b.disabled=true;b.classList.remove("on");if(want[i])b.classList.add("good");if(sel[i]&&!want[i])b.classList.add("bad");if(!sel[i]&&want[i])b.classList.add("miss")});
    grade(c,`${c?"":`<div class="gleg">Entouré de jaune : mot oublié ; barré : mot en trop.</div>`}${e.fr?`<div>${esc(e.fr)}</div>`:""}${gW(e.w)}`)}}
  if(e.k=="tap"){const bs=[...app.querySelectorAll(".gtk")];bs.forEach(b=>b.onclick=()=>{if(b.disabled)return;const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",on);b.classList.toggle("on",on)});
   $("#vf").onclick=()=>{const sel=bs.map(b=>b.getAttribute("aria-pressed")==="true"),want=e.t.map(t=>t===e.want);if(!sel.some(Boolean))return toast("Touchez au moins un mot");const c=sel.every((s,i)=>s===want[i]);
    bs.forEach((b,i)=>{b.disabled=true;b.classList.remove("on");b.classList.add("t-"+e.t[i]);if(want[i])b.classList.add("want");if(sel[i]&&!want[i])b.classList.add("bad");if(!sel[i]&&want[i])b.classList.add("miss")});
    grade(c,`${c?"":`<div class="gleg">Entouré de jaune : mot oublié ; barré : mot en trop.</div>`}<div>${esc(e.fr)}</div><div class="gkey">${[...new Set(e.t)].map(gBadge).join("")}</div>`)}}
 };
 const fin=()=>{const t=today(),msgs=[];if(!miss)xp+=10;const acc=Math.round(ok/tot*100)||0;
  const g=l.mini?{n:1,lv:0,best:acc,due:Date.now()}:(S.gr[l.id]||{n:0,lv:0,best:0,due:0});if(!l.mini){g.n++;g.best=Math.max(g.best||0,acc);
  /* règle : monte d’un cran si ≥ 80 % de bonnes réponses du premier coup, sinon redescend */
  g.lv=acc>=80?Math.min(GIV.length,(g.lv||0)+(rev||g.n==1?1:0)||1):Math.max(0,(g.lv||0)-1);g.due=Date.now()+GIV[Math.max(0,g.lv-1)]*864e5*(.9+Math.random()*.2);S.gr[l.id]=g;}
  const s0=S.last===t?-1:curStreak();bumpStreak(msgs);const sUp=s0>=0&&S.last===t;const gg=addXP(xp,msgs);S.ses++;const qq=dq();qq.ses++;if(!miss)qq.perf++;
  let gm=5+(!miss?10:0);QS.forEach(([n,f,gl,r],i)=>{if(f(qq)>=gl&&!qq.cl.includes(i)){qq.cl.push(i);gm+=r;msgs.push(`🎯 Quête : ${n} (+💎${r})`)}});S.gem+=gm;gm+=gg;S.ps=null;save();
  document.querySelectorAll(".cpop").forEach(x=>x.remove());scrollTo(0,0);app.className="endv";
  const nx=Math.round((g.due-Date.now())/864e5);
  app.innerHTML=`<div class="end"><div class="enk">${nk(acc>=80?"wow":"cheer",170)}</div><h2 class="eh">${!miss?"Sans faute !":acc>=80?(l.mini?"Bien révisé !":"Règle acquise !"):"Bien joué, continue !"}</h2><div class="sub" style="margin-top:-6px">${l.mini?esc(l.fr):"Grammaire · "+esc(l.fr)}</div><div class="est"><div class="es y"><small>Total XP</small><div>${IC(I.star)}<b data-cu="${xp}" data-pre="+">+${xp}</b></div></div><div class="es g"><small>Précision</small><div>${IC(I.check)}<b data-cu="${acc}" data-suf="%">${acc}%</b></div></div><div class="es b"><small>Gemmes</small><div>${IC(I.gem)}<b data-cu="${gm}" data-pre="+">+${gm}</b></div></div></div>${l.mini?"":`<div class="card"><b>📏 Révision de la règle</b><div class="sub" style="margin-top:4px">${acc>=80?`La règle reviendra ${nx<=1?"demain":"dans "+nx+" jours"}, pour l’ancrer dans la mémoire.`:"Moins de 80 % : la règle reviendra demain. Relisez la leçon si besoin."}</div></div>`}${msgs.map(m=>`<p>${m}</p>`).join("")}</div><div class="fbar"><div class="row" style="gap:10px"><button class="btn sec" id="c" style="flex:1">${l.mini?"Retour":acc>=80?"Retour":"Relire la leçon"}</button><button class="btn" id="cn" style="flex:2">${l.mini?"Séance suivante":"Continuer"}</button></div></div>`;
  const go=()=>{countUp(app);confetti();fan()};
  if(sUp){const cs=curStreak(),d=document.createElement("div");d.className="ov stov";d.innerHTML=`<div class="stbox" role="dialog" aria-label="Série"><div class="bflame">${FLAME}<b data-cu="${cs}">${cs}</b></div><h2>${cs>1?"jours de série !":"jour de série !"}</h2><p class="sub">Reviens demain pour continuer !</p>${weekHtml()}<button class="btn" id="skx" style="width:100%;margin-top:18px">Continuer</button></div>`;document.body.appendChild(d);countUp(d);fan();d.querySelector("#skx").onclick=()=>{d.remove();go()}}else go();
  const cf=()=>document.querySelectorAll(".cf,.stov").forEach(x=>x.remove());
  if(l.mini){$("#c").onclick=()=>{cf();S.pv="voc";tab="path";FC=1;render()};$("#cn").onclick=()=>{cf();autoGo()};return}
  $("#c").onclick=()=>{cf();if(acc>=80){S.pv="gram";tab="path";FC=1;render()}else gLesson(l)};$("#cn").onclick=()=>{cf();S.pv="gram";tab="path";FC=1;render()}};
 step();
}
