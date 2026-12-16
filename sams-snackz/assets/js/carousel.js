(() => {
 const hero=document.querySelector(".hero");
 const slides=[...document.querySelectorAll(".slide")];
 const dots=[...document.querySelectorAll("[data-slide]")];
 if(!hero||slides.length<2)return;
 let index=Math.max(0,slides.findIndex(s=>s.classList.contains("on")));
 let timer=null, paused=false;
 const render=n=>{
   slides[index].classList.remove("on");
   index=(n+slides.length)%slides.length;
   slides[index].classList.add("on");
   dots.forEach((d,i)=>d.setAttribute("aria-current",String(i===index)));
 };
 const stop=()=>{clearInterval(timer);timer=null};
 const start=()=>{stop();if(!paused&&!matchMedia("(prefers-reduced-motion: reduce)").matches)timer=setInterval(()=>render(index+1),CONFIG.slideMs)};
 hero.querySelector(".hero-prev")?.addEventListener("click",()=>{render(index-1);paused=false;start()});
 hero.querySelector(".hero-next")?.addEventListener("click",()=>{render(index+1);paused=false;start()});
 dots.forEach((d,i)=>d.addEventListener("click",()=>{render(i);paused=false;start()}));
 hero.addEventListener("pointerenter",()=>{paused=true;stop()});
 hero.addEventListener("pointerleave",()=>{paused=false;start()});
 hero.addEventListener("focusin",()=>{paused=true;stop()});
 hero.addEventListener("focusout",e=>{if(!hero.contains(e.relatedTarget)){paused=false;start()}});
 hero.addEventListener("touchstart",()=>{paused=true;stop()},{passive:true});
 hero.addEventListener("touchend",()=>{paused=false;start()},{passive:true});
 start();
})();