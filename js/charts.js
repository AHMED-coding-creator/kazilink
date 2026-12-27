/**
 * KaziLink — Offline-First Inline SVG Charts
 */

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
window.escapeHtml = escapeHtml;

window.KaziCharts = {
  renderCategoryBars(jobs) {
    const counts = {};
    jobs.forEach((j) => {
      counts[j.category] = (counts[j.category] || 0) + 1;
    });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    if (!sorted.length) return '<p class="empty-muted">No jobs posted yet.</p>';
    const maxVal = Math.max(...sorted.map((x) => x[1]), 1);

    return `
      <div class="hbar-list">
        ${sorted.map(([cat, count]) => `
          <div class="hbar-item">
            <div class="hbar-meta">
              <span class="hbar-name">${escapeHtml(cat)}</span>
              <span class="hbar-val">${count} job${count > 1 ? 's' : ''}</span>
            </div>
            <div class="hbar-track">
              <div class="hbar-fill" style="width:${Math.round((count / maxVal) * 100)}%"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderStatusDonut(jobs) {
    const counts = { Open: 0, Assigned: 0, Completed: 0 };
    jobs.forEach((j) => {
      if (counts[j.status] !== undefined) counts[j.status] += 1;
    });
    const total = Math.max(1, Object.values(counts).reduce((a, b) => a + b, 0));
    const colors = { Open: '#2563EB', Assigned: '#D97706', Completed: '#059669' };
    const radius = 52;
    const circ = 2 * Math.PI * radius;
    let offset = 0;

    const slices = Object.entries(counts).map(([label, val]) => {
      const dash = (val / total) * circ;
      const el = `<circle r="${radius}" cx="70" cy="70" fill="transparent" stroke="${colors[label]}" stroke-width="20" stroke-dasharray="${dash} ${circ}" stroke-dashoffset="${-offset}" transform="rotate(-90 70 70)" />`;
      offset += dash;
      return el;
    }).join('');

    return `
      <div class="donut-wrap">
        <svg viewBox="0 0 140 140" class="donut-svg" role="img" aria-label="Job status distribution">
          <circle r="${radius}" cx="70" cy="70" fill="transparent" stroke="#E2E8F0" stroke-width="20" />
          ${slices}
          <text x="70" y="67" text-anchor="middle" font-size="11" fill="#64748B">Jobs</text>
          <text x="70" y="85" text-anchor="middle" font-size="18" font-weight="800" fill="#0F172A">${jobs.length}</text>
        </svg>
        <div class="donut-legend">
          ${Object.entries(counts).map(([label, val]) => `
            <div class="donut-legend-row">
              <span><i class="legend-dot" style="background:${colors[label]}"></i> ${label}</span>
              <strong>${val}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderAreaChart(jobs) {
    const counts = {};
    jobs.forEach((j) => {
      counts[j.location] = (counts[j.location] || 0) + 1;
    });
    const list = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const maxVal = Math.max(...list.map((x) => x[1]), 1);
    const width = 440;
    const height = 190;
    const padL = 24;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const colW = plotW / Math.max(1, list.length);

    return `
      <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Jobs by Zanzibar area">
        <line x1="${padL}" y1="${padT + plotH}" x2="${width - padR}" y2="${padT + plotH}" stroke="#CBD5E1" />
        ${list.map(([area, count], idx) => {
          const h = (count / maxVal) * (plotH - 12);
          const x = padL + idx * colW + colW / 2;
          const barW = 36;
          return `
            <g>
              <rect x="${x - barW / 2}" y="${padT + plotH - h}" width="${barW}" height="${Math.max(4, h)}" rx="6" fill="#2563EB" opacity="0.9"></rect>
              <text x="${x}" y="${padT + plotH - h - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">${count}</text>
              <text x="${x}" y="${height - 12}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">${escapeHtml(area.slice(0, 10))}</text>
            </g>
          `;
        }).join('')}
      </svg>
    `;
  }
};
