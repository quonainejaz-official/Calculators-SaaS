export function formatCurrency(amount, currency) {
  const n = typeof amount === "number" && Number.isFinite(amount) ? amount : 0;
  const code = currency || "USD";
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: code,
    maximumFractionDigits: 2,
  }).format(n);
}

export function formatNumber(amount, fractionDigits) {
  const n = typeof amount === "number" && Number.isFinite(amount) ? amount : 0;
  const fd = typeof fractionDigits === "number" ? fractionDigits : 0;
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: fd,
    minimumFractionDigits: fd,
  }).format(n);
}

export function formatPercent(amount, fractionDigits) {
  const n = typeof amount === "number" && Number.isFinite(amount) ? amount : 0;
  const fd = typeof fractionDigits === "number" ? fractionDigits : 2;
  return `${formatNumber(n, fd)}%`;
}

export function toISODate(date) {
  const d = date instanceof Date ? date : new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

