/* Cookie choice controls persistence: Accept = local; Reject/X = current tab only. */
const storage = () => localStorage.getItem("consent") === "yes" ? localStorage : sessionStorage;
function getCart(){try{return JSON.parse(storage().getItem("cart"))||[]}catch{return []}}
function saveCart(cart){storage().setItem("cart",JSON.stringify(cart));updateCount()}
function addToCart(id){const p=findProduct(id);if(!p||!p.available)return;const cart=getCart();const row=cart.find(x=>x.id===id);if(row)row.qty++;else cart.push({id,qty:1});saveCart(cart)}
function setQty(id,qty){const cart=getCart().map(x=>x.id===id?{...x,qty:Math.max(1,Number(qty)||1)}:x);saveCart(cart)}
function removeFromCart(id){saveCart(getCart().filter(x=>x.id!==id))}
function updateCount(){const el=document.querySelector("#count");if(el)el.textContent=getCart().reduce((n,i)=>n+i.qty,0)||""}
function setConsent(answer){
  const cart=getCart();
  localStorage.removeItem("cart");sessionStorage.removeItem("cart");
  if(answer==="yes"){localStorage.setItem("consent","yes");localStorage.setItem("cart",JSON.stringify(cart))}
  else{localStorage.removeItem("consent");sessionStorage.setItem("consent","no");sessionStorage.setItem("cart",JSON.stringify(cart));localStorage.removeItem("customer")}
}
function makeOrderRef(){return "SSZ-"+Date.now().toString(36).toUpperCase().slice(-6)+"-"+Math.random().toString(36).slice(2,5).toUpperCase()}
