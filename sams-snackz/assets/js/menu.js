(() => {
 const grid=document.querySelector("#grid"),dialog=document.querySelector("#card");
 if(!grid||!dialog)return;
 let activeType="snacks";
 function render(type){
  activeType=type;
  document.querySelectorAll("[data-type]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.type===type))});
  const items=PRODUCTS.filter(p=>p.type===type);
  grid.innerHTML=items.map(p=>`<article class="product-card"><button class="product-open" data-id="${p.id}" aria-label="View ${p.name}"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-name">${p.name}</span><span class="product-price">${p.price?naira(p.price):"Price to be confirmed"}</span></button></article>`).join("")||"<p>New items are coming soon.</p>";
 }
 document.querySelector(".tabs")?.addEventListener("click",e=>{const b=e.target.closest("[data-type]");if(b)render(b.dataset.type)});
 grid.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(!b)return;const p=findProduct(b.dataset.id);if(!p)return;
 dialog.innerHTML=`<button class="dialog-x" type="button" aria-label="Close">×</button><img class="dialog-image" src="${p.image}" alt="${p.name}"><h2>${p.name}</h2><p class="price">${p.price?naira(p.price):"Price to be confirmed"}</p><p>${p.why}</p><p class="availability">${p.available?"Available to order":"Availability and price will be confirmed by Sam's Snackz."}</p><div class="dialog-actions"><button data-action="order" ${!p.available?"disabled":""}>Order now</button><button data-action="add" ${!p.available?"disabled":""}><span aria-hidden="true">🛒</span> Add to cart</button></div>`;
 dialog.showModal();
 dialog.onclick=ev=>{if(ev.target===dialog||ev.target.closest(".dialog-x"))dialog.close();const action=ev.target.closest("[data-action]")?.dataset.action;if(!action)return;if(action==="add"){addToCart(p.id);dialog.close();announce("Added to your cart.")}if(action==="order"){sessionStorage.setItem("direct-item",p.id);location.href="order.html"}};
 });
 render("snacks");
})();
