(() => {
 if(!CONFIG.christmas||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const santa=()=>{const el=new Image();el.src="assets/images/festive/santa.svg";el.alt="";el.className="santa-fly";document.body.append(el);el.animate([{transform:"translateX(-180px)"},{transform:"translateX(calc(100vw + 180px))"}],{duration:7000,easing:"linear"}).onfinish=()=>el.remove()};
 const star=()=>{const el=document.createElement("span");el.className="shooting-star";el.setAttribute("aria-hidden","true");el.style.top=(8+Math.random()*55)+"vh";document.body.append(el);el.animate([{transform:"translateX(-120px)",opacity:0},{transform:"translateX(110vw)",opacity:1},{transform:"translateX(120vw)",opacity:0}],{duration:1600}).onfinish=()=>el.remove()};
 santa();setInterval(santa,CONFIG.santaMs);setInterval(star,6500);
})();
