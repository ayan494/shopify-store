export function money(n: number): string {
  return '$' + n.toFixed(2);
}

export function starsSVG(rating: number): string {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return `<span class="stars">
    <svg class="icon icon-filled stars-base" viewBox="0 0 120 24"><use href="#stars-row" x="0"/></svg>
    <span class="stars-fill" style="width:${pct}%">
      <svg class="icon icon-filled" viewBox="0 0 120 24"><use href="#stars-row" x="0"/></svg>
    </span>
  </span>`;
}
