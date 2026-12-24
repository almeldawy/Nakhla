/* ==========================================================================
   Conjugaison automatique des verbes du vocabulaire.
   Le moteur reprend les règles des tableaux modèles (formes I à X,
   quadrilitère ; verbes sains, à hamza, redoublés, assimilés, creux,
   défectueux). Pour chaque verbe, on essaie les formes possibles et on ne
   garde que celle qui redonne EXACTEMENT l’accompli et l’inaccompli du
   dictionnaire : si rien ne correspond, aucun tableau n’est proposé.
   ========================================================================== */
const CA=(()=>{
 const F="\u064E",D="\u064F",K="\u0650",S="\u0652",SH="\u0651",HR=/[\u064B-\u0652]/;
 const PRE=["أ","ن","ت","ت","ت","ت","ت","ي","ت","ي","ت","ي","ي"];
 const IND=[D,D,D,K+"ينَ",F+"انِ",D+"ونَ",S+"نَ",D,D,F+"انِ",F+"انِ",D+"ونَ",S+"نَ"];
 const SUB=[F,F,F,K+"ي",F+"ا",D+"وا",S+"نَ",F,F,F+"ا",F+"ا",D+"وا",S+"نَ"];
 const JUS=[S,S,S,K+"ي",F+"ا",D+"وا",S+"نَ",S,S,F+"ا",F+"ا",D+"وا",S+"نَ"];
 const CEND={0:"تُ",1:"نَا",2:"تَ",3:"تِ",4:"تُمَا",5:"تُمْ",6:"تُنَّ",12:"نَ"},VI={7:0,8:1,9:2,10:3,11:4};
 const DEF={u:{ind:["ُو","ُو","ُو","ِينَ","ُوَانِ","ُونَ","ُونَ","ُو","ُو","ُوَانِ","ُوَانِ","ُونَ","ُونَ"],sub:["ُوَ","ُوَ","ُوَ","ِي","ُوَا","ُوا","ُونَ","ُوَ","ُوَ","ُوَا","ُوَا","ُوا","ُونَ"],jus:["ُ","ُ","ُ","ِي","ُوَا","ُوا","ُونَ","ُ","ُ","ُوَا","ُوَا","ُوا","ُونَ"]},
  i:{ind:["ِي","ِي","ِي","ِينَ","ِيَانِ","ُونَ","ِينَ","ِي","ِي","ِيَانِ","ِيَانِ","ُونَ","ِينَ"],sub:["ِيَ","ِيَ","ِيَ","ِي","ِيَا","ُوا","ِينَ","ِيَ","ِيَ","ِيَا","ِيَا","ُوا","ِينَ"],jus:["ِ","ِ","ِ","ِي","ِيَا","ُوا","ِينَ","ِ","ِ","ِيَا","ِيَا","ُوا","ِينَ"]},
  a:{ind:["َى","َى","َى","َيْنَ","َيَانِ","َوْنَ","َيْنَ","َى","َى","َيَانِ","َيَانِ","َوْنَ","َيْنَ"],sub:["َى","َى","َى","َيْ","َيَا","َوْا","َيْنَ","َى","َى","َيَا","َيَا","َوْا","َيْنَ"],jus:["َ","َ","َ","َيْ","َيَا","َوْا","َيْنَ","َ","َ","َيَا","َيَا","َوْا","َيْنَ"]}};
 const accV=(b,t)=>t=="aw"?[[b+"َا",b+"َتْ",b+"َوَا",b+"َتَا",b+"َوْا"],b+"َوْ"]:t=="ay"?[[b+"َى",b+"َتْ",b+"َيَا",b+"َتَا",b+"َوْا"],b+"َيْ"]:[[b+"ِيَ",b+"ِيَتْ",b+"ِيَا",b+"ِيَتَا",b+"ُوا"],b+"ِي"];
 const accS=V=>[[V+F,V+F+"تْ",V+F+"ا",V+F+"تَا",V+D+"وا"],V+S];
 const conjAcc=(V5,C)=>{const o=[];for(const i in CEND)o[i]=C+CEND[i];for(const i in VI)o[i]=V5[VI[i]];return o};
 function conjInacc(pv,st){const pre=PRE.map(p=>p+pv),R={};
  for(const [m,E] of [["ind",IND],["sub",SUB],["jus",JUS]])R[m]=E.map((e,i)=>st[0]=="def"?pre[i]+st[1]+DEF[st[2]][m][i]:e[0]==S?(st[0]=="dbl"&&m=="jus"&&e==S?pre[i]+st[1]+F:pre[i]+st[2]+e):pre[i]+st[1]+e);
  return R}
 function seat(w){const a=[...w],L=[];a.forEach((c,j)=>{if(!HR.test(c)&&c!=SH)L.push(j)});
  const va=j=>{let k=j+1;while(k<a.length&&a[k]==SH)k++;return k<a.length&&[F,D,K,S].includes(a[k])?a[k]:""};
  const o=a.slice(),rk=v=>({[K]:3,[D]:2,[F]:1})[v]||0;
  L.forEach((j,idx)=>{if(a[j]!="ء")return;const own=va(j);if(idx==0){o[j]=own==K?"إ":"أ";return}
   const pj=L[idx-1];let pv=va(pj);const pc=a[pj];if("اآ".includes(pc)&&!pv)pv="A";else if(pc=="و"&&!pv)pv=D;else if(pc=="ي"&&!pv)pv=K;
   if(idx==L.length-1){o[j]=({[F]:"أ",[D]:"ؤ",[K]:"ئ"})[pv]||"ء";return}
   if(pv=="A"&&(own==F||!own)){o[j]="ء";return}
   const v=[own,pv=="A"?F:pv].sort((x,y)=>rk(y)-rk(x))[0];o[j]=({[K]:"ئ",[D]:"ؤ",[F]:"أ"})[v]||"أ"});
  return o.join("").replace(/أَأْ/g,"آ").replace(/أُأْ/g,"أُو").replace(/أَا/g,"آ").replace(/ُوْ/g,"ُو").replace(/ِيْ/g,"ِي").replace(/^اُؤْ/,"اُو").replace(/^اِئْ/,"اِي").replace(/^(.)ُيْ/,"$1ُو")}
 function imper(jus,IV){const w0=jus[2].slice(2),m0=w0.match(new RegExp("^."+S+"(.)"+SH+"?(["+F+D+K+"])")),v0=m0?m0[2]:K;
  return [2,3,4,5,6].map(i=>{let w=jus[i].slice(2);if(IV)w="أَ"+w;else if(w.length>1&&w[1]==S)w=(v0==D?"اُ":"اِ")+w;return w})}
 function build(v){const [V5,C]=v.acc,acc=conjAcc(V5,C),inc=conjInacc(v.pv,v.inacc),T={acc,ind:inc.ind,sub:inc.sub,jus:inc.jus};
  T.imp=v.impo||imper(inc.jus,v.IV);if(v.pacc){T.pacc=conjAcc(v.pacc[0],v.pacc[1]);T.pind=conjInacc(D,v.pinacc).ind}
  for(const k in T)T[k]=T[k].map(seat);return T}
 /* redoublé : …A(v)L → …Aّ, la voyelle passe à la lettre précédente si elle porte un sukûn */
 const dblC=st=>{const ch=[...st],n=ch.length;// …X m A v A → …X v A ّ
  const v=ch[n-2],m=ch[n-4];let out=ch.slice(0,n-2);// sans « v A » final
  if(m==S)out[n-4]=v;// la lettre d’avant prend la voyelle
  else if(HR.test(m)){/* garde sa voyelle */}
  return out.join("")+SH};
 function sound(form,r,av,iv,pas){const [f,a,l]=r;let V,pv,L,PV,PL;
  switch(form){case"I":V=f+F+a+av+l;pv=F;L=f+S+a+iv+l;PV=f+D+a+K+l;PL=f+S+a+F+l;break;
   case"II":V=f+F+a+SH+F+l;pv=D;L=f+F+a+SH+K+l;PV=f+D+a+SH+K+l;PL=f+F+a+SH+F+l;break;
   case"III":V=f+F+"ا"+a+F+l;pv=D;L=f+F+"ا"+a+K+l;PV=f+D+"و"+a+K+l;PL=f+F+"ا"+a+F+l;break;
   case"IV":V="أَ"+f+S+a+F+l;pv=D;L=f+S+a+K+l;PV="أُ"+f+S+a+K+l;PL=f+S+a+F+l;break;
   case"V":V="تَ"+f+F+a+SH+F+l;pv=F;L=V;PV="تُ"+f+D+a+SH+K+l;PL=L;break;
   case"VI":V="تَ"+f+F+"ا"+a+F+l;pv=F;L=V;PV="تُ"+f+D+"و"+a+K+l;PL=L;break;
   case"VII":V="اِنْ"+f+F+a+F+l;pv=F;L="نْ"+f+F+a+K+l;PV=null;break;
   case"VIII":V="اِ"+f+S+"تَ"+a+F+l;pv=F;L=f+S+"تَ"+a+K+l;PV="اُ"+f+S+"تُ"+a+K+l;PL=f+S+"تَ"+a+F+l;break;
   case"X":V="اِسْتَ"+f+S+a+F+l;pv=F;L="سْتَ"+f+S+a+K+l;PV="اُسْتُ"+f+S+a+K+l;PL="سْتَ"+f+S+a+F+l;break;
   case"Q":{const m=r[3];V=f+F+a+S+l+F+m;pv=D;L=f+F+a+S+l+K+m;PV=f+D+a+S+l+K+m;PL=f+F+a+S+l+F+m}}
  return {V,pv,L,PV,PL,IV:form=="IV"}}
 /* assimilation de la forme VIII : t après ص ض ط ظ → ط ; après د ذ ز → د ; و → تّ */
 function asm8(s,f){if(f=="ت")return s.replace("تْتَ","تَّ").replace("تْتُ","تُّ");if(f=="و")return s.replace("وْتَ","تَّ").replace("وْتُ","تُّ");
  if("صضطظ".includes(f))return s.replace(f+"ْتَ",f+"ْطَ").replace(f+"ْتُ",f+"ْطُ");
  if("دذز".includes(f))return s.replace(f+"ْتَ",f+"ْدَ").replace(f+"ْتُ",f+"ْدُ");return s}
 /* toutes les variantes possibles pour une racine */
 function cands(r){const out=[],[f,a,l]=r,W="وي";
  if(r.length==4){const s=sound("Q",r);out.push(mk(s,"Q","sain"));const [f,a,l,m]=r,V="تَ"+f+F+a+S+l+F+m;
   out.push({form:"Q2",typ:"sain",pv:F,acc:accS(V),inacc:["sound",V,V]});return out}
  const FORMS=["I","II","III","IV","V","VI","VII","VIII","X"];
  for(const fo of FORMS){
   // ---- sain / hamza / assimilé à la façon du sain
   const avs=fo=="I"?[F,K,D]:[F],ivs=fo=="I"?[D,K,F]:[F];
   if(!W.includes(l)&&!(W.includes(a)&&["I","IV","VII","VIII","X"].includes(fo))&&(a!=l||["II","III","V","VI"].includes(fo)))
    for(const av of avs)for(const iv of ivs){const s=sound(fo,r,av,iv);const c=mk(s,fo,r.includes("ء")?"à hamza":"sain",av,iv);
     if(fo=="I"&&SHORT[r.join("")]){const b=SHORT[r.join("")];c.impo=[b+"ْ",b+"ِي",b+"َا",b+"ُوا",b+"ْنَ"]}
     if(fo=="VIII")ass8(c,f);out.push(c);
     if(fo=="I"&&f=="و"){const c2=mk(s,fo,"assimilé",av,iv);c2.inacc=["sound",a+iv+l,a+iv+l];c2.pinacc=["sound","و"+a+F+l,"و"+a+F+l];out.push(c2)}}
   // ---- redoublé
   if(a==l&&["I","IV","VII","VIII","X"].includes(fo))for(const av of (fo=="I"?[F,K]:[F]))for(const iv of (fo=="I"?[D,K,F]:[F])){const s=sound(fo,r,av,iv);
    const c={form:fo,typ:"redoublé",pv:s.pv,IV:s.IV,acc:[accS(dblC(s.V))[0],s.V+S],inacc:["dbl",dblC(s.L),s.L]};
    if(s.PV){c.pacc=[accS(dblC(s.PV))[0],s.PV+S];c.pinacc=["dbl",dblC(s.PL),s.PL]}if(fo=="VIII")ass8(c,f);out.push(c)}
   // ---- creux
   if(W.includes(a)&&!W.includes(l)){
    if(fo=="I")for(const [cls,cv] of [["u",D],["i",K],["a",K],["a",D]]){const lv={u:D+"و",i:K+"ي",a:F+"ا"}[cls],sv={u:D,i:K,a:F}[cls];
     out.push({form:fo,typ:"creux",pv:F,acc:[accS(f+F+"ا"+l)[0],f+cv+l+S],inacc:["hollow",f+lv+l,f+sv+l],pacc:[accS(f+K+"ي"+l)[0],f+K+l+S],pinacc:["hollow",f+F+"ا"+l,f+F+l]})}
    if(fo=="IV")out.push({form:fo,typ:"creux",pv:D,IV:true,acc:[accS("أَ"+f+F+"ا"+l)[0],"أَ"+f+F+l+S],inacc:["hollow",f+K+"ي"+l,f+K+l],pacc:[accS("أُ"+f+K+"ي"+l)[0],"أُ"+f+K+l+S],pinacc:["hollow",f+F+"ا"+l,f+F+l]});
    if(fo=="VII")out.push({form:fo,typ:"creux",pv:F,acc:[accS("اِنْ"+f+F+"ا"+l)[0],"اِنْ"+f+F+l+S],inacc:["hollow","نْ"+f+F+"ا"+l,"نْ"+f+F+l]});
    if(fo=="VIII"){const c={form:fo,typ:"creux",pv:F,acc:[accS("اِ"+f+S+"تَ"+"ا"+l)[0],"اِ"+f+S+"تَ"+l+S],inacc:["hollow",f+S+"تَا"+l,f+S+"تَ"+l],pacc:[accS("اُ"+f+S+"تِي"+l)[0],"اُ"+f+S+"تِ"+l+S],pinacc:["hollow",f+S+"تَا"+l,f+S+"تَ"+l]};ass8(c,f);out.push(c)}
    if(fo=="X")out.push({form:fo,typ:"creux",pv:F,acc:[accS("اِسْتَ"+f+F+"ا"+l)[0],"اِسْتَ"+f+F+l+S],inacc:["hollow","سْتَ"+f+K+"ي"+l,"سْتَ"+f+K+l],pacc:[accS("اُسْتُ"+f+K+"ي"+l)[0],"اُسْتُ"+f+K+l+S],pinacc:["hollow","سْتَ"+f+F+"ا"+l,"سْتَ"+f+F+l]})}
   // ---- défectueux (et lafîf)
   if(W.includes(l)){const B={I:[f+F+a,f+S+a,f+D+a,f+S+a],II:[f+F+a+SH,f+F+a+SH,f+D+a+SH,f+F+a+SH],III:[f+F+"ا"+a,f+F+"ا"+a,f+D+"و"+a,f+F+"ا"+a],IV:["أَ"+f+S+a,f+S+a,"أُ"+f+S+a,f+S+a],V:["تَ"+f+F+a+SH,"تَ"+f+F+a+SH,"تُ"+f+D+a+SH,"تَ"+f+F+a+SH],VI:["تَ"+f+F+"ا"+a,"تَ"+f+F+"ا"+a,"تُ"+f+D+"و"+a,"تَ"+f+F+"ا"+a],VII:["اِنْ"+f+F+a,"نْ"+f+F+a,null,null],VIII:["اِ"+f+S+"تَ"+a,f+S+"تَ"+a,"اُ"+f+S+"تُ"+a,f+S+"تَ"+a],X:["اِسْتَ"+f+S+a,"سْتَ"+f+S+a,"اُسْتُ"+f+S+a,"سْتَ"+f+S+a]}[fo];
    const pvx={I:F,II:D,III:D,IV:D,V:F,VI:F,VII:F,VIII:F,X:F}[fo];
    const ats=fo=="I"?["aw","ay","iy"]:["ay"],ics=fo=="I"?["u","i","a"]:["V","VI"].includes(fo)?["a"]:["i"];
    for(const at of ats)for(const ic of ics)for(const drop of (fo=="I"&&f=="و"?[0,1]:[0])){
     const c={form:fo,typ:a=="و"&&fo=="I"&&false?"":"défectueux",pv:pvx,IV:fo=="IV",acc:accV(B[0],at),inacc:["def",drop?a:B[1],ic]};
     if(B[2]){c.pacc=accV(B[2],"iy");c.pinacc=["def",drop?"و"+a:B[3],"a"]}if(fo=="VIII")ass8(c,f);out.push(c)}}
  }
  return out}
 function ass8(c,f){const fx=s=>asm8(s,f);c.acc=[c.acc[0].map(fx),fx(c.acc[1])];c.inacc=c.inacc.map((x,i)=>i&&typeof x=="string"?fx(x):x);
  if(c.pacc){c.pacc=[c.pacc[0].map(fx),fx(c.pacc[1])];c.pinacc=c.pinacc.map((x,i)=>i&&typeof x=="string"?fx(x):x)}}
 const SHORT={"ءخذ":"خُذ","ءكل":"كُل","ءمر":"مُر"};
 function mk(s,form,typ,av,iv,r){const c={form,typ,pv:s.pv,IV:s.IV,acc:accS(s.V),inacc:["sound",s.L,s.L]};if(s.PV){c.pacc=accS(s.PV);c.pinacc=["sound",s.PL,s.PL]}return c}
 /* normalisation pour comparer avec le dictionnaire */
 const norm=s=>s.normalize("NFC").replace(/[إأآ]/g,m=>m).replace(/^ا[\u064E-\u0652]?/,"ا").replace(/ُوْ/g,"ُو").replace(/ِيْ/g,"ِي").replace(/\u0651([\u064E-\u0650])/g,"$1\u0651").replace(/\u0670/g,"");
 function parse(ar){let s=ar.replace(/\([^)]*\)/g," ").replace(/\s+/g," ").trim();const p=s.split("/").map(x=>x.trim().split(" ")[0]);if(p.length<2||!p[0]||!p[1])return null;
  let [a,b]=p;// pronom complément attaché au dictionnaire : -hu
  let suf="";for(const [x,y] of [["هُ","هُ"],["هُ","هِ"],["هَا","هَا"],["نَا","نَا"],["كَ","كَ"]])if(a.endsWith(x)&&b.endsWith(y)){suf=x;a=a.slice(0,-x.length);b=b.slice(0,-y.length);break}
  return {a,b,suf}}
 const cache={};
 function forWord(w){const AR=w.ar||w.a;if(w.t!="verb"||!w.r||!AR)return null;if(AR in cache)return cache[AR];let res=null;
  try{const P=parse(AR);if(P){const r=w.r.replace(/[أإؤئآ]/g,"ء").split(" ").filter(Boolean);
   if(r.length>=3&&r.length<=4){const A=norm(P.a),B=norm(P.b);
    for(const c of cands(r)){const T=build(c);if(norm(T.acc[7])===A&&norm(T.ind[7])===B){res={c,T,form:c.form,typ:c.typ,suf:P.suf};break}}}}}catch(e){res=null}
  return cache[AR]=res}
 return {forWord,build,cands,norm,parse}})();
