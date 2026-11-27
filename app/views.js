// HTML for every page, built from the deal data. Every value is escaped before it
// goes into the page. views.js only renders — filtering and sorting live in main.js.

import { checkedLabel, escape, percentOff, saved, usd } from "./format.js";
import { verdictInfo } from "./verdict.js";

export function dealCard(d) {
  const v = verdictInfo(d.verdict);
  return `<article class="card">
  <a class="card-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <p class="card-meta"><span class="store">${escape(d.store)}</span> · <span>${escape(d.category)}</span></p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save-line">You save ${usd(saved(d))}</p>
  <p class="verdict verdict-${escape(d.verdict)}">${v.label} — ${v.blurb}</p>
  <p class="checked">Checked ${checkedLabel(d.checked)}</p>
  <p class="card-link"><a href="${escape(d.url)}" target="_blank" rel="noopener">Shop at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function dealRows(list, totalCount) {
  if (list.length === 0) {
    return `<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a> to see all ${totalCount} deals.</p>`;
  }
  return `<div class="grid">${list.map(dealCard).join("")}</div>`;
}

export function filterBar(state, categories, stores) {
  const opt = (value, label, current) =>
    `<option value="${escape(value)}"${value === current ? " selected" : ""}>${escape(label)}</option>`;
  return `<form class="filters" id="filters">
  <label>Search <input type="search" id="q" value="${escape(state.q)}" placeholder="Try “AirPods”, “OLED”, “vacuum”…"></label>
  <label>Category <select id="cat"><option value="">All categories</option>${categories
    .map((c) => opt(c, c, state.cat))
    .join("")}</select></label>
  <label>Store <select id="store"><option value="">All stores</option>${stores
    .map((s) => opt(s, s, state.store))
    .join("")}</select></label>
  <label>Discount <select id="disc">
    ${opt("", "Any discount", state.disc)}
    ${opt("50", "50% off or more", state.disc)}
    ${opt("40", "40% off or more", state.disc)}
    ${opt("30", "30% off or more", state.disc)}
    ${opt("20", "20% off or more", state.disc)}
  </select></label>
  <label>Verdict <select id="verdict">
    ${opt("", "Any verdict", state.verdict)}
    ${opt("new-low", "New lows only", state.verdict)}
    ${opt("strong", "Strong deals only", state.verdict)}
  </select></label>
  <label>Sort <select id="sort">
    ${opt("best", "Best deals first", state.sort)}
    ${opt("discount", "Biggest discount", state.sort)}
    ${opt("price-asc", "Lowest price", state.sort)}
    ${opt("price-desc", "Highest price", state.sort)}
    ${opt("saving", "Biggest saving ($)", state.sort)}
  </select></label>
</form>`;
}

export function listPage(state, shown, total, categories, stores) {
  const newLows = total.filter((d) => d.verdict === "new-low").length;
  const best = Math.max(...total.map((d) => percentOff(d)));
  return `<section class="hero">
  <h1>Black Friday, checked deal by deal.</h1>
  <p class="hero-sub">${total.length} real deals from ${stores.length} stores, each price-checked on Black Friday itself — with an honest verdict on whether it is really a deal.</p>
  <p class="hero-stats"><strong>${total.length} deals</strong> · <strong>${newLows} new lows</strong> · <strong>up to ${best}% off</strong> · <strong>${stores.length} stores</strong></p>
  <p class="hero-note">Every price was read in a deals source or a store announcement that names the store. Prices can move — always check the price at checkout.</p>
</section>
${filterBar(state, categories, stores)}
<p class="count" id="count">Showing <strong>${shown.length}</strong> of ${total.length} deals</p>
${dealRows(shown, total.length)}`;
}

export function dealPage(d) {
  const v = verdictInfo(d.verdict);
  const also = (d.also ?? [])
    .map((a) => `<li>${escape(a.store)} — <strong>${usd(a.price)}</strong></li>`)
    .join("");
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="card-meta"><span class="store">${escape(d.store)}</span> · <span>${escape(d.category)}</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save-line">You save ${usd(saved(d))} off the usual price of ${usd(d.was)}.</p>
  <p class="verdict verdict-${escape(d.verdict)} big-verdict">${v.label} — ${v.blurb}</p>
  <p class="evidence"><strong>Why this verdict:</strong> ${escape(d.evidence)}</p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off (save ${usd(saved(d))})</dd>
    <dt>Price checked</dt><dd>${checkedLabel(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  ${also ? `<h2>Same product at other stores</h2><ul class="also">${also}</ul>` : ""}
  <p class="cta"><a href="${escape(d.url)}" target="_blank" rel="noopener">Shop it at ${escape(d.store)} ↗</a></p>
  <p class="hero-note">Prices move fast on Black Friday — the price at checkout is the one that counts.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
