// The deal finder: hash routes, live search, filters and sorting.
//   #/                          the board, all deals, best first
//   #/deal/<id>                 one deal, with its verdict and evidence
//   #/?cat=TVs&store=Best+Buy&disc=40&verdict=new-low&sort=discount&q=oled
//                               the board with filters applied (deep-linkable,
//                               so a screenshot can show a filter working)
//
// Typing or changing a filter re-renders only the results block — the form
// keeps focus and the count updates live. No reload, no network.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { categories, deals, stores } from "./data.js";
import { percentOff } from "./format.js";
import { compareDeals } from "./verdict.js";
import { dealCard, dealPage, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");

const EMPTY = { q: "", cat: "", store: "", disc: "", verdict: "", sort: "best" };

function readState() {
  const state = { ...EMPTY };
  const hash = location.hash.replace(/^#\/?/, "");
  if (hash.startsWith("?")) {
    const params = new URLSearchParams(hash.slice(1));
    for (const key of Object.keys(EMPTY)) {
      const v = params.get(key);
      if (v !== null) state[key] = v;
    }
  }
  return state;
}

export function applyFilters(list, state) {
  const q = state.q.trim().toLowerCase();
  const minDisc = state.disc === "" ? 0 : Number(state.disc);
  const out = list.filter((d) => {
    if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.cat !== "" && d.category !== state.cat) return false;
    if (state.store !== "" && d.store !== state.store) return false;
    if (state.verdict !== "" && d.verdict !== state.verdict) return false;
    if (percentOff(d) < minDisc) return false;
    return true;
  });
  if (state.sort === "discount") return [...out].sort((a, b) => percentOff(b) - percentOff(a));
  if (state.sort === "price-asc") return [...out].sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") return [...out].sort((a, b) => b.price - a.price);
  if (state.sort === "saving") return [...out].sort((a, b) => b.was - b.price - (a.was - a.price));
  return [...out].sort(compareDeals);
}

function resultsHtml(shown) {
  if (shown.length === 0) {
    return `<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a> to see all ${deals.length} deals.</p>`;
  }
  return `<div class="grid">${shown.map(dealCard).join("")}</div>`;
}

function renderList() {
  const state = readState();
  const shown = applyFilters(deals, state);
  document.title = "Deal Beacon — Black Friday 2026";
  app.innerHTML = listPage(state, shown, deals, categories, stores);
  const form = document.getElementById("filters");
  const refresh = () => {
    const next = {
      q: document.getElementById("q").value,
      cat: document.getElementById("cat").value,
      store: document.getElementById("store").value,
      disc: document.getElementById("disc").value,
      verdict: document.getElementById("verdict").value,
      sort: document.getElementById("sort").value,
    };
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) {
      if (value !== "" && value !== EMPTY[key]) params.set(key, value);
    }
    const hash = params.toString() === "" ? "#/" : `#/?${params.toString()}`;
    if (location.hash !== hash) history.replaceState(null, "", hash);
    const list = applyFilters(deals, next);
    const count = document.getElementById("count");
    if (count) count.innerHTML = `Showing <strong>${list.length}</strong> of ${deals.length} deals`;
    const host = app.querySelector(".grid, .empty");
    if (host) {
      const tmp = document.createElement("div");
      tmp.innerHTML = resultsHtml(list);
      host.replaceWith(...tmp.childNodes);
    }
  };
  form.addEventListener("input", refresh);
  form.addEventListener("change", refresh);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Deal not found"} | Deal Beacon`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
