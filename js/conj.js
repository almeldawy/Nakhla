/* ==========================================================================
   Conjugaison : formes (awzân) I à X et quadrilitère, verbes modèles,
   tableaux complets (accompli, inaccompli et ses trois modes, impératif,
   passif) et entraînement.
   ========================================================================== */
const CJ_FORMS=[
 {id:"I",ar:"فَعَلَ",inc:"يَفْعُلُ / يَفْعِلُ / يَفْعَلُ",fr:"Forme I (verbe nu)",sens:"Le sens de base de la racine. La voyelle de l’inaccompli change selon le verbe : c’est la « porte » (bâb), à apprendre avec chaque verbe."},
 {id:"II",ar:"فَعَّلَ",inc:"يُفَعِّلُ",fr:"Forme II",sens:"Faire faire, rendre, ou intensité : la 2e radicale est doublée. Préfixe de l’inaccompli en u."},
 {id:"III",ar:"فَاعَلَ",inc:"يُفَاعِلُ",fr:"Forme III",sens:"Faire l’action avec quelqu’un ou envers lui : un alif long après la 1re radicale. Préfixe en u."},
 {id:"IV",ar:"أَفْعَلَ",inc:"يُفْعِلُ",fr:"Forme IV",sens:"Faire faire : une hamza au début, qui disparaît à l’inaccompli. L’impératif commence toujours par a- avec hamza."},
 {id:"V",ar:"تَفَعَّلَ",inc:"يَتَفَعَّلُ",fr:"Forme V",sens:"Le réfléchi de la forme II (s’instruire, apprendre). Toutes les voyelles restent a à l’inaccompli."},
 {id:"VI",ar:"تَفَاعَلَ",inc:"يَتَفَاعَلُ",fr:"Forme VI",sens:"La réciprocité (s’entraider, échanger). Les voyelles restent a à l’inaccompli."},
 {id:"VII",ar:"اِنْفَعَلَ",inc:"يَنْفَعِلُ",fr:"Forme VII",sens:"Subir l’action (se briser). Verbes intransitifs : pas de passif."},
 {id:"VIII",ar:"اِفْتَعَلَ",inc:"يَفْتَعِلُ",fr:"Forme VIII",sens:"Réfléchi ou effort pour soi (se réunir, écouter). Un tâʾ s’insère après la 1re radicale."},
 {id:"X",ar:"اِسْتَفْعَلَ",inc:"يَسْتَفْعِلُ",fr:"Forme X",sens:"Demander, chercher à obtenir, ou considérer comme (demander pardon, extraire)."},
 {id:"Q",ar:"فَعْلَلَ",inc:"يُفَعْلِلُ",fr:"Quadrilitère",sens:"Verbe à quatre radicales. Il se conjugue comme la forme II : préfixe en u, kasra avant la dernière lettre."}];
