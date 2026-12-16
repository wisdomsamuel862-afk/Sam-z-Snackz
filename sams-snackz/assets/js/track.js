document.querySelector("#track-form")?.addEventListener("submit",e=>{
 e.preventDefault();const data=new FormData(e.currentTarget);
 const ref=String(data.get("reference")||"").trim(),phone=String(data.get("phone")||"").trim();
 const msg=`Hello Sam's Snackz, please help me check my order.\nOrder reference: ${ref}\nPhone: ${phone}`;
 location.href=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
});
