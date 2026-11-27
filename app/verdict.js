// The "is it really a deal?" signal. One verdict per deal, with a short label and
// the evidence behind it (the evidence lives in data.js, next to each deal).
// Rank order: a new low beats a strong cut, which beats a routine sale.

export const VERDICTS = {
  "new-low": { rank: 0, label: "NEW LOW", blurb: "Lowest price ever tracked" },
  strong: { rank: 1, label: "STRONG DEAL", blurb: "A deep, real cut" },
  routine: { rank: 2, label: "ROUTINE SALE", blurb: "A small cut — buy it for the product" },
};

export function verdictInfo(v) {
  return VERDICTS[v] ?? VERDICTS.routine;
}

// Best first: verdict rank, then biggest discount, then lowest price.
export function compareDeals(a, b) {
  const vr = verdictInfo(a.verdict).rank - verdictInfo(b.verdict).rank;
  if (vr !== 0) return vr;
  const pct = Math.round((1 - b.price / b.was) * 100) - Math.round((1 - a.price / a.was) * 100);
  if (pct !== 0) return pct;
  return a.price - b.price;
}