const CJ_T=[["acc","Accompli","Action terminée (passé)."],["ind","Inaccompli","Action en cours ou habituelle (indicatif)."],["sub","Subjonctif","Après an, lan, kay, li-, ḥattâ."],["jus","Apocopé","Après lam, lâ de l’interdiction, li- de l’ordre, et dans la condition."],["imp","Impératif","L’ordre, à la 2e personne seulement."],["pas","Passif","L’action subie : accompli puis inaccompli."]];
const CJ_PFR=["je","nous","tu (m.)","tu (f.)","vous deux","vous (m.)","vous (f.)","il","elle","eux deux (m.)","elles deux","ils","elles"];
const CJ_PAR=["أَنَا","نَحْنُ","أَنْتَ","أَنْتِ","أَنْتُمَا","أَنْتُمْ","أَنْتُنَّ","هُوَ","هِيَ","هُمَا","هُمَا","هُمْ","هُنَّ"];
const CJ_IMP=[2,3,4,5,6];
const cjSay=w=>`<button class="sp sm" data-say="${esc(w)}" aria-label="Écouter">${SPK}</button>`;
const cjW=(w,say)=>`<td class="ar cjw" data-say="${esc(say||w)}" role="button" tabindex="0">${esc(w)}</td>`;
function cjRows(arr,idx){return(idx||arr.map((_,i)=>i)).map((p,k)=>{const w=idx?arr[k]:arr[p];return`<tr><td>${CJ_PFR[p]}</td><td class="ar">${CJ_PAR[p]}</td>${cjW(w)}</tr>`}).join("")}
function cjTable(v,t){const T=v.t;
 if(t==="imp")return`<div class="gtbw"><table><thead><tr><th>Personne</th><th>Pronom</th><th>Impératif</th></tr></thead><tbody>${cjRows(T.imp,CJ_IMP)}</tbody></table></div>`;
 if(t==="pas"){if(!T.pacc)return`<p class="sub">Ce verbe est intransitif : il n’a pas de passif personnel.</p>`;
  return`<div class="gtbw"><table><thead><tr><th>Personne</th><th>Pronom</th><th>Accompli passif</th><th>Inaccompli passif</th></tr></thead><tbody>${T.pacc.map((w,p)=>`<tr><td>${CJ_PFR[p]}</td><td class="ar">${CJ_PAR[p]}</td>${cjW(w)}${cjW(T.pind[p])}</tr>`).join("")}</tbody></table></div>`}
 const pre={sub:"لَنْ ",jus:"لَمْ "}[t]||"";
 return`<div class="gtbw"><table><thead><tr><th>Personne</th><th>Pronom</th><th>${CJ_T.find(x=>x[0]===t)[1]}</th></tr></thead><tbody>${T[t].map((w,p)=>`<tr><td>${CJ_PFR[p]}</td><td class="ar">${CJ_PAR[p]}</td><td class="ar cjw" data-say="${esc(pre+w)}" role="button" tabindex="0">${pre?`<small class="cjp">${pre}</small>`:""}${esc(w)}</td></tr>`).join("")}</tbody></table></div>`}
