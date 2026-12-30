// QA بصري/تفاعلي: يفتح المحتوى الحقيقي في Electron ويلتقط كل الشاشات ويقيس الفيض.
const { app, BrowserWindow } = require('electron');
const fs = require('fs'), path = require('path');
const outDir = process.argv[process.argv.length - 1].endsWith('.js')
  ? path.join(__dirname, '..', 'qa-shots') : process.argv[process.argv.length - 1];
fs.mkdirSync(outDir, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let win;
async function shot(name) {
  await sleep(450);
  const img = await win.webContents.capturePage();
  fs.writeFileSync(path.join(outDir, name + '.png'), img.toPNG());
  const audit = await win.webContents.executeJavaScript(`(() => {
    const vw = innerWidth, vh = innerHeight, bad = [];
    document.querySelectorAll('body *').forEach(el => {
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (!r.width || !r.height || cs.display === 'none' || cs.visibility === 'hidden') return;
      const parent = el.closest('.card,.sheet,.viewer-bar,.settings-group');
      const pr = parent && parent !== el ? parent.getBoundingClientRect() : null;
      const parentBad = pr && (r.left < pr.left - 2 || r.right > pr.right + 2) &&
        !el.closest('.desk-stage,.map-wrap,.library-grid');
      if (r.left < -2 || r.right > vw + 2 || parentBad) bad.push({tag: el.tagName, cls: String(el.className).slice(0,60),
        text: (el.textContent||'').trim().slice(0,50), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width),
        parent: pr ? [Math.round(pr.left), Math.round(pr.right)] : null});
    });
    return {vw, vh, docW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth,
      overflow: bad.slice(0, 25), overflowCount: bad.length,
      title: (document.querySelector('#app h1,#viewerTitle,.sheet h3')||{}).textContent || ''};
  })()`);
  console.log(name, JSON.stringify(audit));
  return audit;
}
async function js(code) { return win.webContents.executeJavaScript(code); }
async function run() {
  win = new BrowserWindow({ width: 1366, height: 820, show: false,
    webPreferences: { nodeIntegration: false, contextIsolation: false, sandbox: false,
      preload: path.join(__dirname, 'qa-preload.js') } });
  await win.loadFile(path.join(__dirname, '..', 'content', 'index.html'));
  await sleep(800);
  await js(`state.onboarded=true; state.points=110; state.hearts=10; state.streak=2; state.xp=70; state.todayXp=17; state.gems=11; state.freezes=3; state.readSize=24; applySettings(); save(); show('home')`);
  const results = {};
  results.home = await shot('01-home-1366');
  await js(`show('exam')`); results.exam = await shot('02-exam');
  await js(`show('oral')`); results.oral = await shot('03-oral');
  await js(`show('library')`); results.library = await shot('04-library');
  await js(`show('maps')`); await sleep(2500); results.maps = await shot('05-maps');
  await js(`show('settings')`); results.settings = await shot('06-settings');
  await js(`window.scrollTo(0, document.body.scrollHeight)`); results.settingsBottom = await shot('07-settings-bottom');
  await js(`show('home'); pointsWalletSheet()`); results.points = await shot('08-points');
  await js(`closeSheet(); document.querySelector('#streakPill').click()`); results.streak = await shot('09-streak');
  await js(`closeSheet(); document.querySelector('#heartPill').click()`); results.hearts = await shot('10-hearts');
  await js(`closeSheet(); desktopSearch()`); results.search = await shot('11-search');
  await js(`closeSheet(); shortcutsHelp()`); results.help = await shot('12-help');
  await js(`closeSheet(); show('library')`); await sleep(600);
  await js(`openPlate(0)`); await sleep(900); results.plate = await shot('13-plate');
  results.plateLayout = await js(`(() => { const c=document.querySelector('.viewer-controls'),
    s=document.querySelector('.desk-stage'), img=document.querySelector('.desk-stage img');
    return {controlsPosition: c&&getComputedStyle(c).position,
      controlsTop: c&&Math.round(c.getBoundingClientRect().top),
      stageBottom: s&&Math.round(s.getBoundingClientRect().bottom),
      imgW: img&&Math.round(img.getBoundingClientRect().width),
      imgH: img&&Math.round(img.getBoundingClientRect().height),
      stageH: s&&s.clientHeight}; })()`);
  results.plateZoom = await js(`(() => { const z=document.querySelector('[data-z="in"]'); if(z)z.click();
    return new Promise(res => setTimeout(() => { const img=document.querySelector('.desk-stage img');
      res({w: img&&Math.round(img.getBoundingClientRect().width),
        pct: document.querySelector('.zoom-pct')?.textContent}); }, 350)); })()`);
  await shot('14-plate-zoom');
  await js(`closeViewer(); openBookPage(250)`); await sleep(900); results.book = await shot('15-book');
  await js(`(() => { const b=document.querySelector('#viewerBody'); if(b)b.scrollTop=b.scrollHeight/2; })()`);
  results.bookMid = await shot('16-book-mid');
  await js(`closeViewer(); show('home')`);
  results.behavior = await js(`(async () => {
    const out = {};
    // إلغاء إعادة التعيين لا ينفذها
    state.points = 777; save();
    resetProgressConfirm();
    document.querySelector('.sheet-close')?.click();
    out.resetCancelKeepsPoints = state.points === 777 && !document.querySelector('.sheet');
    // النقر الخارجي إلغاء أيضًا
    resetProgressConfirm();
    document.body.dispatchEvent(new PointerEvent('pointerdown', {bubbles:true}));
    out.outsideCancelKeepsPoints = state.points === 777 && !document.querySelector('.sheet');
    // نقاط: لوحة منظمة بلا نص خصم/بوابة
    pointsWalletSheet();
    const sheetText = document.querySelector('.sheet')?.textContent || '';
    out.pointsDashboard = !!document.querySelector('.points-hero') && !!document.querySelector('.ledger');
    out.pointsNoDeductionText = !/خصم أخطاء|فتح درس جديد 10/.test(sheetText);
    out.sheetCloseWidth = Math.round(document.querySelector('.sheet-close')?.getBoundingClientRect().width || 0);
    closeSheet();
    // إعدادات: حشوة داخلية
    show('settings');
    const g = document.querySelector('.settings-group.card');
    out.settingsPadding = g ? getComputedStyle(g).paddingInlineStart : null;
    out.settingsNoVibration = !document.body.textContent.includes('اهتزاز تأكيد');
    settingsBack();
    await new Promise(r => setTimeout(r, 150));
    out.settingsBackHome = !!document.querySelector('#app .continue-card');
    // كتاب: ملاءمة صفحة + عجلة حول المؤشر + رقم عربي
    openBookPage(250);
    await new Promise(r => setTimeout(r, 900));
    const stage = document.querySelector('.desk-stage'), img = document.querySelector('.desk-stage img');
    out.bookFitPage = !!stage && img.getBoundingClientRect().height <= stage.clientHeight + 2;
    const before = img.getBoundingClientRect().width;
    const sr = stage.getBoundingClientRect();
    stage.dispatchEvent(new WheelEvent('wheel', {bubbles:true, cancelable:true,
      clientX: sr.left + sr.width/2, clientY: sr.top + sr.height/2, deltaY: -240}));
    await new Promise(r => setTimeout(r, 600));
    out.bookWheelZoom = img.getBoundingClientRect().width > before * 1.2;
    out.bookDebug = {before: Math.round(before), after: Math.round(img.getBoundingClientRect().width), natural: [img.naturalWidth, img.naturalHeight], pct: document.querySelector('.zoom-pct')?.textContent, stage: [stage.clientWidth, stage.clientHeight]};
    openBookPage('٢٥١');
    await new Promise(r => setTimeout(r, 500));
    out.bookArabicPage = state.bookPage === 251;
    closeViewer();
    return out;
  })()`);
  console.log('BEHAVIOR', JSON.stringify(results.behavior));
  // أحجام أخرى + ليلي + خط كبير
  for (const [w,h,label] of [[1920,1080,'1920'],[1024,700,'1024'],[900,600,'900'],[860,560,'860']]) {
    win.setSize(w,h); await sleep(350);
    await js(`show('settings')`); results['settings'+label] = await shot('20-settings-'+label);
    await js(`pointsWalletSheet()`); results['points'+label] = await shot('21-points-'+label);
    await js(`closeSheet(); openBookPage(250)`); await sleep(700); results['book'+label] = await shot('22-book-'+label);
    await js(`closeViewer(); openPlate(0)`); await sleep(700); results['plate'+label] = await shot('23-plate-'+label);
    await js(`closeViewer()`);
  }
  win.setSize(1366,820); await js(`state.theme='dark'; applySettings(); show('home')`);
  results.dark = await shot('30-home-dark');
  await js(`show('settings')`); results.darkSettings = await shot('31-settings-dark');
  fs.writeFileSync(path.join(outDir, 'audit.json'), JSON.stringify(results, null, 2));
  console.log('QA_DONE', outDir);
  app.quit();
}
app.disableHardwareAcceleration();
app.whenReady().then(run).catch(e => { console.error(e); app.exit(1); });
