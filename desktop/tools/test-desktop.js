// اختبارات نسخة سطح المكتب: محتوى كامل، لا إعلانات واجهة، طبقة سطح مكتب محقونة
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), c = path.join(root, 'content');
let fail = 0; const ok = (n, v) => { console.log((v ? 'PASS' : 'FAIL') + ' ' + n); if (!v) fail++; };
ok('index + desktop css/js injected', fs.readFileSync(path.join(c, 'index.html'), 'utf8').includes('desktop.css'));
ok('594 book pages webp', fs.readdirSync(path.join(c, 'book-pages')).filter(f => f.endsWith('.webp')).length === 594);
for (const f of ['app.js','data.js','bank360.js','lessons-deep.js','lessons-extra.js','questions-hist2.js','questions-geo2.js','boards-data.js','book-data.js','maps-data.js','style.css'])
  ok('exists ' + f, fs.existsSync(path.join(c, f)));
const dj = fs.readFileSync(path.join(c, 'desktop.js'), 'utf8');
const dcss = fs.readFileSync(path.join(c,'desktop.css'),'utf8');
const appjs = fs.readFileSync(path.join(c, 'app.js'), 'utf8');
ok('absolutely no ads code/text', !/ad[m]ob|adcard|__adevent|adreward|adwatch/i.test(appjs + dj));
ok('no ad privacy button in UI text', !fs.readFileSync(path.join(c, 'app.js'), 'utf8').includes('>خصوصية الإعلانات</button>'));
const main = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');
ok('sandbox + no nodeIntegration', main.includes('sandbox: true') && main.includes('nodeIntegration: false'));
ok('network blocked', main.includes('onBeforeRequest'));
ok('single instance', main.includes('requestSingleInstanceLock'));
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
ok('electron 22 (Win7 last)', pkg.devDependencies.electron.startsWith('22.'));
ok('GPL-3.0-or-later', pkg.license === 'GPL-3.0-or-later');
ok('win nsis installer+portable+zip x64/ia32 script', pkg.scripts['dist:win'].includes('nsis portable zip') && pkg.scripts['dist:win'].includes('--x64 --ia32'));
ok('linux AppImage+deb+rpm+tar.gz installable script', pkg.scripts['dist:linux'].includes('AppImage deb rpm tar.gz'));
ok('mac zip x64+arm64 unsigned honest', pkg.scripts['dist:mac'].includes('--x64 --arm64') && pkg.build.mac.hardenedRuntime===false);

// بوابات 1.0.0.0.1: إصدار، مربعات فارغة، مراجع، صوت مضمّن، تمرير/ملء شاشة
const bv = pkg.build.buildVersion || '';
ok('version sequence 5-part', /^\d+\.\d+\.\d+\.\d+\.\d+$/.test(bv));
ok('version core matches semver', bv.split('.').slice(0,3).join('.') === pkg.version);
ok('buildNumber is 4th part', bv.split('.')[3] === String(pkg.build.buildNumber));
ok('displayVersion matches', pkg.build.extraMetadata.displayVersion === bv);
ok('artifact names use buildVersion', JSON.stringify(pkg.build).includes('${buildVersion}'));
const emojiRe = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\u25A0-\u25FF\u2190-\u21FF\u2300-\u23FF]/u;
ok('no emoji/tofu glyphs in app.js', !emojiRe.test(appjs));
ok('no broken visual-v2 image refs', !/visual-v2\/[a-z0-9-]+\.(png|webp|jpg)/.test(fs.readFileSync(path.join(c,'book-data.js'),'utf8')));
ok('LICENSE bundled source', fs.existsSync(path.join(root, 'LICENSE')));
ok('no voice at all: no engine/ipc/preload/UI/settings', !/speechSynthesis|espeak|mutqinTTS|voiceRate|setVoice|ttsRow|autoVoice|speakText/i.test(appjs + dj + main) && !fs.existsSync(path.join(root, 'tts')) && !fs.existsSync(path.join(root, 'src/preload.js')) && !JSON.stringify(pkg).toLowerCase().includes('tts'));
ok('book top bar pdf-style arrows page search', dj.includes('book-topbar') && dj.includes('bookPrev') && dj.includes('bookNext') && dj.includes('viewerPageInput') && dj.includes('viewerBookSearch') && dcss.includes('.book-sheet{display:none'));
ok('settings is a page not sheet', dj.includes('settingsPage') && dj.includes('data-view') && dj.includes("show('settings')"));
ok('viewer stage scrolls, controls static below', dcss.includes('.desk-stage') && dcss.includes('.viewer-controls{position:static!important'));
ok('fullscreen centered readable', dcss.includes('.deep-unit:fullscreen') && dcss.includes('margin-inline:auto'));
ok('fullscreen survives next/prev', dj.includes('wantedFs') && dj.includes('openChapter'));
ok('map labels designed size preserved', !dcss.includes('.map-label{font-size'))
ok('no duplicate renditions shipped', !fs.existsSync(path.join(c,'maps-hires')) || fs.readdirSync(path.join(c,'maps-hires')).every(f=>f==='SOURCES.md'));
ok('no library pdf/docx dead weight', !fs.readdirSync(path.join(c,'library')).some(f=>/\.(pdf|docx)$/.test(f)));
// كل مرجع صورة في الكتاب/الخرائط موجود فعلًا
let missing = 0;
for (const f of ['book-data.js','maps-data.js','boards-data.js']) {
  const txt = fs.readFileSync(path.join(c,f),'utf8');
  for (const m of txt.matchAll(/((?:visual|maps-v2|plates|plates-hires|book-pages)\/[A-Za-z0-9._-]+\.(?:webp|png|jpg))/g))
    if (!fs.existsSync(path.join(c,m[1]))) { missing++; console.log('MISSING REF', f, m[1]); }
}
ok('all referenced images exist', missing === 0);

