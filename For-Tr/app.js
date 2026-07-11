const BOOTHS = [
  { id: 1, name: 'ซ่องที่ 1', dot: 'dot1', score: 's1', btn: 'b1', logBadge: 'lb1' },
  { id: 2, name: 'ซ่องที่ 2', dot: 'dot2', score: 's2', btn: 'b2', logBadge: 'lb2' },
  { id: 3, name: 'ซ่องที่ 3', dot: 'dot3', score: 's3', btn: 'b3', logBadge: 'lb3' },
];

let scores = [0, 0, 0];
let logs = [];

function getDateStr() {
  const d = new Date();
  return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });
}
function getTimeStr() {
  const d = new Date();
  return d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function renderBooths() {
  const c = document.getElementById('booths-container');
  c.innerHTML = BOOTHS.map((b, i) => `
    <div class="booth-card">
      <div class="booth-header">
        <div class="booth-num">ช่องที่ ${b.id}</div>
        <div class="booth-name-row">
          <span class="booth-dot ${b.dot}"></span>
          <span class="booth-name">${b.name}</span>
        </div>
      </div>
      <div class="booth-body">
        <div class="score-display ${b.score}" id="score-${i}">${scores[i]}</div>
        <div class="score-label">แต้มสะสม</div>
        <button class="btn-add ${b.btn}" onclick="addPoint(${i})">+ เพิ่มแต้ม</button>
      </div>
    </div>
  `).join('');
}

function renderSummary() {
  const r = document.getElementById('summary-row');
  r.innerHTML = BOOTHS.map((b, i) => `
    <div class="sum-card">
      <div class="sum-val ${b.score}">${scores[i]}</div>
      <div class="sum-lbl">${b.name}</div>
    </div>
  `).join('');
}

function renderLog() {
  const l = document.getElementById('log-list');
  if (logs.length === 0) {
    l.innerHTML = '<div class="empty-log">ยังไม่มีการกดแต้ม</div>';
    return;
  }
  l.innerHTML = [...logs].reverse().map(entry => `
    <div class="log-item">
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="log-badge ${BOOTHS[entry.booth].logBadge}">${BOOTHS[entry.booth].name}</span>
        <span>แต้มที่ ${entry.score}</span>
      </div>
      <span class="log-time">${entry.time}</span>
    </div>
  `).join('');
}

function addPoint(idx) {
  scores[idx]++;
  logs.push({ booth: idx, score: scores[idx], time: getTimeStr() });
  document.getElementById(`score-${idx}`).textContent = scores[idx];
  renderSummary();
  renderLog();
  const el = document.getElementById(`score-${idx}`);
  el.style.transform = 'scale(1.25)';
  setTimeout(() => { el.style.transition = 'transform 0.2s'; el.style.transform = 'scale(1)'; }, 100);
}

function resetAll() {
  if (!confirm('ยืนยันการรีเซ็ตแต้มทั้งหมด?')) return;
  scores = [0, 0, 0];
  logs = [];
  renderBooths();
  renderSummary();
  renderLog();
}

document.getElementById('date-label').textContent = getDateStr();
renderBooths();
renderSummary();
renderLog();