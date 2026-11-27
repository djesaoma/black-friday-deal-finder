import { deals, categories, stores, verdictRank } from "./data.js";
import { renderAll, renderTop, renderDetail, renderAbout } from "./views.js";
const state = { q: "", category: "all", store: "all", discount: "all", sort: "verdict" };
const main = document.querySelector("#main");
function getRoute() {
  const raw = location.hash.replace(/^#\/?/, "");
  if (raw.startsWith("?")) {
    const params = new URLSearchParams(raw.slice(1));
    state.q = params.get("q") || "";
    state.category = params.get("category") || "all";
    return { page: "all" };
  }
  if (raw === "top") return { page: "top" };
  if (raw === "about") return { page: "about" };
  if (raw.startsWith("deal/")) return { page: "detail", id: raw.slice(5) };
  return { page: "all" };
}
function filtered() {
  const q = state.q.trim().toLowerCase();
  return deals.filter(d => (!q || (d.name + " " + d.store + " " + d.category).toLowerCase().includes(q)) &&
    (state.category === "all" || d.category === state.category) &&
    (state.store === "all" || d.store === state.store) &&
    (state.discount === "all" || d.discount >= Number(state.discount)));
}
// Sort a copy so changing the controls never mutates the source deal order.
function sorted(list) {
  return [...list].sort((a,b) => state.sort === "discount" ? b.discount - a.discount : state.sort === "price" ? a.salePrice - b.salePrice : verdictRank[a.verdict] - verdictRank[b.verdict] || b.discount - a.discount);
}
function render() {
  const route = getRoute();
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", (route.page === "top" && a.dataset.nav === "top") || (route.page === "about" && a.dataset.nav === "about") || (route.page === "all" && a.dataset.nav === "all")));
  if (route.page === "top") main.innerHTML = renderTop(sorted(deals).slice(0,10));
  else if (route.page === "detail") {
    const deal = deals.find(d => d.id === route.id) || deals[0];
    main.innerHTML = renderDetail(deal, deals);
  } else if (route.page === "about") main.innerHTML = renderAbout(deals);
  else main.innerHTML = renderAll(sorted(filtered()), { ...state, categories, stores, total: deals.length });
  bind();
  window.__shotReady = true;
}
function bind() {
  main.querySelectorAll("[data-action='search']").forEach(el => el.addEventListener("input", e => { state.q = e.target.value; render(); requestAnimationFrame(() => { const input = document.querySelector("[data-action='search']"); input?.focus(); input?.setSelectionRange(state.q.length, state.q.length); }); }));
  main.querySelectorAll("select[data-state]").forEach(el => el.addEventListener("change", e => { state[e.target.dataset.state] = e.target.value; render(); }));
}
window.addEventListener("hashchange", render);
// Read the initial hash before the first render so linked filters are immediately reflected.
render();
