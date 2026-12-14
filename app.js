const cfg = window.DOLRIR_CONFIG;
let cart = JSON.parse(localStorage.getItem("dolrir-cart") || "[]");
const money = n => `${Number(n).toFixed(3)} ${cfg.currency}`;
const grid = document.getElementById("productGrid");
function renderProducts(){
  grid.innerHTML = "";
  cfg.products.filter(p=>p.active).forEach(p=>{
    const card=document.createElement("article"); card.className="product-card";
    card.innerHTML=`<div class="product-visual"><div class="pack">DOLRIR<br>ONE</div></div><div class="product-info"><h3></h3><p></p><div class="product-bottom"><span class="price"></span><button class="add-button">Ajouter +</button></div></div>`;
    card.querySelector("h3").textContent=p.name; card.querySelector("p").textContent=p.description;
    card.querySelector(".price").textContent=Number(p.price)>0?money(p.price):"Prix à confirmer";
    card.querySelector("button").addEventListener("click",()=>add(p.id)); grid.appendChild(card);
  });
}
function save(){localStorage.setItem("dolrir-cart",JSON.stringify(cart));renderCart()}
function add(id){const line=cart.find(x=>x.id===id); if(line)line.qty++; else cart.push({id,qty:1});save();openCart()}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  const el=document.getElementById("cartItems");el.innerHTML="";
  cart.forEach(x=>{const p=cfg.products.find(y=>y.id===x.id);if(!p)return;const row=document.createElement("div");row.className="cart-line";row.innerHTML=`<div><b></b><div class="qty"><button data-d="-1">−</button><span>${x.qty}</span><button data-d="1">+</button></div></div><strong></strong>`;row.querySelector("b").textContent=p.name;row.querySelector("strong").textContent=Number(p.price)>0?money(p.price*x.qty):"À confirmer";row.querySelectorAll("button").forEach(b=>b.onclick=()=>{x.qty+=Number(b.dataset.d);if(x.qty<=0)cart=cart.filter(z=>z.id!==x.id);save()});el.appendChild(row)});
  const total=cart.reduce((s,x)=>{const p=cfg.products.find(y=>y.id===x.id);return s+(p?Number(p.price)*x.qty:0)},0);
  document.getElementById("cartTotal").textContent=money(total);
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("backdrop").classList.add("open")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("backdrop").classList.remove("open")}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;document.getElementById("backdrop").onclick=closeCart;
document.getElementById("checkout").onclick=()=>{
  if(!cart.length){alert("Votre panier est vide.");return}
  if(!cfg.whatsappNumber){alert("Le numéro WhatsApp de la société doit d'abord être ajouté dans config.js.");return}
  const lines=cart.map(x=>{const p=cfg.products.find(y=>y.id===x.id);return `- ${p.name} x ${x.qty}`}).join("\n");
  const total=cart.reduce((s,x)=>s+Number(cfg.products.find(y=>y.id===x.id).price)*x.qty,0);
  const msg=`Bonjour DOLRIR ONE, je souhaite commander:\n${lines}\nTotal produits: ${money(total)}\nMerci de confirmer la disponibilité, les frais et la livraison.`;
  window.open(`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
};
document.getElementById("contactLink").href=cfg.whatsappNumber?`https://wa.me/${cfg.whatsappNumber}`:"#";
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();