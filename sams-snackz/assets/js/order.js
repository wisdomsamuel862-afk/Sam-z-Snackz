(() => {
 const form=document.querySelector("#form");if(!form)return;
 const params=new URLSearchParams(location.search);
 const direct=params.get("id")||sessionStorage.getItem("direct-item");
 const items=(direct?[{id:direct,qty:1}]:getCart()).filter(i=>findProduct(i.id));
 if(!items.length){location.replace("menu.html");return}
 sessionStorage.removeItem("direct-item");
 const lines=items.map(i=>{const p=findProduct(i.id);return `${i.qty} x ${p.name} - ${p.price?naira(p.price*i.qty):"Price to be confirmed"}`});
 const total=items.reduce((n,i)=>n+findProduct(i.id).price*i.qty,0);
 document.querySelector("#summary").innerHTML=`<h2>Order summary</h2><ul>${lines.map(x=>`<li>${x}</li>`).join("")}</ul><p><strong>Estimated total: ${naira(total)}</strong></p>`;
 const ref=makeOrderRef();document.querySelector("#order-ref").textContent=ref;
 const saved=localStorage.getItem("consent")==="yes"?localStorage.getItem("customer"):null;
 if(saved){try{Object.entries(JSON.parse(saved)).forEach(([k,v])=>{if(form.elements[k])form.elements[k].value=v})}catch{}}
 form.addEventListener("submit",e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const d=Object.fromEntries(new FormData(form));
  if(localStorage.getItem("consent")==="yes")localStorage.setItem("customer",JSON.stringify(d));
  const msg=["Hello Sam's Snackz, I'd like to order:",...lines,`Estimated total: ${naira(total)}`,"",`Order reference: ${ref}`,`Name: ${d.name}`,`Phone: ${d.phone}`,`Address: ${d.address}`,"",CONFIG.orderNotice].join("\n");
  document.querySelector("#sent-notice").hidden=false;
  const url=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(url,"_blank","noopener");
  document.querySelector("#send-reminder").hidden=false;
 });
})();
