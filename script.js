const WHATSAPP = "2207001939";
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.textContent = open ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) { menuButton.textContent = "☰"; menuButton.setAttribute("aria-label", "Open menu"); }
}));

// Model families are listed as enquiry options, not claims of live inventory.
const families = [
  {generation:"XR – 13",era:"xr13",models:[
    ["iPhone XR","Standard"],["iPhone 11","Standard"],["iPhone 11 Pro","Pro"],["iPhone 11 Pro Max","Pro Max"],
    ["iPhone 12 mini","mini"],["iPhone 12","Standard"],["iPhone 12 Pro","Pro"],["iPhone 12 Pro Max","Pro Max"],
    ["iPhone 13 mini","mini"],["iPhone 13","Standard"],["iPhone 13 Pro","Pro"],["iPhone 13 Pro Max","Pro Max"]
  ]},
  {generation:"14 – 16",era:"14-16",models:[
    ["iPhone 14","Standard"],["iPhone 14 Plus","Plus"],["iPhone 14 Pro","Pro"],["iPhone 14 Pro Max","Pro Max"],
    ["iPhone 15","Standard"],["iPhone 15 Plus","Plus"],["iPhone 15 Pro","Pro"],["iPhone 15 Pro Max","Pro Max"],
    ["iPhone 16e","e"],["iPhone 16","Standard"],["iPhone 16 Plus","Plus"],["iPhone 16 Pro","Pro"],["iPhone 16 Pro Max","Pro Max"]
  ]},
  {generation:"17 – 18",era:"17-18",models:[
    ["iPhone 17e","e"],["iPhone 17","Standard"],["iPhone Air","Air"],["iPhone 17 Pro","Pro"],["iPhone 17 Pro Max","Pro Max"],
    ["iPhone 18 Pro","Pro"],["iPhone 18 Pro Max","Pro Max"],["iPhone Duo","Foldable"]
  ]}
];
const grid=document.querySelector("#product-grid");
const search=document.querySelector("#model-search");
const filters=[...document.querySelectorAll(".filter")];
let activeFilter="all";
const tones=["tone-coral","tone-lilac","tone-blue","tone-mint","tone-sand","tone-violet","tone-lime","tone-ice","tone-dark"];
let selectedModel = "";
function cardMarkup(model,index,era){
  const safe=model.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const short=model.replace("iPhone ",""); const tone=tones[index%tones.length];
  const initials=short.replace(" Pro Max","").replace(" Pro","").replace(" Plus","").replace(" mini","").replace(" Air","").replace(" Foldable");
  const kind=model.includes("Pro Max")?"PRO MAX":model.includes("Pro")?"PRO":model.includes("Plus")?"PLUS":model.includes("mini")?"MINI":model.includes("Air")?"AIR":model.includes("e")?"VALUE":model==="iPhone Duo"?"FOLDABLE":"STANDARD";
  return `<article class="product-card" data-name="${safe.toLowerCase()}" data-era="${era}"><div class="product-visual ${tone}"><span class="generation">${kind} MODEL</span><div class="device device-${(index%9)+1}"><i></i><b></b></div><span class="visual-model">${initials}</span></div><div class="product-info"><div><h3>${safe}</h3><p>Price and availability on enquiry</p></div><button class="enquire" data-model="${safe}" aria-label="View details for ${safe}">Details <span>↗</span></button></div></article>`;
}
function openProductModal(model){selectedModel=model;const modal=document.querySelector("#product-modal");modal.querySelector("#modal-title").textContent=model;modal.hidden=false;modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");modal.querySelector(".modal-close").focus();}
function closeProductModal(){const modal=document.querySelector("#product-modal");modal.hidden=true;modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");}
document.querySelector("#product-modal")?.addEventListener("click",event=>{if(event.target.closest("[data-close-modal]"))closeProductModal();});
document.addEventListener("keydown",event=>{const modal=document.querySelector("#product-modal");if(event.key==="Escape"&&modal&&!modal.hidden)closeProductModal();});
document.querySelector("#product-enquiry-form")?.addEventListener("submit",event=>{event.preventDefault();const values=Object.fromEntries(new FormData(event.currentTarget).entries());const message=[`Hello iDiscount, I'm interested in the ${selectedModel}.`,`Storage: ${values.storage}`,`Condition: ${values.condition}`,`Colour: ${values.colour.trim()||"No preference"}`,`Regional model: ${values.region}`,`SIM: ${values.sim}`,"Please confirm exact availability, price, battery health (if used), and the device's exact model number/SIM configuration."].join("\\n");window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener");});
function renderCatalogue(){
  const term=(search?.value||"").trim().toLowerCase();
  let index=0,visible=0,markup="";
  families.forEach(family=>{
    if(activeFilter!=="all"&&family.era!==activeFilter)return;
    family.models.forEach(([model])=>{
      const matches=model.toLowerCase().includes(term);
      if(matches){markup+=cardMarkup(model,index,family.era);visible++;}
      index++;
    });
  });
  grid.innerHTML=markup;
  document.querySelector("#no-results").hidden=visible!==0;
  grid.querySelectorAll(".enquire").forEach(button=>button.addEventListener("click",()=>openProductModal(button.dataset.model)));
}
search?.addEventListener("input",renderCatalogue);
filters.forEach(button=>button.addEventListener("click",()=>{
  activeFilter=button.dataset.filter;
  filters.forEach(item=>item.classList.toggle("active",item===button));
  renderCatalogue();
}));
renderCatalogue();
document.querySelector("#year").textContent=new Date().getFullYear();
