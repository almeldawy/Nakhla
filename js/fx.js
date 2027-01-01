/* ==========================================================================
   Petites animations « papier découpé » :
   - bonne réponse : la carte fait un saut et un papier jaune se plie en ✓ ;
   - mauvaise réponse : la carte frissonne, comme un papier secoué ;
   - parcours : le ciel, la dune du fond et les palmiers défilent moins vite
     que la page (effet de profondeur) ;
   - jour / nuit : le soleil descend derrière la dune, la lune remonte et les
     étoiles s'allument une à une (et inversement).
   Tout est coupé si le téléphone demande de réduire les animations.
   ========================================================================== */
(function(){
 const RM=matchMedia("(prefers-reduced-motion: reduce)"),calme=()=>RM.matches;
 /* ---- bonne / mauvaise réponse ---- */
 let last=null,lastT=0;
 document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(b){last=b;lastT=Date.now()}},true);
 const cible=()=>{if(last&&last.isConnected&&Date.now()-lastT<2500&&last.matches(".opt,.gopt,.chip,.tk,.pbtn,button.w,.ans button,.opts button,.gdo button,.cjo button"))return last;
  return document.querySelector(".ex .q .big,.ex .q,.ex .card,.q .big")||null};
 function rejoue(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);el.addEventListener("animationend",()=>el.classList.remove(cls),{once:true})}
 function tampon(el){const r=el?el.getBoundingClientRect():{left:innerWidth/2-30,top:innerHeight*.3,width:60,height:60};
  const t=document.createElement("span");t.className="fxok";t.setAttribute("aria-hidden","true");
  t.innerHTML='<svg viewBox="0 0 48 48"><path d="M13 25l7.5 7.5L35 17"/></svg>';
  const s=Math.max(38,Math.min(56,r.height*.7));
  t.style.cssText=`width:${s}px;height:${s}px;left:${Math.min(innerWidth-s-8,r.left+r.width-s*.55)}px;top:${Math.max(8,r.top-s*.45)}px`;
  document.body.appendChild(t);setTimeout(()=>t.remove(),1100)}
 window.fxAnswer=function(ok,el){try{if(calme())return;el=el||cible();
  if(ok){if(el)rejoue(el,"fxj");tampon(el)}else if(el)rejoue(el,"fxs")}catch(e){}};
 /* ---- profondeur du parcours ---- */
 let tk=0;
 function prof(){tk=0;if(calme())return;const y=scrollY,H=innerHeight;
  const c=document.querySelector(".ppc.home");if(c&&y<1400){const s=c.querySelector(".pxs"),f=c.querySelector(".pxf");if(s)s.style.transform=`translateY(${(y*.45).toFixed(1)}px)`;if(f)f.style.transform=`translateY(${(y*.18).toFixed(1)}px)`}
  document.querySelectorAll(".ppd").forEach(d=>{const r=d.getBoundingClientRect();if(r.bottom<-200||r.top>H+200)return;const g=d.querySelector(".pdx");
   if(g)g.style.transform=`translateY(${Math.max(-12,Math.min(12,(r.top-H*.5)*.03)).toFixed(1)}px)`})}
 const go=()=>{if(!tk){tk=1;requestAnimationFrame(prof)}};
 addEventListener("scroll",go,{passive:true});addEventListener("resize",go);
 // le décor est redessiné à chaque affichage : on replace aussitôt les couches
 const enveloppe=()=>{if(typeof window.papier!="function"||window.papier.fx)return;const op=window.papier;const np=function(){const r=op.apply(this,arguments);prof();return r};np.fx=1;window.papier=np};
 enveloppe();document.addEventListener("DOMContentLoaded",enveloppe);
 /* ---- jour / nuit ---- */
 const astre=()=>document.querySelector(".ppc.home .pxa");
 const visible=()=>{const a=astre();if(!a)return false;const r=a.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
 window.fxTheme=function(apply){
  if(calme()||!visible()||!Element.prototype.animate){apply();return}
  const a=astre(),baisse=a.animate([{transform:"translateY(0)"},{transform:"translateY(190px)"}],{duration:420,easing:"cubic-bezier(.5,0,.9,.6)",fill:"forwards"});
  const et=[...document.querySelectorAll(".ppc.home .et path")];
  if(et.length&&document.documentElement.dataset.theme==="dark"||et.length&&!document.documentElement.dataset.theme&&matchMedia("(prefers-color-scheme:dark)").matches)
   et.forEach((p,i)=>p.animate([{opacity:1},{opacity:0}],{duration:240,delay:(et.length-i)*18,fill:"forwards"}));
  baisse.onfinish=()=>{apply();prof();const b=astre();if(!b)return;
   b.animate([{transform:"translateY(190px)"},{transform:"translateY(-6px)",offset:.8},{transform:"translateY(0)"}],{duration:620,easing:"cubic-bezier(.2,.8,.3,1)"});
   const nuit=document.documentElement.dataset.theme==="dark";
   if(nuit)[...document.querySelectorAll(".ppc.home .et path")].forEach((p,i)=>p.animate([{opacity:0,transform:"scale(.2)"},{opacity:1,transform:"scale(1.4)",offset:.6},{opacity:1,transform:"scale(1)"}],{duration:420,delay:260+i*75,fill:"backwards",easing:"ease-out"}))}};
})();
