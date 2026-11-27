// Small formatting helpers, one job each: money, discounts and check times.
// No network, no DOM — pure functions, easy to test.

export function usd(n) {
  const v = Number(n);
  return `$${v.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(v) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return d.was - d.price;
}

// "27 Nov 2026, 18:35 UTC" — short, unambiguous, always UTC.
export function checkedLabel(iso) {
  const dt = new Date(iso);
  const day = dt.getUTCDate();
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][dt.getUTCMonth()];
  const hh = String(dt.getUTCHours()).padStart(2, "0");
  const mm = String(dt.getUTCMinutes()).padStart(2, "0");
  return `${day} ${month} ${dt.getUTCFullYear()}, ${hh}:${mm} UTC`;
}

export function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
