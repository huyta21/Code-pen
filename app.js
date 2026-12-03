/* ==========================================================================
   LiveBench — Core Workbench Engine (Editor, Hot-Sync Live Server & Console)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY_STATE = 'livebench_workspace_v1';
  const STORAGE_KEY_SNAPSHOTS = 'livebench_snapshots_v1';
  const STORAGE_KEY_LIVE_HTML = 'livebench_live_html_v1';
  const CHANNEL_NAME = 'livebench_live_channel_v1';

  const CDN_CATALOG = {
    tailwind: {
      head: '<script src="https://cdn.tailwindcss.com"><\/script>'
    },
    bootstrap: {
      head:
        '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />\n' +
        '<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>'
    },
    lucide: {
      head: '<script src="https://unpkg.com/lucide@latest"><\/script>'
    },
    gsap: {
      head: '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"><\/script>'
    },
    alpine: {
      head: '<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.3/dist/cdn.min.js"><\/script>'
    }
  };

  /* ------------------------------------------------------------------------
     Starter Templates (Grounded, useful, non-cliché feature sandboxes)
     ------------------------------------------------------------------------ */
  const TEMPLATES = {
    interactive: {
      label: 'Thẻ tương tác & Biến CSS',
      html: `<main class="demo-shell">
  <div class="card" id="featureCard">
    <div class="card-header">
      <span class="status-pill" id="statusPill">Đang hoạt động</span>
      <span class="counter-readout" id="clickReadout">0 lần nhấn</span>
    </div>

    <h1>Kiểm tra nhanh giao diện &amp; sự kiện JS</h1>
    <p>
      Sửa thử màu sắc bên tab <strong>style.css</strong> — khung xem sẽ cập nhật
      ngay lập tức mà không làm mất số đếm hiện tại (giống hệt Live Server).
    </p>

    <div class="controls">
      <button type="button" class="btn-action" id="btnIncrement">Tăng bộ đếm</button>
      <button type="button" class="btn-outline" id="btnCycleAccent">Đổi tông màu</button>
    </div>
  </div>
</main>`,
      css: `:root {
  --card-accent: #2563eb;
  --surface: #ffffff;
  --ink: #172030;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  background: #f3f6fb;
  color: var(--ink);
}

.demo-shell {
  width: 100%;
  max-width: 480px;
}

.card {
  background: var(--surface);
  border: 1px solid #dce3ef;
  border-top: 4px solid var(--card-accent);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 12px 28px rgba(23, 32, 48, 0.06);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  font-size: 13px;
}

.status-pill {
  padding: 4px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  color: var(--card-accent);
  font-weight: 600;
}

.counter-readout {
  font-family: ui-monospace, monospace;
  color: #5b677a;
}

h1 {
  margin: 0 0 10px;
  font-size: 21px;
  line-height: 1.3;
}

p {
  margin: 0 0 20px;
  font-size: 14.5px;
  line-height: 1.6;
  color: #4a5568;
}

.controls {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

button {
  cursor: pointer;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  padding: 9px 16px;
  border-radius: 8px;
  transition: transform 0.1s ease, opacity 0.15s ease;
}

button:active {
  transform: scale(0.98);
}

.btn-action {
  background: var(--card-accent);
  color: #ffffff;
  border: none;
}

.btn-outline {
  background: transparent;
  color: var(--ink);
  border: 1px solid #cbd5e1;
}`,
      js: `const accents = ['#2563eb', '#0d9488', '#d97706', '#dc2626', '#7c3aed'];
let count = 0;
let accentIndex = 0;

const btnIncrement = document.getElementById('btnIncrement');
const btnCycleAccent = document.getElementById('btnCycleAccent');
const clickReadout = document.getElementById('clickReadout');

btnIncrement.addEventListener('click', () => {
  count += 1;
  clickReadout.textContent = count + ' lần nhấn';
  console.log('Đã tăng bộ đếm lên:', count);
});

btnCycleAccent.addEventListener('click', () => {
  accentIndex = (accentIndex + 1) % accents.length;
  const nextColor = accents[accentIndex];
  document.documentElement.style.setProperty('--card-accent', nextColor);
  console.log('Đổi biến --card-accent sang:', nextColor);
});

console.log('Trang thử nghiệm đã sẵn sàng.');`
    },

    grid: {
      label: 'Bố cục Bento CSS Grid',
      html: `<section class="bento-grid">
  <article class="tile tile-wide">
    <h2>Khung chính co giãn theo CSS Grid</h2>
    <p>Thử bấm các nút kích thước 1280 / 768 / 390 ở thanh trên để kiểm tra điểm gãy (breakpoint).</p>
  </article>
  <article class="tile">
    <span class="metric">99.4%</span>
    <span class="caption">Độ ổn định khung</span>
  </article>
  <article class="tile">
    <span class="metric">14ms</span>
    <span class="caption">Độ trễ phản hồi</span>
  </article>
  <article class="tile tile-wide">
    <div class="bar-track"><div class="bar-fill" id="barFill"></div></div>
    <button id="btnRandomize">Đổi tỷ lệ thanh tiến độ</button>
  </article>
</section>`,
      css: `* { box-sizing: border-box; }
body {
  margin: 0;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #eef2f6;
  color: #1a2433;
}
.bento-grid {
  max-width: 760px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px;
}
.tile {
  background: #fff;
  border: 1px solid #d7e0ec;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}
@media (min-width: 620px) {
  .tile-wide { grid-column: span 2; }
}
h2 { margin: 0; font-size: 18px; }
p { margin: 0; color: #526075; font-size: 14px; line-height: 1.5; }
.metric { font-size: 28px; font-weight: 700; color: #1d63c2; }
.caption { font-size: 13px; color: #64748b; }
.bar-track {
  height: 10px;
  background: #e2e8f0;
  border-radius: 99px;
  overflow: hidden;
}
.bar-fill {
  width: 68%;
  height: 100%;
  background: #1d63c2;
  transition: width 0.35s ease;
}
button {
  align-self: flex-start;
  padding: 8px 14px;
  border-radius: 7px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  cursor: pointer;
  font-weight: 600;
}`,
      js: `const bar = document.getElementById('barFill');
document.getElementById('btnRandomize').addEventListener('click', () => {
  const pct = Math.floor(Math.random() * 80) + 15;
  bar.style.width = pct + '%';
  console.log('Tỷ lệ mới:', pct + '%');
});`
    },

    fetch: {
      label: 'Thử nghiệm Async / Fetch dữ liệu',
      html: `<div class="wrap">
  <div class="toolbar">
    <input id="searchBox" type="search" placeholder="Lọc theo tên người dùng..." />
    <button id="btnReloadUsers">Tải lại API</button>
  </div>
  <ul id="userList" class="list"></ul>
</div>`,
      css: `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #f7f9fc; color: #1e293b; }
.wrap { max-width: 540px; margin: 0 auto; }
.toolbar { display: flex; gap: 8px; margin-bottom: 14px; }
input {
  flex: 1; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px;
}
button {
  padding: 9px 14px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer;
}
.list { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
.item {
  padding: 12px 14px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
  display: flex; justify-content: space-between; align-items: center;
}
.email { font-size: 13px; color: #64748b; }`,
      js: `let users = [];
const listEl = document.getElementById('userList');
const searchBox = document.getElementById('searchBox');

function render(items) {
  listEl.innerHTML = items.map(u => \`
    <li class="item">
      <strong>\${u.name}</strong>
      <span class="email">\${u.email}</span>
    </li>
  \`).join('');
}

async function loadUsers() {
  listEl.innerHTML = '<li class="item">Đang tải dữ liệu...</li>';
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    users = await res.json();
    console.log('Đã nhận', users.length, 'bản ghi từ API');
    render(users);
  } catch (err) {
    console.error('Không thể gọi API ngoài (có thể đang ngoại tuyến):', err.message);
    users = [
      { name: 'Nguyễn Minh Khôi', email: 'khoi@example.vn' },
      { name: 'Trần Thanh Hà', email: 'ha.tran@example.vn' },
      { name: 'Lê Hoàng Nam', email: 'nam.le@example.vn' }
    ];
    render(users);
  }
}

searchBox.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  render(users.filter(u => u.name.toLowerCase().includes(q)));
});

document.getElementById('btnReloadUsers').addEventListener('click', loadUsers);
loadUsers();`
    },

    canvas: {
      label: 'Hạt chuyển động HTML5 Canvas',
      html: `<canvas id="stage"></canvas>
<div class="hint">Di chuột trên màn hình để tương tác với các hạt</div>`,
      css: `html, body { margin: 0; height: 100%; overflow: hidden; background: #0f172a; }
canvas { display: block; width: 100%; height: 100%; }
.hint {
  position: fixed; left: 16px; bottom: 16px;
  color: #94a3b8; font: 13px system-ui, sans-serif;
  pointer-events: none;
}`,
      js: `const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
let w, h;
const pointer = { x: -999, y: -999 };

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});

const dots = Array.from({ length: 55 }, () => ({
  x: Math.random() * w,
  y: Math.random() * h,
  vx: (Math.random() - 0.5) * 1.2,
  vy: (Math.random() - 0.5) * 1.2,
  r: Math.random() * 2.5 + 1.5
}));

function tick() {
  ctx.clearRect(0, 0, w, h);
  for (const d of dots) {
    d.x += d.vx;
    d.y += d.vy;
    if (d.x < 0 || d.x > w) d.vx *= -1;
    if (d.y < 0 || d.y > h) d.vy *= -1;

    const dist = Math.hypot(d.x - pointer.x, d.y - pointer.y);
    if (dist < 130) {
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.strokeStyle = \`rgba(82, 148, 226, \${1 - dist / 130})\`;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = '#7cc0f5';
    ctx.fill();
  }
  requestAnimationFrame(tick);
}
tick();
console.log('Đã khởi tạo 55 hạt trên Canvas.');`
    },

    blank: {
      label: 'Trang trắng tinh',
      html: `<div class="app">\n  <h1>Xin chào</h1>\n</div>`,
      css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n}`,
      js: `console.log('Sẵn sàng kiểm tra code mới!');`
    }
  };

  /* ------------------------------------------------------------------------
     Check if running as Standalone Pop-out Live Server Tab (?preview=live)
     ------------------------------------------------------------------------ */
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('preview') === 'live') {
    initStandaloneLiveTab();
    return;
  }

  function initStandaloneLiveTab() {
    const appEl = document.getElementById('workbenchApp');
    const stageEl = document.getElementById('standaloneStage');
    const frameEl = document.getElementById('standaloneFrame');
    const badgeEl = document.getElementById('standaloneBadge');

    appEl.hidden = true;
    stageEl.hidden = false;
    document.title = 'Live Server — Xem trực tiếp | LiveBench';

    let fadeTimer = null;
    function flashBadge(label) {
      if (label) {
        badgeEl.querySelector('span:last-child').textContent = label;
      }
      badgeEl.style.opacity = '1';
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => {
        badgeEl.style.opacity = '0.28';
      }, 2200);
    }

    function applyFullHtml(html) {
      if (!html) return;
      frameEl.srcdoc = html;
      flashBadge('Live Server đã đồng bộ');
    }

    function applyCssPatch(cssText) {
      try {
        if (frameEl.contentWindow) {
          frameEl.contentWindow.postMessage({ target: 'livebench-css-patch', css: cssText }, '*');
          flashBadge('Đã cập nhật nóng CSS');
          return;
        }
      } catch (_) {}
      const cached = localStorage.getItem(STORAGE_KEY_LIVE_HTML);
      if (cached) applyFullHtml(cached);
    }

    let initialLoaded = false;
    try {
      const initialHtml = localStorage.getItem(STORAGE_KEY_LIVE_HTML);
      if (initialHtml) {
        applyFullHtml(initialHtml);
        initialLoaded = true;
      }
    } catch (_) {}

    if (!initialLoaded) {
      frameEl.srcdoc =
        '<body style="font-family:sans-serif;padding:32px;color:#334155">Đang đồng bộ dữ liệu từ cửa sổ LiveBench...</body>';
    }

    // Direct postMessage sync with opener window (works reliably even on file://)
    window.addEventListener('message', (ev) => {
      const data = ev.data || {};
      if (data.source !== 'livebench-host') return;
      if (data.type === 'css-patch') {
        applyCssPatch(data.css);
      } else if (data.type === 'full-reload') {
        applyFullHtml(data.html);
      }
    });

    if (window.opener && !window.opener.closed) {
      try {
        window.opener.postMessage({ source: 'livebench-standalone-ready' }, '*');
      } catch (_) {}
    }

    if ('BroadcastChannel' in window) {
      try {
        const channel = new BroadcastChannel(CHANNEL_NAME);
        channel.addEventListener('message', (ev) => {
          const data = ev.data || {};
          if (data.type === 'css-patch') {
            applyCssPatch(data.css);
          } else if (data.type === 'full-reload') {
            applyFullHtml(data.html);
          }
        });
      } catch (_) {}
    }

    window.addEventListener('storage', (ev) => {
      if (ev.key === STORAGE_KEY_LIVE_HTML && ev.newValue) {
        applyFullHtml(ev.newValue);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Main Workbench Application State
     ------------------------------------------------------------------------ */
  const state = {
    sourceMode: 'split', // 'split' | 'single'
    activeTab: 'html', // 'html' | 'css' | 'js'
    editorViewMode: 'tabbed', // 'tabbed' | 'stacked'
    direction: 'horizontal', // 'horizontal' | 'vertical'
    editorRatio: 48, // percentage
    autoRun: true,
    viewportPreset: 'fluid', // 'fluid' | '1280' | '768' | '390'
    matTone: 'daylight', // 'daylight' | 'dark' | 'checker'
    consoleOpen: true,
    cdns: [],
    customHead: '',
    code: {
      html: TEMPLATES.interactive.html,
      css: TEMPLATES.interactive.css,
      js: TEMPLATES.interactive.js,
      single: ''
    }
  };

  let lastRenderedSignature = null;
  let iframeBridgeReady = false;
  let debounceTimer = null;
  let saveTimer = null;
  let logCounter = 0;
  let errorCounter = 0;
  let pendingExtractRaw = null;
  let livePopupWin = null;

  let liveChannel = null;
  try {
    if ('BroadcastChannel' in window) {
      liveChannel = new BroadcastChannel(CHANNEL_NAME);
    }
  } catch (_) {}

  function broadcastToLiveTabs(payload) {
    if (liveChannel) {
      try {
        liveChannel.postMessage(payload);
      } catch (_) {}
    }
    if (livePopupWin && !livePopupWin.closed) {
      try {
        livePopupWin.postMessage(Object.assign({ source: 'livebench-host' }, payload), '*');
      } catch (_) {}
    }
  }

  /* ------------------------------------------------------------------------
     DOM Elements
     ------------------------------------------------------------------------ */
  const els = {
    workspace: document.getElementById('workspace'),
    codeChamber: document.getElementById('codeChamber'),
    editorsDeck: document.getElementById('editorsDeck'),
    splitFileTabs: document.getElementById('splitFileTabs'),
    singleFileTabs: document.getElementById('singleFileTabs'),
    btnModeSplit: document.getElementById('btnModeSplit'),
    btnModeSingle: document.getElementById('btnModeSingle'),
    btnStackEditors: document.getElementById('btnStackEditors'),
    btnFormatIndent: document.getElementById('btnFormatIndent'),
    btnCopyCode: document.getElementById('btnCopyCode'),
    btnClearCode: document.getElementById('btnClearCode'),

    smartExtractBanner: document.getElementById('smartExtractBanner'),
    btnAcceptExtract: document.getElementById('btnAcceptExtract'),
    btnSwitchSingleFromBanner: document.getElementById('btnSwitchSingleFromBanner'),
    btnDismissExtract: document.getElementById('btnDismissExtract'),

    btnTemplates: document.getElementById('btnTemplates'),
    menuTemplates: document.getElementById('menuTemplates'),
    savedSnapshotsList: document.getElementById('savedSnapshotsList'),
    btnSaveSnapshot: document.getElementById('btnSaveSnapshot'),

    btnLibraries: document.getElementById('btnLibraries'),
    menuLibraries: document.getElementById('menuLibraries'),
    cdnCountBadge: document.getElementById('cdnCountBadge'),
    customHeadInput: document.getElementById('customHeadInput'),

    toggleAutoRun: document.getElementById('toggleAutoRun'),
    livePulseDot: document.getElementById('livePulseDot'),
    liveStatusText: document.getElementById('liveStatusText'),
    btnRunNow: document.getElementById('btnRunNow'),
    btnToggleDirection: document.getElementById('btnToggleDirection'),
    layoutSplitLine: document.getElementById('layoutSplitLine'),
    btnOpenLiveTab: document.getElementById('btnOpenLiveTab'),
    btnDownloadHtml: document.getElementById('btnDownloadHtml'),

    mainSplitter: document.getElementById('mainSplitter'),
    previewStage: document.getElementById('previewStage'),
    draftingMat: document.getElementById('draftingMat'),
    viewportSheet: document.getElementById('viewportSheet'),
    previewFrame: document.getElementById('previewFrame'),
    iframeDragShield: document.getElementById('iframeDragShield'),
    viewportSizeReadout: document.getElementById('viewportSizeReadout'),
    renderTimingBadge: document.getElementById('renderTimingBadge'),
    btnBackdropTone: document.getElementById('btnBackdropTone'),
    btnReloadIframe: document.getElementById('btnReloadIframe'),
    btnMaximizePreview: document.getElementById('btnMaximizePreview'),

    consoleDrawer: document.getElementById('consoleDrawer'),
    btnToggleConsole: document.getElementById('btnToggleConsole'),
    consoleLogCount: document.getElementById('consoleLogCount'),
    consoleErrorBadge: document.getElementById('consoleErrorBadge'),
    btnClearConsole: document.getElementById('btnClearConsole'),
    consoleLogs: document.getElementById('consoleLogs'),
    consoleReplForm: document.getElementById('consoleReplForm'),
    consoleReplInput: document.getElementById('consoleReplInput'),
    autoSaveHint: document.getElementById('autoSaveHint'),

    saveModal: document.getElementById('saveModal'),
    saveSnapshotForm: document.getElementById('saveSnapshotForm'),
    snapshotNameInput: document.getElementById('snapshotNameInput'),
    btnCancelModal: document.getElementById('btnCancelModal'),
    toastNotice: document.getElementById('toastNotice')
  };

  /* ------------------------------------------------------------------------
     Load Persisted State
     ------------------------------------------------------------------------ */
  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_STATE);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.sourceMode === 'split' || parsed.sourceMode === 'single') {
          state.sourceMode = parsed.sourceMode;
        }
        if (['html', 'css', 'js'].includes(parsed.activeTab)) {
          state.activeTab = parsed.activeTab;
        }
        if (['tabbed', 'stacked'].includes(parsed.editorViewMode)) {
          state.editorViewMode = parsed.editorViewMode;
        }
        if (['horizontal', 'vertical'].includes(parsed.direction)) {
          state.direction = parsed.direction;
        }
        if (typeof parsed.editorRatio === 'number' && parsed.editorRatio >= 18 && parsed.editorRatio <= 82) {
          state.editorRatio = parsed.editorRatio;
        }
        if (typeof parsed.autoRun === 'boolean') {
          state.autoRun = parsed.autoRun;
        }
        if (['fluid', '1280', '768', '390'].includes(parsed.viewportPreset)) {
          state.viewportPreset = parsed.viewportPreset;
        }
        if (['daylight', 'dark', 'checker'].includes(parsed.matTone)) {
          state.matTone = parsed.matTone;
        }
        if (typeof parsed.consoleOpen === 'boolean') {
          state.consoleOpen = parsed.consoleOpen;
        }
        if (Array.isArray(parsed.cdns)) {
          state.cdns = parsed.cdns.filter((k) => Boolean(CDN_CATALOG[k]));
        }
        if (typeof parsed.customHead === 'string') {
          state.customHead = parsed.customHead;
        }
        if (parsed.code && typeof parsed.code === 'object') {
          state.code.html = typeof parsed.code.html === 'string' ? parsed.code.html : state.code.html;
          state.code.css = typeof parsed.code.css === 'string' ? parsed.code.css : state.code.css;
          state.code.js = typeof parsed.code.js === 'string' ? parsed.code.js : state.code.js;
          state.code.single = typeof parsed.code.single === 'string' ? parsed.code.single : '';
        }
      }
    } catch (_) {
      // Ignore malformed storage
    }
  }

  function schedulePersist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        els.autoSaveHint.textContent = `Đã lưu ${hh}:${mm}`;
      } catch (_) {
        // Storage quota full or blocked
      }
    }, 350);
  }

  /* ------------------------------------------------------------------------
     Editor Initialization (CodeMirror 5 + Graceful Offline Textarea Fallback)
     ------------------------------------------------------------------------ */
  const editors = {};

  function createEditorInstance(key, textareaId, modeName) {
    const textarea = document.getElementById(textareaId);
    const hasCM = typeof window.CodeMirror === 'function';

    if (hasCM) {
      const cm = window.CodeMirror.fromTextArea(textarea, {
        mode: modeName,
        lineNumbers: true,
        lineWrapping: true,
        tabSize: 2,
        indentUnit: 2,
        indentWithTabs: false,
        autoCloseTags: true,
        autoCloseBrackets: true,
        styleActiveLine: true,
        extraKeys: {
          'Ctrl-Enter': () => triggerRun(true),
          'Cmd-Enter': () => triggerRun(true),
          'Ctrl-S': (cmInstance) => {
            triggerRun(true);
            showToast('Đã lưu và chạy lại khung xem');
            return false;
          },
          'Cmd-S': () => {
            triggerRun(true);
            showToast('Đã lưu và chạy lại khung xem');
            return false;
          },
          'Ctrl-/': 'toggleComment',
          'Cmd-/': 'toggleComment',
          Tab: (cmInstance) => {
            if (cmInstance.somethingSelected()) {
              cmInstance.indentSelection('add');
            } else {
              cmInstance.replaceSelection('  ', 'end');
            }
          },
          'Shift-Tab': (cmInstance) => {
            cmInstance.indentSelection('subtract');
          }
        }
      });

      cm.setValue(state.code[key] || '');

      cm.on('focus', () => {
        if (['html', 'css', 'js'].includes(key) && state.activeTab !== key) {
          state.activeTab = key;
          document.querySelectorAll('#splitFileTabs .file-tab').forEach((btn) => {
            const active = btn.dataset.tab === key;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
          });
        }
      });

      cm.on('change', (_, changeObj) => {
        const val = cm.getValue();
        if (state.code[key] === val) return;
        state.code[key] = val;

        if (key === 'html' && state.sourceMode === 'split' && changeObj && changeObj.origin === 'paste') {
          checkSmartHtmlExtract(val);
        }

        onCodeEdited(key);
      });

      return {
        getValue: () => cm.getValue(),
        setValue: (v) => {
          if (cm.getValue() !== v) cm.setValue(v);
        },
        refresh: () => setTimeout(() => cm.refresh(), 10),
        focus: () => cm.focus(),
        rawCM: cm
      };
    }

    // Fallback enhanced <textarea> if offline
    textarea.value = state.code[key] || '';
    textarea.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        triggerRun(true);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        triggerRun(true);
        showToast('Đã lưu và chạy lại khung xem');
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.substring(0, start) + '  ' + textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        state.code[key] = textarea.value;
        onCodeEdited(key);
      }
    });

    textarea.addEventListener('paste', () => {
      if (key === 'html' && state.sourceMode === 'split') {
        setTimeout(() => checkSmartHtmlExtract(textarea.value), 30);
      }
    });

    textarea.addEventListener('focus', () => {
      if (['html', 'css', 'js'].includes(key) && state.activeTab !== key) {
        state.activeTab = key;
        document.querySelectorAll('#splitFileTabs .file-tab').forEach((btn) => {
          const active = btn.dataset.tab === key;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });
      }
    });

    textarea.addEventListener('input', () => {
      state.code[key] = textarea.value;
      onCodeEdited(key);
    });

    return {
      getValue: () => textarea.value,
      setValue: (v) => {
        textarea.value = v;
      },
      refresh: () => {},
      focus: () => textarea.focus(),
      rawCM: null
    };
  }

  function refreshVisibleEditors() {
    Object.values(editors).forEach((ed) => ed.refresh());
  }

  /* ------------------------------------------------------------------------
     Smart Paste Detection (Full HTML pasted into Split HTML tab)
     ------------------------------------------------------------------------ */
  function checkSmartHtmlExtract(htmlText) {
    const hasEmbeddedStyle = /<style[\s>][\s\S]*?<\/style>/i.test(htmlText);
    const hasEmbeddedScript = /<script(?![^>]*\bsrc=)[\s>][\s\S]*?<\/script>/i.test(htmlText);
    if (hasEmbeddedStyle || hasEmbeddedScript) {
      pendingExtractRaw = htmlText;
      els.smartExtractBanner.hidden = false;
    }
  }

  function performSmartExtract(rawHtml) {
    let working = rawHtml;
    const extractedCss = [];
    const extractedJs = [];
    const extractedExternalHead = [];

    // Pull <style>...</style>
    working = working.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (_, cssInner) => {
      if (cssInner.trim()) extractedCss.push(cssInner.trim());
      return '';
    });

    // Pull external <link rel="stylesheet"...> and <script src="...">
    working = working.replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, (tag) => {
      extractedExternalHead.push(tag.trim());
      return '';
    });

    working = working.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (fullTag, attrs, jsInner) => {
      if (/\bsrc\s*=/i.test(attrs)) {
        extractedExternalHead.push(fullTag.trim());
      } else if (jsInner.trim()) {
        extractedJs.push(jsInner.trim());
      }
      return '';
    });

    // Extract inner <body> if full document
    const bodyMatch = working.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    const cleanBody = (bodyMatch ? bodyMatch[1] : working)
      .replace(/<!doctype[^>]*>/gi, '')
      .replace(/<\/?(html|head|meta|title)[^>]*>/gi, '')
      .trim();

    state.code.html = cleanBody;
    editors.html.setValue(cleanBody);

    if (extractedCss.length > 0) {
      state.code.css = extractedCss.join('\n\n');
      editors.css.setValue(state.code.css);
    }

    if (extractedJs.length > 0) {
      state.code.js = extractedJs.join('\n\n');
      editors.js.setValue(state.code.js);
    }

    if (extractedExternalHead.length > 0) {
      const mergedHead = [state.customHead.trim(), ...extractedExternalHead].filter(Boolean).join('\n');
      state.customHead = mergedHead;
      els.customHeadInput.value = mergedHead;
      updateCdnBadge();
    }

    els.smartExtractBanner.hidden = true;
    pendingExtractRaw = null;
    triggerRun(true);
    showToast('Đã tách tự động sang 3 tab HTML, CSS và JS');
  }

  /* ------------------------------------------------------------------------
     Compile Document & Console Bridge Injection
     ------------------------------------------------------------------------ */
  function buildConsoleBridgeScript() {
    return `<script id="__livebench_bridge">
(function(){
  function formatVal(v) {
    if (v === undefined) return 'undefined';
    if (v === null) return 'null';
    if (typeof v === 'string') return v;
    if (v instanceof Error) return v.stack || (v.name + ': ' + v.message);
    if (v instanceof Element) return '<' + v.tagName.toLowerCase() + (v.id ? '#' + v.id : '') + '>';
    try {
      return JSON.stringify(v, null, 2);
    } catch (_) {
      return String(v);
    }
  }

  function send(level, args) {
    try {
      window.parent.postMessage({
        source: 'livebench-preview',
        level: level,
        text: Array.prototype.map.call(args, formatVal).join(' ')
      }, '*');
    } catch (_) {}
  }

  ['log', 'info', 'warn', 'error'].forEach(function(method) {
    var orig = console[method] && console[method].bind(console);
    console[method] = function() {
      send(method, arguments);
      if (orig) orig.apply(console, arguments);
    };
  });

  console.clear = function() {
    try {
      window.parent.postMessage({ source: 'livebench-preview', level: 'clear' }, '*');
    } catch (_) {}
  };

  window.addEventListener('error', function(ev) {
    var loc = ev.lineno ? ' (dòng ' + ev.lineno + ')' : '';
    send('error', ['Lỗi JS' + loc + ': ' + ev.message]);
  });

  window.addEventListener('unhandledrejection', function(ev) {
    var reason = ev.reason instanceof Error ? ev.reason.message : String(ev.reason);
    send('error', ['Promise chưa bắt lỗi: ' + reason]);
  });

  window.addEventListener('message', function(ev) {
    if (!ev.data) return;
    if (ev.data.target === 'livebench-css-patch') {
      var st = document.getElementById('__livebench_style');
      if (st) st.textContent = ev.data.css;
      return;
    }
    if (ev.data.target !== 'livebench-repl') return;
    try {
      var out = window.eval(ev.data.expr);
      send('result', ['← ' + formatVal(out)]);
    } catch (err) {
      send('error', [err.message || String(err)]);
    }
  });

  try {
    window.parent.postMessage({ source: 'livebench-preview', level: 'ready' }, '*');
  } catch (_) {}
})();
<\/script>`;
  }

  function buildExternalHeadTags() {
    const parts = [];
    for (const key of state.cdns) {
      if (CDN_CATALOG[key]) {
        parts.push(CDN_CATALOG[key].head);
      }
    }
    if (state.customHead && state.customHead.trim()) {
      parts.push(state.customHead.trim());
    }
    return parts.join('\n');
  }

  function buildCleanExportHtml() {
    const extraHead = buildExternalHeadTags();
    if (state.sourceMode === 'single') {
      const raw = state.code.single || '';
      if (!extraHead) return raw;
      if (/<\/head>/i.test(raw)) {
        return raw.replace(/<\/head>/i, extraHead + '\n</head>');
      }
      return extraHead + '\n' + raw;
    }

    const safeJs = (state.code.js || '').replace(/<\/script>/gi, '<\\/script>');
    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bản chạy thử — LiveBench</title>
${extraHead ? '  ' + extraHead + '\n' : ''}  <style>
${state.code.css || ''}
  </style>
</head>
<body>
${state.code.html || ''}
  <script>
${safeJs}
  <\/script>
</body>
</html>`;
  }

  function buildLivePreviewHtml() {
    const bridge = buildConsoleBridgeScript();
    const extraHead = buildExternalHeadTags();

    if (state.sourceMode === 'single') {
      const raw = state.code.single || '';
      const injectBlock = bridge + (extraHead ? '\n' + extraHead : '');
      if (/<head[^>]*>/i.test(raw)) {
        return raw.replace(/<head[^>]*>/i, (match) => match + '\n' + injectBlock);
      }
      return `<!DOCTYPE html><html><head><meta charset="UTF-8">${injectBlock}</head><body>${raw}</body></html>`;
    }

    const safeJs = (state.code.js || '').replace(/<\/script>/gi, '<\\/script>');
    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${bridge}
  ${extraHead}
  <style id="__livebench_style">
${state.code.css || ''}
  </style>
</head>
<body>
${state.code.html || ''}
  <script>
${safeJs}
//# sourceURL=script.js
  <\/script>
</body>
</html>`;
  }

  /* ------------------------------------------------------------------------
     Live Server Execution (CSS Hot-Inject + Full Render + Cross-Tab Sync)
     ------------------------------------------------------------------------ */
  function pulseLiveDot() {
    els.livePulseDot.classList.add('is-syncing');
    setTimeout(() => els.livePulseDot.classList.remove('is-syncing'), 220);
  }

  function onCodeEdited(changedKey) {
    schedulePersist();
    if (!state.autoRun) {
      els.renderTimingBadge.textContent = 'Chờ bấm Chạy ngay';
      return;
    }

    clearTimeout(debounceTimer);
    // CSS hot-reload can run faster (110ms) because it doesn't re-run JS
    const delay = changedKey === 'css' && state.sourceMode === 'split' ? 110 : 260;
    debounceTimer = setTimeout(() => {
      triggerRun(false, changedKey);
    }, delay);
  }

  function triggerRun(forceFullReload, changedKey) {
    const t0 = performance.now();
    const nonCssSignature = JSON.stringify({
      mode: state.sourceMode,
      html: state.sourceMode === 'split' ? state.code.html : state.code.single,
      js: state.sourceMode === 'split' ? state.code.js : '',
      cdns: state.cdns,
      head: state.customHead
    });

    // Try lossless CSS hot-update via postMessage (works on both http:// and file://)
    if (
      !forceFullReload &&
      iframeBridgeReady &&
      state.sourceMode === 'split' &&
      changedKey === 'css' &&
      lastRenderedSignature === nonCssSignature &&
      els.previewFrame.contentWindow
    ) {
      els.previewFrame.contentWindow.postMessage(
        { target: 'livebench-css-patch', css: state.code.css || '' },
        '*'
      );
      const fullHtmlForStorage = buildLivePreviewHtml();
      try {
        localStorage.setItem(STORAGE_KEY_LIVE_HTML, fullHtmlForStorage);
      } catch (_) {}
      broadcastToLiveTabs({ type: 'css-patch', css: state.code.css || '' });
      const dt = Math.max(1, Math.round(performance.now() - t0));
      els.renderTimingBadge.textContent = `CSS nóng • ${dt}ms`;
      pulseLiveDot();
      return;
    }

    // Full reload: reset console errors for clean run feedback
    iframeBridgeReady = false;
    clearConsoleLogs(true);
    const compiled = buildLivePreviewHtml();
    lastRenderedSignature = nonCssSignature;

    els.previewFrame.srcdoc = compiled;

    try {
      localStorage.setItem(STORAGE_KEY_LIVE_HTML, compiled);
    } catch (_) {}

    broadcastToLiveTabs({ type: 'full-reload', html: compiled });

    const dt = Math.max(1, Math.round(performance.now() - t0));
    els.renderTimingBadge.textContent = `Cập nhật • ${dt}ms`;
    pulseLiveDot();
  }

  /* ------------------------------------------------------------------------
     Console Log Receiver & Interactive JS REPL
     ------------------------------------------------------------------------ */
  function appendConsoleEntry(level, text) {
    const emptyHint = els.consoleLogs.querySelector('.console-empty');
    if (emptyHint) emptyHint.remove();

    logCounter += 1;
    els.consoleLogCount.textContent = String(logCounter);

    if (level === 'error') {
      errorCounter += 1;
      els.consoleErrorBadge.hidden = false;
      els.consoleErrorBadge.textContent = `${errorCounter} lỗi`;
    }

    const row = document.createElement('div');
    row.className = `log-entry log-${level}`;

    const now = new Date();
    const timeStr =
      String(now.getHours()).padStart(2, '0') +
      ':' +
      String(now.getMinutes()).padStart(2, '0') +
      ':' +
      String(now.getSeconds()).padStart(2, '0');

    const timeSpan = document.createElement('span');
    timeSpan.className = 'log-time';
    timeSpan.textContent = timeStr;

    const textSpan = document.createElement('span');
    textSpan.className = 'log-text';
    textSpan.textContent = text;

    row.appendChild(timeSpan);
    row.appendChild(textSpan);
    els.consoleLogs.appendChild(row);
    els.consoleLogs.scrollTop = els.consoleLogs.scrollHeight;
  }

  function clearConsoleLogs(silent) {
    logCounter = 0;
    errorCounter = 0;
    els.consoleLogCount.textContent = '0';
    els.consoleErrorBadge.hidden = true;
    els.consoleLogs.innerHTML = silent
      ? '<div class="console-empty">Chưa có log nào. Mọi lệnh <code>console.log()</code> hoặc lỗi JS sẽ hiện tại đây.</div>'
      : '<div class="console-empty">Đã xoá lịch sử bảng Console.</div>';
  }

  window.addEventListener('message', (ev) => {
    const data = ev.data;
    if (!data) return;
    if (data.source === 'livebench-standalone-ready') {
      broadcastToLiveTabs({ type: 'full-reload', html: buildLivePreviewHtml() });
      return;
    }
    if (data.source !== 'livebench-preview') return;
    if (data.level === 'ready') {
      iframeBridgeReady = true;
      return;
    }
    if (data.level === 'clear') {
      clearConsoleLogs(false);
      return;
    }
    appendConsoleEntry(data.level || 'log', data.text || '');
  });

  els.consoleReplForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const expr = els.consoleReplInput.value.trim();
    if (!expr) return;
    appendConsoleEntry('log', '> ' + expr);
    try {
      els.previewFrame.contentWindow.postMessage({ target: 'livebench-repl', expr }, '*');
    } catch (err) {
      appendConsoleEntry('error', err.message);
    }
    els.consoleReplInput.value = '';
  });

  /* ------------------------------------------------------------------------
     UI Mode Synchronization (Tabs, Stacked 3-Pane, Direction, Viewport)
     ------------------------------------------------------------------------ */
  function syncSourceModeUI() {
    const isSplit = state.sourceMode === 'split';
    els.btnModeSplit.classList.toggle('is-active', isSplit);
    els.btnModeSingle.classList.toggle('is-active', !isSplit);

    els.splitFileTabs.hidden = !isSplit;
    els.singleFileTabs.hidden = isSplit;
    els.btnStackEditors.hidden = !isSplit;

    const singleSlot = document.querySelector('[data-editor-slot="single"]');

    if (isSplit) {
      singleSlot.hidden = true;
      singleSlot.classList.remove('is-active');
      els.editorsDeck.setAttribute('data-view-mode', state.editorViewMode);
      els.btnStackEditors.classList.toggle('is-active', state.editorViewMode === 'stacked');
      els.btnStackEditors.textContent =
        state.editorViewMode === 'stacked' ? 'Xem từng tab' : 'Xem 3 ô cùng lúc';

      ['html', 'css', 'js'].forEach((tab) => {
        const slot = document.querySelector(`[data-editor-slot="${tab}"]`);
        slot.hidden = false;
        slot.classList.toggle('is-active', state.activeTab === tab);
      });

      document.querySelectorAll('#splitFileTabs .file-tab').forEach((btn) => {
        const active = btn.dataset.tab === state.activeTab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    } else {
      els.smartExtractBanner.hidden = true;
      els.editorsDeck.setAttribute('data-view-mode', 'tabbed');
      ['html', 'css', 'js'].forEach((tab) => {
        const slot = document.querySelector(`[data-editor-slot="${tab}"]`);
        slot.hidden = true;
        slot.classList.remove('is-active');
      });
      singleSlot.hidden = false;
      singleSlot.classList.add('is-active');
    }

    refreshVisibleEditors();
  }

  function syncLayoutUI() {
    els.workspace.setAttribute('data-direction', state.direction);
    els.workspace.style.setProperty('--editor-ratio', `${state.editorRatio}%`);

    if (state.direction === 'vertical') {
      els.layoutSplitLine.setAttribute('x1', '3');
      els.layoutSplitLine.setAttribute('y1', '12');
      els.layoutSplitLine.setAttribute('x2', '21');
      els.layoutSplitLine.setAttribute('y2', '12');
      els.mainSplitter.setAttribute('aria-orientation', 'horizontal');
    } else {
      els.layoutSplitLine.setAttribute('x1', '12');
      els.layoutSplitLine.setAttribute('y1', '3');
      els.layoutSplitLine.setAttribute('x2', '12');
      els.layoutSplitLine.setAttribute('y2', '21');
      els.mainSplitter.setAttribute('aria-orientation', 'vertical');
    }

    els.toggleAutoRun.checked = state.autoRun;
    els.liveStatusText.textContent = state.autoRun ? 'Live tự động' : 'Chạy thủ công';

    els.consoleDrawer.setAttribute('data-open', String(state.consoleOpen));
    els.btnToggleConsole.setAttribute('aria-expanded', String(state.consoleOpen));

    els.draftingMat.setAttribute('data-mat-tone', state.matTone);

    // Viewport width preset
    document.querySelectorAll('.vp-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.vp === state.viewportPreset);
    });

    if (state.viewportPreset === 'fluid') {
      els.viewportSheet.classList.add('is-fluid');
      els.viewportSheet.classList.remove('is-constrained');
      els.viewportSheet.style.width = '';
    } else {
      els.viewportSheet.classList.remove('is-fluid');
      els.viewportSheet.classList.add('is-constrained');
      els.viewportSheet.style.width = `${state.viewportPreset}px`;
    }

    // CDN checkboxes & custom head
    document.querySelectorAll('[data-cdn-toggle]').forEach((cb) => {
      cb.checked = state.cdns.includes(cb.value);
    });
    els.customHeadInput.value = state.customHead;
    updateCdnBadge();
    refreshVisibleEditors();
  }

  function updateCdnBadge() {
    const count = state.cdns.length + (state.customHead.trim() ? 1 : 0);
    els.cdnCountBadge.hidden = count === 0;
    els.cdnCountBadge.textContent = String(count);
  }

  /* ------------------------------------------------------------------------
     Interactive Splitter Drag & Live Viewport Telemetry
     ------------------------------------------------------------------------ */
  function initSplitter() {
    let dragging = false;

    function onPointerMove(e) {
      if (!dragging) return;
      const rect = els.workspace.getBoundingClientRect();
      let pct;
      if (state.direction === 'horizontal') {
        pct = ((e.clientX - rect.left) / rect.width) * 100;
      } else {
        pct = ((e.clientY - rect.top) / rect.height) * 100;
      }
      state.editorRatio = Math.min(80, Math.max(20, Math.round(pct * 10) / 10));
      els.workspace.style.setProperty('--editor-ratio', `${state.editorRatio}%`);
    }

    function onPointerUp() {
      if (!dragging) return;
      dragging = false;
      els.mainSplitter.classList.remove('is-dragging');
      els.iframeDragShield.hidden = true;
      document.body.style.cursor = '';
      refreshVisibleEditors();
      schedulePersist();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    }

    els.mainSplitter.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      dragging = true;
      els.mainSplitter.classList.add('is-dragging');
      els.iframeDragShield.hidden = false;
      document.body.style.cursor = state.direction === 'horizontal' ? 'col-resize' : 'row-resize';
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
    });

    // Keyboard resize accessibility
    els.mainSplitter.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 8 : 3;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        state.editorRatio = Math.max(20, state.editorRatio - step);
        syncLayoutUI();
        schedulePersist();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        state.editorRatio = Math.min(80, state.editorRatio + step);
        syncLayoutUI();
        schedulePersist();
      }
    });

    // Real-time Viewport W × H pixel readout via ResizeObserver
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = Math.round(entry.contentRect.width);
          const h = Math.round(entry.contentRect.height);
          if (w > 0 && h > 0) {
            els.viewportSizeReadout.textContent = `${w} × ${h} px`;
          }
        }
      });
      ro.observe(els.viewportSheet);
    }
  }

  /* ------------------------------------------------------------------------
     Saved Snapshots Management
     ------------------------------------------------------------------------ */
  function getSavedSnapshots() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SNAPSHOTS);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function saveSnapshotsList(list) {
    try {
      localStorage.setItem(STORAGE_KEY_SNAPSHOTS, JSON.stringify(list));
    } catch (_) {}
  }

  function renderSnapshotsMenu() {
    const list = getSavedSnapshots();
    els.savedSnapshotsList.innerHTML = '';

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'snapshot-empty';
      empty.textContent = 'Chưa có bản lưu nào. Bấm "+ Lưu bản hiện tại" để cất giữ.';
      els.savedSnapshotsList.appendChild(empty);
      return;
    }

    list.forEach((snap) => {
      const row = document.createElement('div');
      row.className = 'snapshot-row';

      const loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'snapshot-load-btn';
      loadBtn.textContent = snap.name;
      loadBtn.addEventListener('click', () => {
        state.sourceMode = snap.sourceMode || 'split';
        state.code = Object.assign({ html: '', css: '', js: '', single: '' }, snap.code);
        state.cdns = Array.isArray(snap.cdns) ? snap.cdns : [];
        state.customHead = snap.customHead || '';

        editors.html.setValue(state.code.html);
        editors.css.setValue(state.code.css);
        editors.js.setValue(state.code.js);
        editors.single.setValue(state.code.single);

        syncSourceModeUI();
        syncLayoutUI();
        closeAllPopovers();
        triggerRun(true);
        schedulePersist();
        showToast(`Đã mở bản lưu "${snap.name}"`);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'snapshot-del-btn';
      delBtn.title = 'Xoá bản lưu này';
      delBtn.textContent = 'Xoá';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = getSavedSnapshots().filter((item) => item.id !== snap.id);
        saveSnapshotsList(next);
        renderSnapshotsMenu();
      });

      row.appendChild(loadBtn);
      row.appendChild(delBtn);
      els.savedSnapshotsList.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     Simple Clean Indentation Helper & Utilities
     ------------------------------------------------------------------------ */
  function formatActiveEditor() {
    const key = state.sourceMode === 'single' ? 'single' : state.activeTab;
    const ed = editors[key];
    if (!ed) return;

    if (ed.rawCM) {
      const totalLines = ed.rawCM.lineCount();
      ed.rawCM.operation(() => {
        for (let i = 0; i < totalLines; i++) {
          ed.rawCM.indentLine(i, 'smart');
        }
      });
      showToast('Đã căn chỉnh thụt lề tự động');
      return;
    }

    const trimmed = ed
      .getValue()
      .split('\n')
      .map((l) => l.trimEnd())
      .join('\n');
    ed.setValue(trimmed);
    state.code[key] = trimmed;
    showToast('Đã dọn khoảng trắng thừa cuối dòng');
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toastNotice.textContent = msg;
    els.toastNotice.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toastNotice.hidden = true;
    }, 2400);
  }

  function closeAllPopovers() {
    els.menuTemplates.hidden = true;
    els.btnTemplates.setAttribute('aria-expanded', 'false');
    els.menuLibraries.hidden = true;
    els.btnLibraries.setAttribute('aria-expanded', 'false');
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Source mode switch (Split 3 files vs Single full HTML)
    els.btnModeSplit.addEventListener('click', () => {
      if (state.sourceMode === 'split') return;
      state.sourceMode = 'split';
      syncSourceModeUI();
      triggerRun(true);
      schedulePersist();
    });

    els.btnModeSingle.addEventListener('click', () => {
      if (state.sourceMode === 'single') return;
      if (!state.code.single.trim()) {
        state.code.single = buildCleanExportHtml();
        editors.single.setValue(state.code.single);
      }
      state.sourceMode = 'single';
      syncSourceModeUI();
      triggerRun(true);
      schedulePersist();
    });

    // File tabs in 3-file mode
    document.querySelectorAll('#splitFileTabs .file-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        if (state.editorViewMode === 'stacked') {
          editors[state.activeTab].focus();
          syncSourceModeUI();
          return;
        }
        syncSourceModeUI();
        editors[state.activeTab].focus();
        schedulePersist();
      });
    });

    // Toggle viewing 1 tab vs all 3 editors stacked simultaneously
    els.btnStackEditors.addEventListener('click', () => {
      state.editorViewMode = state.editorViewMode === 'stacked' ? 'tabbed' : 'stacked';
      syncSourceModeUI();
      schedulePersist();
    });

    els.btnFormatIndent.addEventListener('click', formatActiveEditor);

    els.btnCopyCode.addEventListener('click', async () => {
      const fullHtml = buildCleanExportHtml();
      try {
        await navigator.clipboard.writeText(fullHtml);
        showToast('Đã sao chép toàn bộ mã HTML vào bộ nhớ tạm');
      } catch (_) {
        showToast('Trình duyệt chặn sao chép tự động — hãy dùng Ctrl + C');
      }
    });

    els.btnClearCode.addEventListener('click', () => {
      if (state.sourceMode === 'single') {
        state.code.single = '';
        editors.single.setValue('');
        editors.single.focus();
      } else {
        state.code.html = '';
        state.code.css = '';
        state.code.js = '';
        editors.html.setValue('');
        editors.css.setValue('');
        editors.js.setValue('');
        editors[state.activeTab].focus();
      }
      els.smartExtractBanner.hidden = true;
      triggerRun(true);
      schedulePersist();
      showToast('Đã xoá trống vùng soạn thảo để dán code mới');
    });

    // Smart Extract Banner buttons
    els.btnAcceptExtract.addEventListener('click', () => {
      if (pendingExtractRaw) performSmartExtract(pendingExtractRaw);
    });

    els.btnSwitchSingleFromBanner.addEventListener('click', () => {
      if (pendingExtractRaw) {
        state.code.single = pendingExtractRaw;
        editors.single.setValue(pendingExtractRaw);
      }
      els.smartExtractBanner.hidden = true;
      pendingExtractRaw = null;
      state.sourceMode = 'single';
      syncSourceModeUI();
      triggerRun(true);
      schedulePersist();
      showToast('Đã chuyển nguyên vẹn sang chế độ 1 file HTML');
    });

    els.btnDismissExtract.addEventListener('click', () => {
      els.smartExtractBanner.hidden = true;
      pendingExtractRaw = null;
    });

    // Popover Menus: Templates & Libraries
    els.btnTemplates.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = els.menuTemplates.hidden;
      closeAllPopovers();
      if (willOpen) {
        renderSnapshotsMenu();
        els.menuTemplates.hidden = false;
        els.btnTemplates.setAttribute('aria-expanded', 'true');
      }
    });

    els.btnLibraries.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = els.menuLibraries.hidden;
      closeAllPopovers();
      if (willOpen) {
        els.menuLibraries.hidden = false;
        els.btnLibraries.setAttribute('aria-expanded', 'true');
      }
    });

    els.menuTemplates.addEventListener('click', (e) => e.stopPropagation());
    els.menuLibraries.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', closeAllPopovers);

    // Starter template items
    document.querySelectorAll('[data-template]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tpl = TEMPLATES[btn.dataset.template];
        if (!tpl) return;
        state.sourceMode = 'split';
        state.code.html = tpl.html;
        state.code.css = tpl.css;
        state.code.js = tpl.js;
        editors.html.setValue(tpl.html);
        editors.css.setValue(tpl.css);
        editors.js.setValue(tpl.js);
        els.smartExtractBanner.hidden = true;
        syncSourceModeUI();
        closeAllPopovers();
        triggerRun(true);
        schedulePersist();
        showToast(`Đã nạp mẫu "${tpl.label}"`);
      });
    });

    // Save Snapshot Modal
    els.btnSaveSnapshot.addEventListener('click', () => {
      closeAllPopovers();
      els.saveModal.hidden = false;
      els.snapshotNameInput.value = '';
      setTimeout(() => els.snapshotNameInput.focus(), 20);
    });

    els.btnCancelModal.addEventListener('click', () => {
      els.saveModal.hidden = true;
    });

    els.saveModal.addEventListener('click', (e) => {
      if (e.target === els.saveModal) els.saveModal.hidden = true;
    });

    els.saveSnapshotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = els.snapshotNameInput.value.trim();
      if (!name) return;
      const list = getSavedSnapshots();
      list.unshift({
        id: 'snap_' + Date.now(),
        name,
        sourceMode: state.sourceMode,
        code: { ...state.code },
        cdns: [...state.cdns],
        customHead: state.customHead
      });
      saveSnapshotsList(list.slice(0, 25));
      els.saveModal.hidden = true;
      showToast(`Đã lưu "${name}" vào trình duyệt`);
    });

    // CDN toggles & custom head
    document.querySelectorAll('[data-cdn-toggle]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) {
          if (!state.cdns.includes(cb.value)) state.cdns.push(cb.value);
        } else {
          state.cdns = state.cdns.filter((k) => k !== cb.value);
        }
        updateCdnBadge();
        triggerRun(true);
        schedulePersist();
      });
    });

    els.customHeadInput.addEventListener('input', () => {
      state.customHead = els.customHeadInput.value;
      updateCdnBadge();
      onCodeEdited('head');
    });

    // Auto-run toggle & Run Now button
    els.toggleAutoRun.addEventListener('change', () => {
      state.autoRun = els.toggleAutoRun.checked;
      syncLayoutUI();
      if (state.autoRun) triggerRun(true);
      schedulePersist();
    });

    els.btnRunNow.addEventListener('click', () => {
      triggerRun(true);
    });

    // Orientation switch
    els.btnToggleDirection.addEventListener('click', () => {
      state.direction = state.direction === 'horizontal' ? 'vertical' : 'horizontal';
      syncLayoutUI();
      schedulePersist();
    });

    // Open Separate Live Server Tab
    els.btnOpenLiveTab.addEventListener('click', () => {
      const compiled = buildLivePreviewHtml();
      try {
        localStorage.setItem(STORAGE_KEY_LIVE_HTML, compiled);
      } catch (_) {}
      const targetUrl = new URL(window.location.href);
      targetUrl.searchParams.set('preview', 'live');
      livePopupWin = window.open(targetUrl.toString(), 'livebench_preview_tab');
      showToast('Đã mở tab Live Server riêng — tự đồng bộ khi bạn gõ code');
    });

    // Export standalone .html file
    els.btnDownloadHtml.addEventListener('click', () => {
      const content = buildCleanExportHtml();
      const blob = new Blob([content], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'index.html';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Đã tải file index.html về máy');
    });

    // Viewport Presets
    document.querySelectorAll('.vp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewportPreset = btn.dataset.vp;
        syncLayoutUI();
        schedulePersist();
      });
    });

    // Stage Backdrop Tone cycle (Daylight -> Dark -> Checkerboard)
    els.btnBackdropTone.addEventListener('click', () => {
      const order = ['daylight', 'dark', 'checker'];
      const names = {
        daylight: 'Nền bàn vẽ sáng',
        dark: 'Nền tối kiểm tra chi tiết sáng',
        checker: 'Nền lưới kiểm tra độ trong suốt'
      };
      const nextIdx = (order.indexOf(state.matTone) + 1) % order.length;
      state.matTone = order[nextIdx];
      syncLayoutUI();
      schedulePersist();
      showToast(names[state.matTone]);
    });

    els.btnReloadIframe.addEventListener('click', () => {
      triggerRun(true);
      showToast('Đã làm mới hoàn toàn khung hiển thị');
    });

    els.btnMaximizePreview.addEventListener('click', () => {
      const maximized = els.workspace.classList.toggle('is-preview-maximized');
      els.btnMaximizePreview.classList.toggle('is-active', maximized);
      if (!maximized) refreshVisibleEditors();
    });

    // Console Drawer controls
    els.btnToggleConsole.addEventListener('click', () => {
      state.consoleOpen = !state.consoleOpen;
      syncLayoutUI();
      schedulePersist();
    });

    els.btnClearConsole.addEventListener('click', () => {
      clearConsoleLogs(false);
    });

    // Mobile Pane Switcher
    document.querySelectorAll('[data-mobile-pane]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.mobilePane;
        els.workspace.setAttribute('data-mobile-active', target);
        document.querySelectorAll('[data-mobile-pane]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        if (target === 'editor') refreshVisibleEditors();
      });
    });

    // Global keyboard shortcut Ctrl+Enter outside editor
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        triggerRun(true);
      } else if (e.key === 'Escape') {
        closeAllPopovers();
        els.saveModal.hidden = true;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap Application
     ------------------------------------------------------------------------ */
  loadPersistedState();

  editors.html = createEditorInstance('html', 'rawHtml', 'htmlmixed');
  editors.css = createEditorInstance('css', 'rawCss', 'css');
  editors.js = createEditorInstance('js', 'rawJs', 'javascript');
  editors.single = createEditorInstance('single', 'rawSingle', 'htmlmixed');

  initSplitter();
  bindEvents();
  syncSourceModeUI();
  syncLayoutUI();
  triggerRun(true);
})();
