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
const cards = [...document.querySelectorAll(".product-card")];
const search = document.querySelector("#model-search");
const filters = [...document.querySelectorAll(".filter")];
let activeFilter = "all";
function filterCards() {
  const term = (search?.value || "").trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesTerm = card.dataset.name.toLowerCase().includes(term);
    const matchesFilter = activeFilter === "all" || card.dataset.era === activeFilter;
    const show = matchesTerm && matchesFilter;
    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });
  document.querySelector("#no-results").hidden = visible !== 0;
}
search?.addEventListener("input", filterCards);
filters.forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => item.classList.toggle("active", item === button));
  filterCards();
}));
document.querySelectorAll(".enquire").forEach(button => button.addEventListener("click", () => {
  const model = button.dataset.model;
  const message = `Hello iDiscount, I'm interested in the ${model}. Please let me know the available storage options, condition, colours and current price.`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
