(() => {
 const list=document.querySelector("#list"),order=document.querySelector("#order");if(!list)return;
 function draw(){
  const cart=getCart().filter(i=>findProduct(i.id));
  if(!cart.length){list.innerHTML='<div class="empty-state"><h2>Your cart is empty</h2><p>There are tasty things waiting in the menu.</p><a class="btn" href="menu.html">Explore the menu</a></div>';order.hidden=true;return}
  list.innerHTML=cart.map(i=>{const p=findProduct(i.id);return `<article class="cart-row"><img src="${p.image}" alt=""><div class="cart-info"><h2>${p.name}</h2><p>${p.price?naira(p.price):"Price to be confirmed"}</p><label>Quantity <input type="number" min="1" step="1" value="${i.qty}" data-qty="${i.id}"></label></div><button class="remove-btn" data-remove="${i.id}">Remove from cart</button></article>`}).join("");
  const total=cart.reduce((n,i)=>n+findProduct(i.id).price*i.qty,0);
  list.insertAdjacentHTML("beforeend",`<p class="cart-total">Estimated total: <strong>${naira(total)}</strong></p>`);
  order.hidden=false;
 }
 list.addEventListener("change",e=>{const id=e.target.dataset.qty;if(id){setQty(id,e.target.value);draw()}});
 list.addEventListener("click",e=>{const id=e.target.dataset.remove;if(id){removeFromCart(id);draw()}});
 draw();
})();
