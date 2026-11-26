// Number formatting helpers — one job: present figures the way a statistics
// site does, with units kept next to the number, never inside it.

export function fmt(n, decimals = 1) {
  return Number(n).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtInt(n) {
  return Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export function pct(n) {
  return `${fmt(n, 1)}%`;
}

export function dollars(n) {
  return `$${fmt(n, 2)}tn`;
}

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
