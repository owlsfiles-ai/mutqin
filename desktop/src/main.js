// مُتقِن لمباراة التعليم — سطح المكتب. Electron 22 = آخر إصدار يدعم Windows 7/8/8.1.
// أمان: محتوى محلي فقط، لا شبكة، لا nodeIntegration، sandbox، منع التنقل الخارجي.
const { app, BrowserWindow, Menu, dialog, screen } = require('electron');
const DISPLAY_VERSION = '1.0.0.0.8';
const path = require('path');
const fs = require('fs');

const stateFile = () => path.join(app.getPath('userData'), 'window-state.json');
function loadState() { try { return JSON.parse(fs.readFileSync(stateFile(), 'utf8')); } catch (e) { return {}; } }
function saveState(win) {
  try {
    const b = win.getBounds();
    fs.mkdirSync(path.dirname(stateFile()), { recursive: true });
    const normal = win.isMaximized() ? win.getNormalBounds() : b;
    fs.writeFileSync(stateFile(), JSON.stringify({ ...normal, normalBounds: normal, maximized: win.isMaximized(), zoom: win.webContents.getZoomFactor() }));
  } catch (e) { /* تجاهل */ }
}

app.disableHardwareAcceleration(); // بدء أسرع واستقرار على ويندوز 7 وأجهزة قديمة
let win = null;
function clampedBounds(s) {
  const area = screen.getPrimaryDisplay().workArea;
  const width = Math.min(Math.max(s.width || 1280, 860), area.width);
  const height = Math.min(Math.max(s.height || 820, 560), area.height);
  const x = Number.isFinite(s.x) ? Math.min(Math.max(s.x, area.x), area.x + area.width - width) : undefined;
  const y = Number.isFinite(s.y) ? Math.min(Math.max(s.y, area.y), area.y + area.height - height) : undefined;
  return { width, height, x, y };
}
function createWindow() {
  const s = loadState();
  const b = clampedBounds(s.normalBounds || s);
  win = new BrowserWindow({
    width: b.width, height: b.height, x: b.x, y: b.y,
    minWidth: 860, minHeight: 560,
    title: 'مُتقِن لمباراة التعليم',
    icon: path.join(__dirname, '..', 'content', 'library', 'app-icon-512.png'),
    backgroundColor: '#075c40',
    autoHideMenuBar: false, show: false,
    webPreferences: {
      nodeIntegration: false, contextIsolation: true, sandbox: true,
      webSecurity: true, allowRunningInsecureContent: false,
      spellcheck: false
    }
  });
  if (s.maximized) win.maximize();

  // لا محتوى بعيد أبدًا: أي تنقل خارج الملفات المحلية يُمنع، والروابط الخارجية لا تُفتح.
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) e.preventDefault(); });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.session.webRequest.onBeforeRequest((details, cb) => {
    cb({ cancel: !/^(file|data|blob|devtools):/.test(details.url) });
  });

  win.once('ready-to-show', () => { win.show(); if (process.env.MUTQIN_STARTUP_LOG) console.log('MUTQIN_READY_MS=' + Math.round(process.uptime()*1000)); if (process.env.MUTQIN_QA_EXIT) setTimeout(()=>app.quit(),300); });
  win.webContents.once('did-finish-load', () => win.webContents.setZoomFactor(Math.min(Math.max(s.zoom || 1, 0.8), 2)));
  win.loadFile(path.join(__dirname, '..', 'content', 'index.html'));
  let t = null;
  const persist = () => { clearTimeout(t); t = setTimeout(() => saveState(win), 400); };
  win.on('resize', persist); win.on('move', persist);
  win.on('close', () => saveState(win));
  win.on('closed', () => { win = null; });
}

function buildMenu() {
  const zoom = (f) => () => { if (win) { const z = Math.min(Math.max(win.webContents.getZoomFactor() * f, 0.8), 2); win.webContents.setZoomFactor(z); saveState(win); } };
  const view = (v) => () => { if (win) win.webContents.executeJavaScript(`document.querySelector('#bottomNav [data-view="${v}"]')?.click()`); };
  const template = [
    { label: 'الملف', submenu: [
      { label: 'طباعة / حفظ PDF', accelerator: 'CmdOrCtrl+P', click: () => win && win.webContents.print({ printBackground: false }) },
      { type: 'separator' },
      { label: 'خروج', accelerator: 'Alt+F4', click: () => app.quit() } ] },
    { label: 'التنقل', submenu: [
      { label: 'مساري', accelerator: 'CmdOrCtrl+1', click: view('home') },
      { label: 'التدريب', accelerator: 'CmdOrCtrl+2', click: view('exam') },
      { label: 'الشفوي', accelerator: 'CmdOrCtrl+3', click: view('oral') },
      { label: 'المكتبة', accelerator: 'CmdOrCtrl+4', click: view('library') },
      { label: 'الخرائط', accelerator: 'CmdOrCtrl+5', click: view('maps') },
      { label: 'الإعدادات', accelerator: 'CmdOrCtrl+6', click: view('settings') },
      { type: 'separator' },
      { label: 'بحث', accelerator: 'CmdOrCtrl+F', click: () => win && win.webContents.executeJavaScript("(document.querySelector('#viewerBookSearch')||document.querySelector('input[type=search],.searchbar input,input'))?.focus()") } ] },
    { label: 'العرض', submenu: [
      { label: 'تكبير', accelerator: 'CmdOrCtrl+=', click: zoom(1.1) },
      { label: 'تصغير', accelerator: 'CmdOrCtrl+-', click: zoom(1 / 1.1) },
      { label: 'الحجم الأصلي', accelerator: 'CmdOrCtrl+0', click: () => { if (win) { win.webContents.setZoomFactor(1); saveState(win); } } },
      { type: 'separator' },
      { label: 'ملء الشاشة', accelerator: 'F11', click: () => win && win.setFullScreen(!win.isFullScreen()) } ] },
    { label: 'مساعدة', submenu: [
      { label: 'عن مُتقِن', click: () => dialog.showMessageBox(win, { type: 'info', title: 'عن مُتقِن', message: 'مُتقِن لمباراة التعليم — نسخة سطح المكتب', detail: 'الإصدار ' + DISPLAY_VERSION + '\nتعمل دون اتصال ودون إعلانات. اختصارات: Ctrl+1..6 للتنقل (6 للإعدادات)، Ctrl+F بحث، Ctrl+P طباعة، Ctrl+ +/- تكبير، F11 ملء الشاشة.\nالبرنامج GPL-3.0-or-later، والمحتوى التعليمي حقوقه لأصحابها.' }) } ] }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}


// لا صوت في نسخة الحاسوب إطلاقًا بقرار حمزة 2026-12-25.

if (!app.requestSingleInstanceLock()) { app.quit(); }
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => { buildMenu(); createWindow(); });
  app.on('window-all-closed', () => app.quit());
  app.on('activate', () => { if (!win) createWindow(); });
}
