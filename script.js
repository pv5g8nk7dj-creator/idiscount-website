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
// Genuine product photography references. Unmatched models deliberately show no invented handset image.
const productPhotos = {
  "iPhone 11 Pro":"https://cdn.tatlerasia.com/asiatatler/i/sg/2019/09/11103505-apple-iphone-11f4c3d191531original_cover_1632x1632.jpg",
  "iPhone 11 Pro Max":"https://cdn.tatlerasia.com/asiatatler/i/sg/2019/09/11103505-apple-iphone-11f4c3d191531original_cover_1632x1632.jpg",
  "iPhone 12 Pro":"https://m.phonegg.com/144/14450b-2.jpg",
  "iPhone 12 Pro Max":"https://m.phonegg.com/144/14450b-2.jpg",
  "iPhone 12 mini":"https://file1.jyes.com.tw/data/editor/images/CO%2828%29.jpg",
  "iPhone 13 mini":"https://file1.jyes.com.tw/data/editor/images/CO%2828%29.jpg",
  "iPhone 13 Pro":"https://communaute.sosh.fr/t5/image/serverpage/image-id/48191i607779BB78602305?v=v2",
  "iPhone 13 Pro Max":"https://communaute.sosh.fr/t5/image/serverpage/image-id/48191i607779BB78602305?v=v2",
  "iPhone 14":"https://s13emagst.akamaized.net/products/60458/60457124/images/res_710aa5e925b96dc436201454c55598f8.jpg?hash=158019B3C12F394F7E05373E31BA6724&height=720&width=720",
  "iPhone 14 Plus":"https://s13emagst.akamaized.net/products/60458/60457124/images/res_710aa5e925b96dc436201454c55598f8.jpg?hash=158019B3C12F394F7E05373E31BA6724&height=720&width=720",
  "iPhone 14 Pro":"https://shop.grandstores.ae/media/catalog/product/cache/207e23213cf636ccdef205098cf3c8a3/i/p/iphone-14-pro-max-deep-purple-gs-ae__4_.jpg",
  "iPhone 14 Pro Max":"https://shop.grandstores.ae/media/catalog/product/cache/207e23213cf636ccdef205098cf3c8a3/i/p/iphone-14-pro-max-deep-purple-gs-ae__4_.jpg",
  "iPhone 15 Pro":"https://applefun.com.ua/upload/2023-09/0-2JW7KGabDY0EBwg1694681751.webp",
  "iPhone 15 Pro Max":"https://applefun.com.ua/upload/2023-09/0-2JW7KGabDY0EBwg1694681751.webp",
  "iPhone 16":"https://certideal.com/img/cms/SEO%20ITA/16.png",
  "iPhone 16 Plus":"https://certideal.com/img/cms/SEO%20ITA/16.png",
  "iPhone 16 Pro":"https://media.ldlc.com/r1600/ld/products/00/06/16/64/LD0006166478.jpg",
  "iPhone 16 Pro Max":"https://media.ldlc.com/r1600/ld/products/00/06/16/64/LD0006166478.jpg",
  "iPhone 17":"https://cdn.nieuwemobiel.nl/media/apple/apple-iphone-17-1x1-8a6bc77e.webp",
  "iPhone Air":"https://namzyphones.com/wp-content/uploads/2025/10/namzy-phones-apple-iphone-air-1.jpg",
  "iPhone 18 Pro":"https://r3.whistleout.com.au/public/images/articles/2026/09/iphone_18_pro_and_iphone_duo.jpg",
  "iPhone 18 Pro Max":"https://r3.whistleout.com.au/public/images/articles/2026/09/iphone_18_pro_and_iphone_duo.jpg",
  "iPhone Duo":"https://r3.whistleout.com.au/public/images/articles/2026/09/iphone_18_pro_and_iphone_duo.jpg"
};
const grid=document.querySelector("#product-grid");
const search=document.querySelector("#model-search");
const filters=[...document.querySelectorAll(".filter")];
let activeFilter="all";

let selectedModel = "";
function cardMarkup(model,index,era){
  const safe=model.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const photo=productPhotos[model];
  const image=photo ? `<div class="product-photo-wrap"><img class="product-photo" src="${photo}" alt="${safe} genuine product photography" loading="lazy" onerror="this.closest('.product-photo-wrap').remove()"></div>` : `<div class="product-photo-missing"><span>PHOTO BEING SOURCED</span></div>`;
  return `<article class="product-card product-card-clean" data-name="${safe.toLowerCase()}" data-era="${era}">
    ${image}
    <div class="product-info"><div><h3>${safe}</h3><p>Price and availability on enquiry</p></div><button class="enquire" data-model="${safe}" aria-label="View details for ${safe}">Details <span>↗</span></button></div>
  </article>`;
}
function openProductModal(model){selectedModel=model;const modal=document.querySelector("#product-modal");modal.querySelector("#modal-title").textContent=model;modal.hidden=false;modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");modal.querySelector(".modal-close").focus();}
function closeProductModal(){const modal=document.querySelector("#product-modal");modal.hidden=true;modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");}
document.querySelector("#product-modal")?.addEventListener("click",event=>{if(event.target.closest("[data-close-modal]"))closeProductModal();});
document.addEventListener("keydown",event=>{const modal=document.querySelector("#product-modal");if(event.key==="Escape"&&modal&&!modal.hidden)closeProductModal();});
document.querySelector("#product-enquiry-form")?.addEventListener("submit",event=>{event.preventDefault();const values=Object.fromEntries(new FormData(event.currentTarget).entries());const message=[`Hello iDiscount, I'm interested in the ${selectedModel}.`,`Storage: ${values.storage}`,`Condition: ${values.condition}`,`Colour: ${values.colour.trim()||"No preference"}`,`Regional model: ${values.region}`,`SIM: ${values.sim}`,"Please confirm exact availability, price, battery health (if used), and the device's exact model number/SIM configuration."].join("\n");window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener");});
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