const cjOf=f=>CONJ.map((v,i)=>[v,i]).filter(([v])=>v.form===f);
function vConj(v){
 const f=CJ_FORMS.find(x=>x.id===S.cjf)||CJ_FORMS[0];
 let h=`<div class="conj"><div class="card"><b>Conjugaison</b><p class="sub">Choisissez une forme (wazn), puis un verbe modèle : tous ses temps sont conjugués à toutes les personnes.</p>
 <div class="cjfs" role="tablist" aria-label="Forme">${CJ_FORMS.map(x=>`<button role="tab" class="cjf${x.id===f.id?" on":""}" aria-selected="${x.id===f.id}" data-cf="${x.id}"><b>${x.id==="Q"?"Quadri.":x.id}</b><span class="ar">${x.ar}</span></button>`).join("")}</div></div>
 <div class="card cjfi"><div class="cjsch"><span class="ar">${f.ar}</span><span class="ar">${f.inc}</span></div><b>${esc(f.fr)}</b><p>${esc(f.sens)}</p></div>
 <div class="card"><b>Conjuguer un verbe du vocabulaire</b><p class="sub">Tapez un verbe en français ou en arabe.</p><input id="cjs" class="in" placeholder="Ex. : écrire, se souvenir, ذَكَرَ…" autocomplete="off"><div id="cjsr" class="cjvl"></div></div>
 <div class="card"><b>Verbes modèles</b><div class="cjvl">`;
 let ty=null;cjOf(f.id).forEach(([x,i])=>{if(f.id==="I"&&x.typ!==ty){ty=x.typ;h+=`<div class="gun">${esc(x.typ==="sain"?"Verbes sains":"Verbe "+x.typ)}</div>`}
  h+=`<button class="glr cjv" data-cv="${i}"><span class="glt"><span class="ar">${esc(x.t.acc[7])} – ${esc(x.t.ind[7])}</span><b>${esc(x.fr)}</b>${f.id!=="I"&&x.typ!=="sain"?`<small class="sub">verbe ${esc(x.typ)}</small>`:x.porte?`<small class="sub ar">${esc(x.porte)}</small>`:""}</span></button>`});
 h+=`</div></div><button class="btn" id="cjq" style="width:100%">S’entraîner sur cette forme</button></div>`;
 v.innerHTML=h;
 v.querySelectorAll("[data-cf]").forEach(b=>b.onclick=()=>{S.cjf=b.dataset.cf;save();render()});
 v.querySelectorAll("[data-cv]").forEach(b=>b.onclick=()=>cjVerb(+b.dataset.cv));
 $("#cjq").onclick=()=>cjQuiz(cjOf(f.id).map(([,i])=>i),f.fr);
 const sr=$("#cjs"),out=$("#cjsr");sr.oninput=()=>{const q=sr.value.trim();if(q.length<2){out.innerHTML="";return}
  const nq=norm(q),aq=arN(q);const hits=cjVocabVerbs().filter(w=>(nq&&norm(w.f).includes(nq))||(/[\u0600-\u06FF]/.test(aq)&&arN(w.a).includes(aq))).slice(0,12);
  out.innerHTML=hits.length?hits.map((w,k)=>{const x=cjWordObj(w);return`<button class="glr cjv" data-k="${k}"><span class="glt"><span class="ar">${esc(x.t.acc[7])} – ${esc(x.t.ind[7])}</span><b>${esc(w.f)}</b><small class="sub">${x.form==="Q"?"quadrilitère":x.form==="Q2"?"quadrilitère augmenté":"forme "+x.form} · verbe ${esc(x.typ)}</small></span></button>`}).join(""):`<p class="sub">Aucun verbe trouvé. Seuls les verbes dont la conjugaison a pu être vérifiée apparaissent.</p>`;
  out.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>cjOpenWord(hits[+b.dataset.k]))};
}
function cjVerb(i,t){cjVerbObj(CONJ[i],t)}
function cjVerbObj(v,t){t=t||S.cjt||"acc";if(t==="pas"&&!v.t.pacc)t="acc";S.cjt=t;
 const d=document.createElement("div");d.className="ov";const T=v.t;
 d.innerHTML=`<div class="sh cjsh" role="dialog" aria-label="Conjugaison">
 <div class="cjhd"><div class="ar cjbig">${esc(T.acc[7])} – ${esc(T.ind[7])}</div>${cjSay(T.acc[7]+"، "+T.ind[7])}</div>
 <p class="cjfr"><b>${esc(v.fr)}</b> · ${v.form==="Q"?"quadrilitère":v.form==="Q2"?"quadrilitère augmenté":"forme "+v.form} · verbe ${esc(v.typ)}</p>
 <div class="gtbw"><table><tbody>${v.ms?`<tr><td>Maṣdar</td><td class="ar">${esc(v.ms)}</td></tr>`:""}${v.pa?`<tr><td>Participe actif</td><td class="ar">${esc(v.pa)}</td></tr>`:""}${v.pp?`<tr><td>Participe passif</td><td class="ar">${esc(v.pp)}</td></tr>`:""}<tr><td>Impératif</td><td class="ar">${esc(T.imp[0])}</td></tr></tbody></table></div>
 ${v.note?`<p class="gtbn">${esc(v.note)}</p>`:""}
 <div class="cjts" role="tablist">${CJ_T.map(x=>`<button role="tab" class="chip${x[0]===t?" on":""}" aria-selected="${x[0]===t}" data-ct="${x[0]}"${x[0]==="pas"&&!T.pacc?" disabled":""}>${x[1]}</button>`).join("")}</div>
 <p class="sub">${esc(CJ_T.find(x=>x[0]===t)[2])} Touchez une forme pour l’écouter.</p>${cjTable(v,t)}
 <button class="btn" id="cjvq" style="width:100%;margin-top:14px">S’entraîner sur ce verbe</button></div>`;
 closeOv();document.body.appendChild(d);
 d.onclick=e=>{if(e.target===d)d.remove()};
 d.querySelectorAll("[data-ct]").forEach(b=>b.onclick=()=>{save();cjVerbObj(v,b.dataset.ct)});
 d.querySelectorAll("[data-say]").forEach(b=>b.onclick=e=>{e.stopPropagation();speak(b.dataset.say)});
 d.querySelector("#cjvq").onclick=()=>{d.remove();cjQuiz([v],v.fr)};
}
/* entraînement : une personne et un temps au hasard, quatre propositions */
const CJ_TN={acc:"l’accompli",ind:"l’inaccompli",sub:"le subjonctif (après lan)",jus:"l’apocopé (après lam)",imp:"l’impératif",pacc:"l’accompli passif",pind:"l’inaccompli passif"};
function cjQ(ids){const x=ids[Math.floor(Math.random()*ids.length)],v=typeof x=="number"?CONJ[x]:x,T=v.t;
 const ks=Object.keys(CJ_TN).filter(k=>T[k]);const k=ks[Math.floor(Math.random()*ks.length)];
 const P=k==="imp"?CJ_IMP:T[k].map((_,i)=>i);const pi=Math.floor(Math.random()*P.length),p=P[pi],ans=T[k][pi];
 const pool=new Set();ks.forEach(kk=>T[kk].forEach(w=>{if(w!==ans)pool.add(w)}));
 const near=[...pool].sort(()=>Math.random()-.5);const same=T[k].filter(w=>w!==ans).sort(()=>Math.random()-.5);
 const o=[ans];[...same,...near].forEach(w=>{if(o.length<4&&!o.includes(w))o.push(w)});
 return{v,k,p,ans,o:o.sort(()=>Math.random()-.5)}}
