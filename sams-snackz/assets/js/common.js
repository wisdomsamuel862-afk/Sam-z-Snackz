(() => {
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const nav=document.querySelector(".liquid"),blob=nav?.querySelector(".blob");
 const current=nav?.querySelector('a[aria-current="page"]');
 function moveBlob(link){if(!blob||!link||reduced)return;blob.hidden=false;blob.style.width=link.offsetWidth+"px";blob.style.transform=`translateX(${link.offsetLeft}px)`}
 nav?.querySelectorAll("a").forEach(a=>{a.addEventListener("pointerenter",()=>moveBlob(a));a.addEventListener("pointerleave",()=>moveBlob(current));a.addEventListener("focus",()=>moveBlob(a));a.addEventListener("blur",()=>moveBlob(current))});
 addEventListener("load",()=>moveBlob(current));addEventListener("resize",()=>moveBlob(current));
 const cookieKey=localStorage.getItem("consent")||sessionStorage.getItem("consent");
 if(!cookieKey&&!sessionStorage.getItem("cookie-x-closed")){
   const box=document.createElement("aside");box.className="cookie";box.setAttribute("aria-label","Cookie preference");
   box.innerHTML=`<button class="cookie-x" type="button" aria-label="Close cookie message">×</button><p>May we remember your cart and details on this device? Read our <a href="privacy.html">Privacy Policy</a>.</p><div class="cookie-actions"><button type="button" data-choice="yes">Accept</button><button type="button" data-choice="no">Reject</button></div>`;
   box.addEventListener("click",e=>{const choice=e.target.closest("[data-choice]");if(choice){setConsent(choice.dataset.choice);box.remove()}else if(e.target.closest(".cookie-x")){sessionStorage.setItem("cookie-x-closed","1");box.remove()}});
   document.body.append(box);
 }
 updateCount();
})();
