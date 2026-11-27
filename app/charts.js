export function discountBar(deal) {
  // Constrain the visual meter to its track even if future input is out of range.
  const pct = Math.max(0, Math.min(100, deal.discount));
  return '<div class="bar" role="img" aria-label="' + pct + '% discount"><span style="width:' + pct + '%"></span></div>';
}
export function verdictSummary(deals) {
  const counts = deals.reduce((acc, deal) => { acc[deal.verdict] = (acc[deal.verdict] || 0) + 1; return acc; }, {});
  const order = ["NEW LOW", "STRONG DEAL", "ROUTINE SALE", "INFLATED"];
  // Keep the printed summary order consistent as the deal list is filtered.
  return '<div class="verdict-chart" role="group" aria-label="Verdict counts among matching deals">' + order.filter(k => counts[k]).map(k => '<div><b>' + counts[k] + '</b><span class="dot dot-' + k.toLowerCase().replace(" ","-") + '"></span><small>' + k + '</small></div>').join("") + '</div>';
}