ok('learning never blocked by points', dj.includes('window.lessonGate') && !dj.includes('lessonAdGate') && !appjs.includes('lessonAdGate') && dj.includes('كل التعلم مجاني دائمًا'));
ok('luck strike no stake no loss', dj.includes('luckStrike') && dj.includes('بلا رهان وبلا خسارة') && dj.includes('state.awarded'));
ok('recovery paths', dj.includes('أصلح أخطائي واكسب') && dj.includes('dailyFloor'));
ok('no discouraging deduction', dj.includes('لا خصم نقاط على الأخطاء أبدًا'));
ok('free weekly streak freeze', dj.includes('freeFreezeWeek'));
ok('settings labeled with gear', dj.includes('إعدادات') && dj.includes('settingsPill'));
ok('sheet close top Esc outside', dj.includes('sheet-topbar') && dj.includes('data-close'));
ok('map blanks filled all maps', dj.includes('morocco-history-independence') && dj.includes('المحيط الأطلسي'));
ok('desktop features search focus pomodoro', dj.includes('desktopSearch') && dj.includes('pomodoro') && dj.includes('focusMode'));
// بوابات 1.0.0.0.3 من صور حمزة
ok('src desktop equals shipped content',
  dj === fs.readFileSync(path.join(root,'src/desktop.js'),'utf8') &&
  dcss === fs.readFileSync(path.join(root,'src/desktop.css'),'utf8'));
ok('no android prompt bridge', !appjs.includes('prompt("context'));
ok('sheet close cancels, never confirms', dj.includes('closeBtn.onclick = function () { closeSheet(); }') &&
  !dj.includes("var b = document.getElementById('sheetBtn');\n      if (b) b.click(); else closeSheet();"));
ok('sheet close natural width + settings padding', dcss.includes('.sheet-close{flex:0 0 auto;width:auto') &&
  dcss.includes('.settings-group.card{padding:22px 24px'));
ok('points dashboard organized', dj.includes('points-hero') && dj.includes('ledger-row') && dcss.includes('.points-grid'));
ok('viewer cursor zoom fit drag pinch', dj.includes('desk-stage') && dj.includes('ملاءمة الصفحة') &&
  dj.includes('ملاءمة العرض') && dj.includes("addEventListener('wheel'") && dj.includes('pinch.scale'));
ok('arabic page numerals + preload', dj.includes("window.openBookPage(inp.value)") && dj.includes('pre.src'));
ok('shortcuts guarded behind layers, 1-5 options', dj.includes("^[1-5]$") &&
  dj.includes("querySelector('#sheetRoot .sheet,#viewer')"));
ok('window bounds clamped to display', main.includes('clampedBounds') && main.includes('getNormalBounds'));
ok('display version in main matches package', main.includes("DISPLAY_VERSION = '" + bv + "'"));

console.log(fail ? fail + ' FAILURES' : 'ALL PASS'); process.exit(fail ? 1 : 0);
