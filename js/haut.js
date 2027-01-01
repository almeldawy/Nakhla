/* Bouton « Revenir en haut » : un disque de papier découpé qui apparaît quand on
   descend dans la page. L'anneau se remplit selon la position dans le parcours. */
(function(){const C=2*Math.PI*23,RM=matchMedia("(prefers-reduced-motion: reduce)");
 const b=document.createElement("button");b.type="button";b.className="totop";b.setAttribute("aria-label","Revenir en haut");b.title="Revenir en haut";
 b.innerHTML=`<svg viewBox="0 0 56 56" aria-hidden="true"><circle class="tt-tr" cx="28" cy="28" r="23"/><circle class="tt-pg" cx="28" cy="28" r="23" stroke-dasharray="${C}" stroke-dashoffset="${C}"/><path class="tt-ar" d="M28 38V19M20.5 26.5 28 19l7.5 7.5"/></svg>`;
 const pg=()=>b.querySelector(".tt-pg");let tk=0;
 const up=()=>{tk=0;const se=document.scrollingElement||document.documentElement,y=se.scrollTop,mx=se.scrollHeight-innerHeight;
  b.classList.toggle("on",y>innerHeight*.9);pg().style.strokeDashoffset=String(C*(1-(mx>0?Math.min(1,y/mx):0)))};
 addEventListener("scroll",()=>{if(!tk){tk=1;requestAnimationFrame(up)}},{passive:true});addEventListener("resize",up);
 b.onclick=()=>{b.classList.remove("fly");void b.offsetWidth;b.classList.add("fly");scrollTo({top:0,behavior:RM.matches?"auto":"smooth"})};
 b.addEventListener("animationend",()=>b.classList.remove("fly"));
 const add=()=>{document.body.appendChild(b);up()};document.body?add():addEventListener("DOMContentLoaded",add)})();
