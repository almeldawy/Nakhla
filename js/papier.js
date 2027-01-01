/* Décor « papier découpé » : dunes, palmiers et tentes dessinés en SVG.
   Appelé par app.js après chaque affichage ; ne touche jamais à la progression. */
(function(){
 // une crête de dune : tracé doux de 0 à 2400, fermé en bas à H
 const vague=(y,h,l,f,H)=>{let d="M0 "+H;for(let x=0;x<=2400;x+=30)d+="L"+x+" "+(y+h*Math.sin(x/l+f)+h*.35*Math.sin(x/l*2.3+f*2)).toFixed(1);return d+"L2400 "+H+"Z"};
 const haut=(x,y,h,l,f)=>y+h*Math.sin(x/l+f)+h*.35*Math.sin(x/l*2.3+f*2);
 // une feuille de papier : son ombre décalée, puis la feuille
 const feuille=(d,c)=>`<path class="pps" d="${d}" transform="translate(0 -7)"/><path d="${d}" style="fill:var(${c})"/>`;
 const palme=(x,y,s,c)=>`<g transform="translate(${x} ${y.toFixed(1)}) scale(${s})" style="fill:var(${c})"><path d="M-4 4Q-9-40 2-74l6 1Q0-38 6 4z"/><path d="M4-72Q-22-96-44-66-20-76 4-72zM4-72Q-6-108-32-104-10-94 4-72zM4-72Q20-106 42-94 18-90 4-72zM4-72Q36-84 46-54 26-72 4-72z"/></g>`;
 const tente=(x,y,s,a,b)=>`<g transform="translate(${x} ${y.toFixed(1)}) scale(${s})"><path d="M-60 6L0-60 60 6z" style="fill:var(${a})"/><path d="M0-60L60 6H18z" class="pps"/><path d="M-14 6L0-38 14 6z" style="fill:var(${b})"/></g>`;
 const etoiles='<g class="et" fill="#FFE7A6">'+[[1035,70],[1090,150],[1140,96],[1320,60],[1372,150],[980,130],[860,60],[760,140],[1480,90],[1600,50],[1700,140],[1850,80],[600,80],[420,130]].map(([x,y])=>`<path d="M${x} ${y-7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>`).join("")+"</g>";
 const svg=(h,c)=>`<svg viewBox="0 0 2400 ${h}" preserveAspectRatio="none" aria-hidden="true">${c}</svg>`;
 const bloc=(cls,html)=>{const e=document.createElement("div");e.className=cls;e.setAttribute("aria-hidden","true");e.innerHTML=html;return e};
 const CIEL=svg(400,'<g class="pxs">'+etoiles+'<g class="pxa"><circle class="pps" cx="1301" cy="205" r="56"/><circle cx="1296" cy="198" r="56" style="fill:var(--astre)"/></g></g>'
  +'<g class="pxf">'+feuille(vague(262,20,120,.4,400),"--d1")+[1045,860,640,1420,1650,1900].map((x,i)=>palme(x,haut(x,262,20,120,.4),.6+i%3*.12,"--dec")).join("")+'</g>'
  +feuille(vague(322,16,150,2.2,400),"--d2")+[1372,760,1780].map(x=>tente(x,haut(x,322,16,150,2.2),.62,"--n2","--n4")).join(""));
 const BAS=svg(150,feuille(vague(70,20,130,1,150),"--d1")+[1050,700,1500,1900].map(x=>palme(x,haut(x,70,20,130,1),.5,"--dec")).join("")+feuille(vague(104,14,110,3,150),"--d2"));
 const QUIZ='<span class="so"></span>'+svg(190,etoiles+feuille(vague(118,14,110,1,190),"--d1")+[1040,800,1390,1700].map(x=>palme(x,haut(x,118,14,110,1),.45,"--dec")).join("")+feuille(vague(150,12,130,3,190),"--d2"));
 // le bas du décor du quiz se fond dans la page : dernière feuille couleur du fond
 const QUIZ2=QUIZ.replace("</svg>",feuille(vague(174,7,90,.5,190),"--bg")+"</svg>");
 // une couche par leçon ; quatre formes de crête qui alternent
 const F=[[34,12,135,1],[34,13,140,3.4],[34,12,125,.2],[34,11,150,2]];
 const crete=i=>{const [y,h,l,f]=F[i%4],n="--n",suiv="--n"+((i+1)%8);let dec="";
  const P=i%2?[1031,1376,700,1720]:[1370,1025,1650,760];
  dec+=palme(P[0],haut(P[0],y,h,l,f)+46,.52,suiv);if(i%3==0)dec+=tente(P[2],haut(P[2],y,h,l,f)+40,.55,suiv,"--n4");dec+=palme(P[3],haut(P[3],y,h,l,f)+46,.6,suiv);
  return svg(110,feuille(vague(y,h,l,f,110),n)+'<g class="pdx">'+dec+'</g>')+"<i></i>"};
 window.papier=function(){
  const app=document.getElementById("app"),v=document.getElementById("v");if(!app||!v)return;
  app.querySelectorAll(":scope>.ppc,:scope>.ppb").forEach(e=>e.remove());
  const uw=v.querySelectorAll(".uw");
  if(!uw.length){app.prepend(bloc("ppb",BAS));return}
  app.prepend(bloc("ppc home",CIEL));
  uw.forEach((u,i)=>{u.classList.add("b"+i%8);u.prepend(bloc("ppd",crete(i)))});
 };
 window.papierQuiz=function(){
  const app=document.getElementById("app"),b=app&&app.querySelector(".top .bar i");if(!b)return;
  const e=bloc("ppc quiz",QUIZ2);app.prepend(e);
  const maj=()=>e.style.setProperty("--q",Math.max(0,Math.min(100,parseFloat(b.style.width)||0)));
  maj();new MutationObserver(maj).observe(b,{attributes:true,attributeFilter:["style"]});
 };
})();