function cjQuiz(ids,title){let n=0,ok=0;const N=10;
 const d=document.createElement("div");d.className="ov";closeOv();document.body.appendChild(d);
 const step=()=>{if(n>=N){d.innerHTML=`<div class="sh cjsh" role="dialog"><h3>Entraînement terminé</h3><p class="cjsc"><b>${ok} / ${N}</b> bonnes réponses</p><p class="sub">${ok>=8?"Excellent, cette conjugaison est bien acquise.":ok>=5?"C’est en bonne voie : revoyez les tableaux puis recommencez.":"Relisez les tableaux de ce verbe, puis réessayez."}</p><button class="btn" id="cjr" style="width:100%">Recommencer</button><button class="btn sec" id="cjf" style="width:100%;margin-top:10px">Fermer</button></div>`;
   d.querySelector("#cjr").onclick=()=>{d.remove();cjQuiz(ids,title)};d.querySelector("#cjf").onclick=()=>d.remove();return}
  const q=cjQ(ids);n++;
  d.innerHTML=`<div class="sh cjsh" role="dialog" aria-label="Entraînement de conjugaison"><small class="sub">${esc(title)} · question ${n} / ${N}</small>
  <p class="cjqq">Conjuguez « ${esc(q.v.fr)} » à ${CJ_TN[q.k]}, avec le pronom :</p><div class="ar cjbig">${CJ_PAR[q.p]}</div><p class="sub" style="text-align:center">${CJ_PFR[q.p]}</p>
  <div class="cjvb"><span class="sub">Verbe :</span> <span class="ar">${esc(q.v.t.acc[7])} – ${esc(q.v.t.ind[7])}</span></div>
  <div class="cjo">${q.o.map(w=>`<button class="opt ar" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div><div id="cjfb"></div></div>`;
  d.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(d.querySelector(".opt.ok"))return;const good=b.dataset.w===q.ans;if(good)ok++;
   d.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(x.dataset.w===q.ans)x.classList.add("ok");else if(x===b)x.classList.add("ko")});if(window.fxAnswer)fxAnswer(good,b);
   try{speak(q.ans)}catch(e){}
   d.querySelector("#cjfb").innerHTML=`<div class="gnote gpi"><p><b>${good?"Bonne réponse.":"La bonne réponse :"}</b></p><p class="ar gblk">${esc(q.ans)}</p><p>${esc(CJ_PFR[q.p])}, ${esc(CJ_TN[q.k])} du verbe « ${esc(q.v.fr)} ».</p></div><button class="btn" id="cjn" style="width:100%;margin-top:10px">${n>=N?"Voir le résultat":"Question suivante"}</button>`;
   d.querySelector("#cjn").onclick=step})};
 step()}

/* Verbes du vocabulaire : conjugaison produite par le moteur (js/conjauto.js) */
const CJ_SUFN={"هُ":"-hu (le, lui)","هَا":"-hâ (la)","نَا":"-nâ (nous)","كَ":"-ka (toi)"};
function cjWordObj(w){if(typeof CA=="undefined")return null;const r=CA.forWord(w);if(!r)return null;
 return{fr:w.f,form:r.form,typ:r.typ,t:r.T,note:"Tableaux produits par les règles de la forme du verbe ; ils redonnent exactement l’accompli et l’inaccompli du dictionnaire."+(r.suf?` Le verbe est conjugué sans le pronom complément ${CJ_SUFN[r.suf]||r.suf}.`:"")}}
const cjBtn=w=>{const v=cjWordObj(w);return v?`<button class="btn sec cjwb" id="cjw" style="width:100%;margin-top:10px">Voir la conjugaison · ${v.form==="Q"?"quadrilitère":v.form==="Q2"?"quadrilitère augmenté":"forme "+v.form}</button>`:""};
function cjOpenWord(w){const v=cjWordObj(w);if(v)cjVerbObj(v,"acc")}
let CJ_VW=null;const cjVocabVerbs=()=>CJ_VW||(CJ_VW=(typeof ALL!="undefined"?ALL:[]).filter(w=>w.t=="verb"&&cjWordObj(w)));

/* « Pour finir » : après une séance « Continuer », 3 questions rapides —
   grammaire (leçons déjà étudiées, en priorité celles à revoir) et conjugaison
   (verbes du vocabulaire déjà vus). */
function cjMiniQ(v){const T=v.t,ks=["acc","ind","imp"],k=ks[Math.floor(Math.random()*ks.length)];
 const P=k==="imp"?CJ_IMP:T[k].map((_,i)=>i),pi=Math.floor(Math.random()*P.length),p=P[pi],ans=T[k][pi];
 const o=[ans];[...T[k].filter(w=>w!==ans).sort(()=>Math.random()-.5),...T.acc,...T.ind].forEach(w=>{if(o.length<4&&!o.includes(w))o.push(w)});
 return{k:"q",h:`Conjuguez « ${v.fr} » à ${CJ_TN[k]}, avec « ${CJ_PFR[p]} »`,q:CJ_PAR[p]+" ___",o,fr:"",w:`C’est ${CJ_TN[k]} du verbe « ${v.fr} » (${v.form==="Q"||v.form==="Q2"?"quadrilitère":"forme "+v.form}), à la personne « ${CJ_PFR[p]} ».`}}
function gMiniItems(){try{
 const now=Date.now(),st=gL().filter(l=>l.ex&&l.ex.length&&gS(l.id));
 const due=shuffle(st.filter(l=>gDue(l.id))),rest=shuffle(st.filter(l=>!gDue(l.id)));
 const gram=[...due,...rest].slice(0,2).map(l=>{const ok=l.ex.filter(e=>e&&(e.k=="q"||e.k=="t"));const e=ok[Math.floor(Math.random()*ok.length)];return e?{...e,retry:0}:null}).filter(Boolean);
 const seen=ALL.filter(w=>w.t=="verb"&&S.due[w.id]!==undefined).map(cjWordObj).filter(Boolean);
 const nC=Math.max(1,3-gram.length);const conj=shuffle(seen).slice(0,nC).map(cjMiniQ);
 const it=shuffle([...gram,...conj]).slice(0,3);return it.length>=2?it:null}catch(e){return null}}
function gMini(items){gRun({mini:true,id:"mini",fr:"Grammaire et conjugaison",ex:items},true)}
