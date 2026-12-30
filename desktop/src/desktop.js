// طبقة سطح المكتب: اختصارات لوحة مفاتيح + إتاحة
(function () {
  // رابط تخطٍّ لقارئات الشاشة
  var skip = document.createElement('a');
  skip.href = '#app'; skip.textContent = 'تخطَّ إلى المحتوى';
  skip.style.cssText = 'position:absolute;inset-inline-start:8px;top:-60px;z-index:99;background:#075c40;color:#fff;padding:10px 16px;border-radius:10px';
  skip.addEventListener('focus', function () { skip.style.top = '8px'; });
  skip.addEventListener('blur', function () { skip.style.top = '-60px'; });
  document.body.insertBefore(skip, document.body.firstChild);

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    var typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable);
    if (typing) return;
    if (document.querySelector('#sheetRoot .sheet,#viewer')) return;
    // أرقام الخيارات في الاختبار: 1-5 تختار الخيار المقابل إن وُجد
    if (/^[1-5]$/.test(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey) {
      var opts = document.querySelectorAll('.opt:not([disabled]),.option:not([disabled])');
      var i = Number(e.key) - 1;
      if (opts.length > i) { opts[i].click(); }
    }
  });
  // aria-current على التنقل
  var nav = document.getElementById('bottomNav');
  if (nav) {
    var sync = function () {
      nav.querySelectorAll('button').forEach(function (b) {
        if (b.classList.contains('active')) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      });
    };
    new MutationObserver(sync).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] });
    sync();
  }
})();

/* بقاء ملء الشاشة عند التنقل (لا صوت في نسخة الحاسوب إطلاقًا) */
(function () {
  var wantedFs = null, wantedFsAt = 0;
  document.addEventListener('fullscreenchange', function () {
    var el = document.fullscreenElement;
    if (el && (el.id === 'bookUnit' || el.id === 'deepUnit')) wantedFs = el.id;
    else if (!el && wantedFs && Date.now() - wantedFsAt < 400) {
      var fresh = document.getElementById(wantedFs);
      if (fresh && fresh !== el) { fresh.requestFullscreen && fresh.requestFullscreen().catch(function () {}); }
    }
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b) return;
    var oc = b.getAttribute('onclick') || '';
    if (/openChapter|openDeep/.test(oc) && document.fullscreenElement) {
      wantedFs = document.fullscreenElement.id; wantedFsAt = Date.now();
      setTimeout(function () {
        var fresh = document.getElementById(wantedFs);
        if (fresh && !document.fullscreenElement && fresh.requestFullscreen) fresh.requestFullscreen().catch(function () {});
      }, 60);
    }
    if (/fullEl/.test(oc) && document.fullscreenElement) wantedFs = null;
  }, true);
})();

/* ملء شاشة بنيوي: العنصر الثابت #app لا الفصل المعاد بناؤه */
(function () {
  var origFullEl = window.fullEl;
  window.fullEl = function (id) {
    if (id === 'bookUnit' || id === 'deepUnit') {
      var app = document.getElementById('app');
      if (document.fullscreenElement === app) { document.exitFullscreen().catch(function () {}); return; }
      if (app && app.requestFullscreen) {
        app.requestFullscreen().then(function () { app.scrollTop = 0; }).catch(function () {
          app.classList.add('fs-fallback'); document.body.classList.add('fs-open');
        });
        return;
      }
    }
    if (origFullEl) origFullEl(id);
  };
  document.addEventListener('fullscreenchange', function () {
    var on = document.fullscreenElement && document.fullscreenElement.id === 'app';
    document.querySelectorAll('[data-full-btn="bookUnit"],[data-full-btn="deepUnit"]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(!!on));
      b.textContent = on ? ' خروج من ملء الشاشة' : ' ملء الشاشة';
    });
  });
})();

/* اقتصاد نقاط لا يمنع التعلم أبدًا */
(function () {
  // كل التعلم مجاني دائمًا: النقاط مكافأة إنجاز لا بوابة.
  window.lessonGate = function (title, proceed, startLabel, cost, key) {
    if (key) { state.openedContent = state.openedContent || {}; state.openedContent[key] = true; save(); }
    proceed();
  };
  function seedOf(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  window.luckStrike = function () {
    var day = today();
    if (state.awarded && state.awarded['luck:'+day]) { toast('ضربة الحظ التعليمية اليوم استُعملت؛ عد غدًا، والتعلم كله مجاني دائمًا'); return; }
    var pool = (typeof QUESTIONS !== 'undefined' && QUESTIONS.length) ? QUESTIONS : [];
    if (!pool.length) { toast('لا أسئلة متاحة الآن'); return; }
    var seed = seedOf(day + ':mutqin-luck');
    var q = pool[seed % pool.length];
    var bonus = [5, 10, 10, 15, 20][seed % 5];
    var opts = q.opts.map(function (o, i) {
      return '<button class="btn ghost" style="display:block;width:100%;margin:6px 0" onclick="luckAnswer(' + i + ',' + q.a + ',' + bonus + ')">' + esc(o) + '</button>';
    }).join('');
    sheet('info', 'ضربة حظ تعليمية',
      '<p>سؤال مفاجئ واحد اليوم، <b>بلا رهان وبلا خسارة</b>: الصواب يمنحك <b>+' + bonus + ' نقطة</b>، والخطأ يمنحك +2 مع التعليل. النقاط مكافأة فقط؛ كل الدروس والاختبارات مجانية دائمًا ولو صار رصيدك صفرًا.</p>' +
      '<p><b>' + esc(q.q) + '</b></p>' + opts + '<p class="meta">' + esc(q.axis || '') + '</p>',
      'لاحقًا', closeSheet);
    window._luckWhy = q.why || '';
  };
  window.luckAnswer = function (i, a, bonus) {
    if (state.awarded && state.awarded['luck:'+today()]) return;
    state.awarded=state.awarded||{};state.awarded['luck:'+today()]=1;save();
    var win = i === a;
    earnPoints(win ? bonus : 2, win ? 'ضربة حظ تعليمية: إجابة صحيحة' : 'ضربة حظ تعليمية: محاولة وتعليل', true);
    sheet(win ? 'good' : 'info', win ? 'أحسنت' : 'تعلمت شيئًا جديدًا',
      '<p>' + (win ? 'إجابة صحيحة: +' + bonus + ' نقطة.' : 'ليست الإجابة الصحيحة، ومع ذلك +2 نقطة لمحاولتك.') + '</p>' +
      (window._luckWhy ? '<p>' + esc(window._luckWhy) + '</p>' : '') +
      '<p>رصيدك الآن ' + pointsBalance() + ' نقطة. غدًا سؤال مفاجئ جديد، والتعلم مجاني دائمًا.</p>',
      'متابعة التعلم', closeSheet);
    if (typeof renderHud === 'function') renderHud();
  };
  var origWallet = window.pointsWalletSheet;
  window.pointsWalletSheet = function () {
    if (origWallet) origWallet();
    var sh = document.querySelector('#sheetRoot .sheet > div');
    if (!sh) return;
    var used = state.awarded && state.awarded['luck:'+today()];
    var div = document.createElement('div');
    div.innerHTML = '<h3>التعلم لا يتوقف أبدًا</h3>' +
      '<p><b>كل الدروس والدروس المعمقة والمحاكاة والتشخيص مجانية دائمًا</b> ولو نفدت نقاطك. النقاط مكافأة إنجاز وسجل تقدم، لا بوابة.</p>' +
      '<p>طرق الاسترداد والكسب: إجابات صحيحة، إكمال دروس واختبارات، إصلاح الأخطاء، بطاقات المراجعة، سلسلة يومية، حد أدنى يومي يرفع رصيدك إلى ' + POINTS.dailyFloor + '، وضربة حظ تعليمية يومية بلا رهان وبلا خسارة.</p>' +
      '<button class="btn gold" id="luckBtn" ' + (used ? 'disabled' : '') + '>' + (used ? 'ضربة الحظ التعليمية: استُعملت اليوم' : 'ضربة حظ تعليمية اليوم') + '</button> ' +
      '<button class="btn ghost" id="recoverBtn">أصلح أخطائي واكسب</button>';
    sh.insertBefore(div, sh.firstChild);
    var lb = div.querySelector('#luckBtn'); if (lb && !used) lb.onclick = window.luckStrike;
    var rb = div.querySelector('#recoverBtn');
    if (rb) rb.onclick = function () { closeSheet(); if (Object.keys(state.mistakes || {}).length) quiz('mistakes'); else show('exam'); };
  };
})();

/* مبدأ الاقتصاد كله: تحفيز لا إحباط */
(function () {
  // لا خصم على الأخطاء في الحاسوب: الخطأ موضع تعلم، والمكافأة على الإصلاح.
  window.trainingDeduction = function (errors) { return { errors: Math.max(0, Math.floor(errors || 0)), pct: 0, deduct: 0 }; };
  window.trainingDisclosure = function () {
    return 'لا خصم نقاط على الأخطاء أبدًا في نسخة الحاسوب: كل خطأ فرصة إصلاح وكسب، وإعادة المحاولة مجانية دائمًا.';
  };
  // حماية السلسلة لا تُشترى بثمن يثبط: تمنح عند الحاجة مرة أسبوعيًا مجانًا،
  // ومن لديه جواهر كافية يختار إنفاقها أو الاحتفاظ بها.
  window.buyFreeze = function () {
    var week = today().slice(0, 8);
    if (state.freeFreezeWeek !== week) {
      state.freeFreezeWeek = week; state.freezes = (state.freezes || 0) + 1; save();
      toast('أضيفت حماية سلسلة مجانية هذا الأسبوع؛ واصل بلا قلق');
    } else if (state.gems >= 50) {
      state.gems -= 50; state.freezes++; save(); toast('أضيفت حماية سلسلة');
    } else {
      toast('حمايتك المجانية لهذا الأسبوع مستعملة، وسلسلتك محفوظة بها؛ أكمل مهمة اليوم لجواهر إضافية');
      return;
    }
    var p = document.querySelector('#streakPill'); if (p) p.click();
  };
})();

/* قوائم واضحة: إعدادات باسمها وأيقونتها، إغلاق أعلى كل قائمة */
(function () {
  var sp = document.getElementById('settingsPill');
  if (sp) {
    sp.classList.remove('icon-only');
    sp.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/></svg> إعدادات';
    sp.setAttribute('aria-label', 'الإعدادات: المظهر والخط والخطة');
    sp.title = 'الإعدادات';
  }
  var origSheet = window.sheet;
  window.sheet = function (kind, title, body, btnLabel, onBtn) {
    origSheet(kind, title, body, btnLabel, onBtn);
    var sh = document.querySelector('#sheetRoot .sheet');
    if (!sh || sh.querySelector('.sheet-topbar')) return;
    var bar = document.createElement('div');
    bar.className = 'sheet-topbar';
    bar.innerHTML = '<span class="sheet-topbar-title"></span>' +
      '<button type="button" class="btn ghost sheet-close close" data-close aria-label="إغلاق هذه القائمة">إغلاق ×</button>';
    bar.querySelector('.sheet-topbar-title').textContent = String(title).replace(/<[^>]*>/g, '');
    sh.insertBefore(bar, sh.firstChild);
    var closeBtn = bar.querySelector('.sheet-close');
    if (kind === 'good' || kind === 'bad') closeBtn.remove();
    else closeBtn.onclick = function () { closeSheet(); };
  };
  // النقر خارج حوار معلوماتي إلغاء فقط؛ لا ينفذ فعل التأكيد أبدًا.
  document.addEventListener('pointerdown', function (e) {
    var sh = document.querySelector('#sheetRoot .sheet');
    if (sh && !sh.classList.contains('good') && !sh.classList.contains('bad') &&
        !sh.contains(e.target) && !(e.target.closest && e.target.closest('#settingsPill,[data-view="settings"]'))) {
      closeSheet();
    }
  }, true);
})();

/* ملء فراغات الخرائط: بحار وجيران ومعالم لكل خريطة */
(function () {
  var FILL = {
    'morocco-regions': [['المحيط الأطلسي',300,300],['البحر الأبيض المتوسط',700,28],['الجزائر',855,210],['موريتانيا',430,690],['إسبانيا',640,12],['مضيق جبل طارق',600,42]],
    'morocco-relief-climate': [['المحيط الأطلسي',300,300],['البحر الأبيض المتوسط',700,28],['الجزائر',855,210],['موريتانيا',430,690],['وادي ملوية',760,120],['وادي سبو',640,95],['وادي أم الربيع',585,175],['وادي درعة',470,330]],
    'morocco-history-independence': [['المحيط الأطلسي',300,300],['البحر الأبيض المتوسط',760,28],['إسبانيا',640,12],['مضيق جبل طارق',598,40],['الجزائر',855,210],['موريتانيا',430,690],['الريف: أنوال 1921',720,72],['الأطلس: مقاومة مسلحة',640,215],['الصحراء المغربية',330,520],['الكويرة',215,715]],
    'world-continents-oceans': [['المحيط الهادئ',90,420],['المحيط الأطلسي',430,430],['المحيط الهندي',700,520],['المحيط المتجمد الشمالي',500,40]],
    'africa': [['المحيط الأطلسي',180,430],['المحيط الهندي',860,520],['البحر الأبيض المتوسط',520,60],['البحر الأحمر',760,230],['قناة موزمبيق',790,600]],
    'europe-mediterranean': [['المحيط الأطلسي',90,300],['بحر الشمال',430,90],['البحر الأسود',830,210],['قناة السويس',860,470]]
  };
  function fill() {
    if (typeof MAPS === 'undefined') return;
    MAPS.forEach(function (m) {
      var add = FILL[m.id]; if (!add) return;
      m.extraLabels = m.extraLabels || [];
      var have = {};
      m.extraLabels.forEach(function (t) { have[t.text] = 1; });
      add.forEach(function (a) { if (!have[a[0]]) m.extraLabels.push({ text: a[0], x: a[1], y: a[2] }); });
    });
  }
  fill();
  var origMaps = window.maps;
  if (origMaps) window.maps = function () { fill(); return origMaps.apply(this, arguments); };
})();

/* مزايا سطح مكتب: بحث شامل، تركيز، مؤقت، اختصارات — بايتات قليلة وقيمة تعلم */
(function () {
  function searchAll(q) {
    q=(q||'').trim(); if(q.length<2) return []; var nq=(typeof normAr==='function'?normAr(q):q); var has=function(x){return x&&((typeof normAr==='function'?normAr(x):x).indexOf(nq)>=0)};
    var out = [];
    try {
      TRACKS.forEach(function (t) { t.units.forEach(function (u) { u.lessons.forEach(function (l) {
        if (has(l.title)) out.push({ label: 'درس: ' + l.title, go: function () { lesson(t.id, u.id, l.id); } });
      }); }); });
    } catch (e) {}
    try {
      (typeof QUESTIONS !== 'undefined' ? QUESTIONS : []).forEach(function (x, i) {
        if (out.length < 30 && has(x.q)) out.push({ label: 'سؤال: ' + x.q.slice(0, 90), go: function () { show('exam'); } });
      });
    } catch (e) {}
    try {
      (typeof MAPS !== 'undefined' ? MAPS : []).forEach(function (m) {
        if (has(m.title)) out.push({ label: 'خريطة: ' + m.title, go: function () { show('maps'); } });
      });
    } catch (e) {}
    return out.slice(0, 30);
  }
  window.desktopSearch = function () {
    sheet('info', 'بحث شامل في مُتقِن',
      '<label class="book-search">ابحث في الدروس والأسئلة والخرائط<input type="search" id="deskSearch" placeholder="مثال: الحماية، الأطلس، ديداكتيك…" autocomplete="off"></label><div id="deskSearchOut"><p class="meta">اكتب حرفين على الأقل. اختصار البحث: Ctrl+K</p></div>',
      'إغلاق', closeSheet);
    var inp = document.getElementById('deskSearch'), out = document.getElementById('deskSearchOut');
    if (!inp) return; inp.focus();
    inp.oninput = function () {
      var res = searchAll(inp.value);
      out.innerHTML = res.length ? '' : '<p class="meta">لا نتائج بعد؛ جرّب كلمة أقصر.</p>';
      res.forEach(function (r) {
        var b = document.createElement('button');
        b.className = 'btn ghost'; b.style.cssText = 'display:block;width:100%;margin:6px 0;text-align:start';
        b.textContent = r.label;
        b.onclick = function () { closeSheet(); r.go(); };
        out.appendChild(b);
      });
    };
  };
  var pomo = null;
  window.pomodoro = function (mins) {
    if (pomo) { clearTimeout(pomo); pomo = null; toast('أوقف مؤقت التركيز'); return; }
    toast('بدأ تركيز ' + mins + ' دقيقة؛ تعلم بهدوء، وسننبهك عند الانتهاء');
    pomo = setTimeout(function () {
      pomo = null;
      earnPoints(5, 'جلسة تركيز مكتملة', true);
      if (document.querySelector('#sheetRoot .sheet,#viewer')) toast('أكملت جلسة التركيز: +5 نقاط تعلم');
      else sheet('good', 'أحسنت، أكملت جلسة تركيز', '<p>+5 نقاط تعلم. خذ استراحة قصيرة، اشرب ماء، ثم عد بنشاط. التعلم مجاني دائمًا والنقاط مكافأة.</p>', 'متابعة', closeSheet);
      if (typeof renderHud === 'function') renderHud();
    }, mins * 60000);
  };
  window.focusMode = function () {
    var on = document.body.classList.toggle('desk-focus');
    toast(on ? 'وضع التركيز: أخفينا الشريطين، اضغط F مرة أخرى للعودة' : 'خرجت من وضع التركيز');
  };
  window.shortcutsHelp = function () {
    sheet('info', 'اختصارات لوحة المفاتيح',
      '<p>Ctrl+K بحث شامل · ؟ هذه المساعدة · F وضع التركيز · Ctrl+1..6 تنقل (6 إعدادات) · Ctrl+P طباعة · F11 ملء الشاشة · Esc إغلاق القائمة · 1-5 اختيار إجابة · Ctrl +/- تكبير.</p>' +
      '<p><button class="btn gold" onclick="closeSheet();desktopSearch()">بحث شامل</button> ' +
      '<button class="btn ghost" onclick="closeSheet();pomodoro(25)">تركيز 25 دقيقة</button> ' +
      '<button class="btn ghost" onclick="closeSheet();focusMode()">وضع التركيز</button></p>',
      'تم', closeSheet);
  };
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    var typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      if (document.querySelector('#sheetRoot .sheet,#viewer')) return;
      e.preventDefault(); window.desktopSearch(); return;
    }
    if (typing || document.querySelector('#sheetRoot .sheet,#viewer')) return;
    if (e.key === '?' || e.key === '؟') { e.preventDefault(); window.shortcutsHelp(); }
    else if (e.key === 'f' || e.key === 'F') { window.focusMode(); }
  });
})();

/* الكتاب المصور: كل شيء في الشريط العلوي كقارئ PDF في كروم —
   سهم السابق وسهم التالي متعاكسان، مكان رقم الصفحة، ومكان البحث.
   لا ورقة سفلية ثابتة داخل الصفحة تحجبها (خطأ فادح صححه حمزة). */
(function () {
  var TOTAL = 756;
  function pad(n) { return String(n).padStart(3, '0'); }
  function syncBar(n) {
    var v = document.querySelector('#viewer'); if (!v) return;
    var inp = v.querySelector('#viewerPageInput'); if (inp && document.activeElement !== inp) inp.value = n;
    var prev = v.querySelector('#bookPrev'), next = v.querySelector('#bookNext');
    if (prev) { prev.disabled = n <= 1; prev.onclick = function () { window.openBookPage(n - 1); }; }
    if (next) { next.disabled = n >= TOTAL; next.onclick = function () { window.openBookPage(n + 1); }; }
    var t = v.querySelector('#viewerTitle'); if (t) t.textContent = 'الكتاب — صفحة ' + n + ' من ' + TOTAL;
  }
  function buildBar(n) {
    var v = document.querySelector('#viewer'); if (!v) return;
    var bar = v.querySelector('.viewer-bar'); if (!bar || bar.querySelector('.book-topbar')) return;
    var hint = bar.querySelector('.pinch-hint'); if (hint) hint.remove();
    var tb = document.createElement('div');
    tb.className = 'book-topbar'; tb.setAttribute('role', 'toolbar');
    tb.setAttribute('aria-label', 'أدوات الكتاب: الصفحة السابقة والتالية ورقم الصفحة والبحث');
    // في العربية التالي يسارًا والسابق يمينًا: سهمان متعاكسان كقارئ PDF
    tb.innerHTML =
      '<button type="button" id="bookPrev" class="book-arrow" aria-label="الصفحة السابقة" title="الصفحة السابقة (سهم يمين)"><span aria-hidden="true">›</span> السابقة</button>' +
      '<label class="book-pagebox">صفحة <input id="viewerPageInput" type="text" pattern="[0-9٠-٩]*" min="1" max="' + TOTAL + '" inputmode="numeric" value="' + n + '" aria-label="رقم الصفحة من 1 إلى ' + TOTAL + '"> من ' + TOTAL + '</label>' +
      '<button type="button" id="bookNext" class="book-arrow" aria-label="الصفحة التالية" title="الصفحة التالية (سهم يسار)">التالية <span aria-hidden="true">‹</span></button>' +
      '<label class="book-searchbox"><span class="sr-only">ابحث في نص الكتاب</span>' +
      '<input id="viewerBookSearch" type="search" placeholder="ابحث في الكتاب (يفتح الفصل نصيًا)…" autocomplete="off" aria-controls="viewerBookResults" aria-label="ابحث في نص الكتاب"></label>' +
      '<div id="viewerBookResults" class="book-results" aria-live="polite"></div>';
    var close = bar.querySelector('#viewerClose');
    if (close) bar.insertBefore(tb, close); else bar.appendChild(tb);
    var res = tb.querySelector('#viewerBookResults');
    var bodyEl = v.querySelector('#viewerBody');
    if (res && bodyEl) v.insertBefore(res, bodyEl); // النتائج تدفع الصفحة ولا تحجبها
    var inp = tb.querySelector('#viewerPageInput');
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); inp.dataset.committed = inp.value; window.openBookPage(inp.value); }
    });
    inp.addEventListener('change', function () {
      if (inp.dataset.committed === inp.value) return;
      inp.dataset.committed = inp.value; window.openBookPage(inp.value);
    });
    var s = tb.querySelector('#viewerBookSearch');
    s.addEventListener('input', function () {
      var q = s.value;
      var run = function () { if (typeof viewerBookSearch === 'function') viewerBookSearch(q); };
      if (typeof BOOK === 'undefined' && typeof loadScriptOnce === 'function') loadScriptOnce('book-data.js', function (ok) { if (ok) run(); });
      else run();
    });
    s.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); var r = tb.querySelector('#viewerBookResults'); if (r) r.innerHTML = ''; s.value = ''; }
    });
    syncBar(n);
  }
  window.openBookPage = function (n) {
    n = Math.floor(Number(String(n).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); })));
    if (!isFinite(n) || n < 1 || n > TOTAL) {
      if (typeof toast === 'function') toast('رقم صفحة غير صالح: أدخل رقمًا بين 1 و' + TOTAL);
      var cur = (typeof state !== 'undefined' && state.bookPage) || 1;
      var inp = document.querySelector('#viewerPageInput');
      if (inp) { inp.value = cur; inp.setAttribute('aria-invalid', 'true'); inp.focus(); inp.select(); }
      return;
    }
    state.bookPage = n; save();
    var v = document.querySelector('#viewer'), img = v && v.querySelector('#viewerBody img');
    if (v && img && v.dataset.book) {
      img.src = 'book-pages/p-' + pad(n) + '.webp'; img.alt = 'صفحة ' + n + ' من الكتاب';
      var surf = v.querySelector('.viewer-pinch'); if (surf && surf._pinchReset) surf._pinchReset();
      var body = v.querySelector('#viewerBody'); if (body) body.scrollTop = 0;
      buildBar(n); syncBar(n);
      return;
    }
    openViewer('الكتاب — صفحة ' + n + ' من ' + TOTAL,
      '<img src="book-pages/p-' + pad(n) + '.webp" alt="صفحة ' + n + ' من الكتاب">', 'book');
    var vv = document.querySelector('#viewer'); if (vv) vv.dataset.book = '1';
    buildBar(n);
    [n - 1, n + 1].forEach(function (m) { if (m >= 1 && m <= TOTAL) { var pre = new Image(); pre.src = 'book-pages/p-' + pad(m) + '.webp'; } });
  };
  document.addEventListener('keydown', function (e) {
    var v = document.querySelector('#viewer.book, #viewer[data-book="1"]');
    if (!v || !v.dataset.book) return;
    var tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if ((e.ctrlKey || e.metaKey) && (e.key === 'f' || e.key === 'F')) { var bs = v.querySelector('#viewerBookSearch'); if (bs) { e.preventDefault(); bs.focus(); bs.select(); } return; }
    var n = (typeof state !== 'undefined' && state.bookPage) || 1;
    if (e.key === 'ArrowLeft' || e.key === 'PageDown') { e.preventDefault(); window.openBookPage(Math.min(TOTAL, n + 1)); }
    else if (e.key === 'ArrowRight' || e.key === 'PageUp') { e.preventDefault(); window.openBookPage(Math.max(1, n - 1)); }
    else if (e.key === 'Home') { e.preventDefault(); window.openBookPage(1); }
    else if (e.key === 'End') { e.preventDefault(); window.openBookPage(TOTAL); }
  });
})();

/* الإعدادات صفحة تنقل كاملة كالمسار والتدريب والمكتبة، لا ورقة منبثقة */
(function () {
  function settingsPage() {
    closeSheet();
    var app = document.getElementById('app'); if (!app) return;
    app.innerHTML =
      '<button class="btn ghost" onclick="settingsBack()">عودة</button><div class="hero"><h1>الإعدادات</h1><p>المظهر والخط والخطة والتقدم — تُحفظ فورًا على جهازك</p></div>' +
      '<label class="book-search">ابحث في الإعدادات<input type="search" id="settingsSearch" placeholder="خط، مظهر، تذكير…" oninput="filterSettings(this.value)"></label>' +
      '<section class="settings-group card" data-k="مظهر ليلي خط حركة وصولية"><h2>المظهر والوصولية</h2>' +
      '<div class="settings-row" role="radiogroup" aria-label="المظهر">' +
      '<button class="btn ' + (state.theme !== 'dark' ? 'gold' : 'ghost') + '" role="radio" aria-posinset="1" aria-setsize="2" onkeydown="radioKeys(event)" data-choice="theme" data-val="light" aria-checked="' + (state.theme !== 'dark') + '" onclick="setTheme(\'light\')">وضع فاتح</button>' +
      '<button class="btn ' + (state.theme === 'dark' ? 'gold' : 'ghost') + '" role="radio" aria-posinset="2" aria-setsize="2" onkeydown="radioKeys(event)" data-choice="theme" data-val="dark" aria-checked="' + (state.theme === 'dark') + '" onclick="setTheme(\'dark\')">وضع ليلي أسود</button></div>' +
      '<p>حجم خط القراءة</p><div class="settings-row" role="radiogroup" aria-label="حجم خط القراءة">' +
      [16, 18, 20, 22, 24].map(function (n, i, arr) {
        return '<button class="btn ' + (state.readSize === n ? 'gold' : 'ghost') + '" role="radio" aria-posinset="' + (i + 1) + '" aria-setsize="' + arr.length + '" onkeydown="radioKeys(event)" data-choice="readSize" data-val="' + n + '" aria-checked="' + (state.readSize === n) + '" aria-label="حجم خط القراءة ' + n + '" onclick="setReadSize(' + n + ')">' + n + '</button>';
      }).join('') + '</div>' +
      '<p>تقليل الحركة والرسوم المتحركة</p>' + settingsToggle('تقليل الحركة', !!state.reduceMotion, 'setReduceMotion') +
      '</section>' +
      '<section class="settings-group card" data-k="هدف تذكير مباراة خطة"><h2>خطتك</h2>' +
      '<p>هدفك اليومي (نقاط خبرة)</p><div class="settings-row" role="radiogroup" aria-label="الهدف اليومي">' +
      [10, 20, 30, 50].map(function (m, i, arr) {
        return '<button class="btn ' + (state.goal === m ? 'gold' : 'ghost') + '" role="radio" aria-posinset="' + (i + 1) + '" aria-setsize="' + arr.length + '" onkeydown="radioKeys(event)" data-choice="goal" data-val="' + m + '" aria-checked="' + (state.goal === m) + '" onclick="setGoalSetting(' + m + ')">' + m + ' نقطة</button>';
      }).join('') + '</div>' +
      '<p>تاريخ المباراة ووقت تذكير يومي داخل التطبيق فقط</p>' +
      '<div class="settings-row"><input type="date" id="examDateSetting" class="date-input" value="' + esc(state.examDate || '') + '" aria-label="تاريخ المباراة">' +
      '<input type="time" id="reminderSetting" class="date-input" value="' + esc(state.reminderTime || '') + '" aria-label="وقت التذكير اليومي"></div>' +
      '<button class="btn ghost" onclick="savePlanSettings()">حفظ الخطة</button></section>' +
      '<section class="settings-group card" data-k="نقاط تقدم تصدير استيراد إعادة تعيين خصوصية"><h2>النقاط والتقدم والخصوصية</h2>' +
      '<div class="settings-row"><button class="btn ghost" onclick="supportSheet()">نقاط التعلم وسجلها</button></div>' +
      '<p class="meta">تقدمك وأخطاؤك ونقاطك محفوظة على جهازك فقط ولا تُرسل إلى خادم، ولا حساب ولا تحليلات. نسخة سطح المكتب دون أي تتبع، ودون صوت إطلاقًا.</p>' +
      '<p>تقدمك المحلي</p><div class="settings-row">' +
      '<button class="btn ghost" onclick="exportProgress()">تصدير التقدم</button>' +
      '<button class="btn ghost" onclick="importProgress()">استيراد التقدم</button></div>' +
      '<button class="btn ghost" style="margin-top:10px" onclick="resetProgressConfirm()">إعادة تعيين التقدم…</button></section>';
    window.scrollTo(0, 0);
    var h = app.querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  var returnView = 'home', returnScroll = 0, returnHtml = '', returnNav = '';
  window.settingsBack = function () {
    var app = document.getElementById('app');
    if (returnHtml && app) {
      app.innerHTML = returnHtml;
      if (typeof bindPinchAll === 'function') bindPinchAll();
      document.querySelectorAll('#bottomNav button').forEach(function (b) {
        var on = b.dataset.view === returnNav;
        b.classList.toggle('active', on);
        if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
    } else origShow(returnView || 'home');
    setTimeout(function () { window.scrollTo(0, returnScroll || 0); var sp2 = document.getElementById('settingsPill'); if (sp2) sp2.focus({ preventScroll: true }); }, 60);
  };
  window.settingsPage = settingsPage;
  var nav = document.getElementById('bottomNav');
  var btn = null;
  if (nav && !nav.querySelector('[data-view="settings"]')) {
    btn = document.createElement('button');
    btn.dataset.view = 'settings';
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/></svg>الإعدادات';
    btn.onclick = function () { window.show('settings'); };
    nav.appendChild(btn);
  }
  var origShow = window.show;
  window.show = function (v) {
    if (v === 'settings') {
      if (typeof quizCtx !== 'undefined' && quizCtx && quizCtx.timer) { if (typeof toast === 'function') toast('أنت في محاكاة مؤقتة؛ أنهها أو اخرج منها أولًا حتى لا تضيع جلستك'); return; }
      if (typeof view !== 'undefined' && view !== 'settings') {
        returnView = view; returnScroll = window.scrollY || 0;
        var app0 = document.getElementById('app');
        returnHtml = app0 ? app0.innerHTML : '';
        var act = document.querySelector('#bottomNav button.active');
        returnNav = act ? act.dataset.view : view;
      }
      document.querySelectorAll('#bottomNav button').forEach(function (b) {
        var on = b.dataset.view === 'settings';
        b.classList.toggle('active', on);
        if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
      settingsPage();
      return;
    }
    return origShow(v);
  };
  var sp = document.getElementById('settingsPill');
  if (sp) sp.onclick = function () { window.show('settings'); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.querySelector('#bottomNav [data-view="settings"].active') && !document.querySelector('#sheetRoot .sheet,#viewer')) {
      e.preventDefault(); e.stopPropagation(); window.settingsBack();
    }
  }, true);
})();

/* ===== 1.0.0.0.3: عارض كتاب/لوحات سلس حول المؤشر ===== */
(function () {
  var origOpenViewer = window.openViewer;
  function setupViewer() {
    var v = document.querySelector('#viewer'); if (!v || v.dataset.deskZoom) return;
    var body = v.querySelector('#viewerBody'), img = body && body.querySelector('img');
    if (!body || !img) return;
    v.dataset.deskZoom = '1';
    if (document.fullscreenElement === v) document.exitFullscreen().catch(function () {});
    var controls = body.querySelector('.viewer-controls');
    var stage = document.createElement('div'); stage.className = 'desk-stage';
    stage.setAttribute('aria-label', 'منطقة عرض الصورة: عجلة الفأرة للتكبير حول المؤشر، والسحب للتحريك');
    var inner = document.createElement('div'); inner.className = 'desk-stage-inner';
    img.draggable = false; img.classList.remove('pinch-target'); img.style.transform = '';
    inner.appendChild(img); stage.appendChild(inner);
    body.insertBefore(stage, body.firstChild);
    body.querySelectorAll('.viewer-pinch,.book-sheet').forEach(function (el) { el.remove(); });
    if (controls) body.appendChild(controls);
    var hint = v.querySelector('.pinch-hint');
    if (hint) hint.textContent = 'عجلة الفأرة: تكبير سلس حول المؤشر · السحب: تحريك · نقرة مزدوجة: ملاءمة/تكبير';
    var bar = v.querySelector('.viewer-bar'), close = v.querySelector('#viewerClose');
    var zb = document.createElement('div'); zb.className = 'viewer-zoombar';
    zb.setAttribute('role', 'toolbar'); zb.setAttribute('aria-label', 'أدوات تكبير الصورة');
    zb.innerHTML =
      '<button type="button" data-z="out" aria-label="تصغير">−</button>' +
      '<span class="zoom-pct" aria-live="polite">100%</span>' +
      '<button type="button" data-z="in" aria-label="تكبير">+</button>' +
      '<button type="button" data-z="page">ملاءمة الصفحة</button>' +
      '<button type="button" data-z="width">ملاءمة العرض</button>' +
      '<button type="button" data-z="full" aria-label="ملء الشاشة">ملء الشاشة</button>';
    if (close) bar.insertBefore(zb, close); else bar.appendChild(zb);
    var pct = zb.querySelector('.zoom-pct');
    var st = { scale: 1, fit: 1, mode: 'page', anim: 0 };
    v._deskZoom = st;
    function natural() { return { w: img.naturalWidth || 1000, h: img.naturalHeight || 1400 }; }
    function fitScale(mode) {
      var n = natural(), aw = Math.max(120, stage.clientWidth - 28), ah = Math.max(120, stage.clientHeight - 28);
      return mode === 'width' ? aw / n.w : Math.min(aw / n.w, ah / n.h);
    }
    function render() {
      var n = natural();
      img.style.width = Math.round(n.w * st.scale) + 'px';
      img.style.height = Math.round(n.h * st.scale) + 'px';
      inner.style.minWidth = Math.max(stage.clientWidth, n.w * st.scale + 28) + 'px';
      inner.style.minHeight = Math.max(stage.clientHeight, n.h * st.scale + 28) + 'px';
      pct.textContent = Math.round(st.scale * 100) + '%';
    }
    function setScale(next, fx, fy, animate, keepMode) {
      if (!keepMode) st.mode = 'manual';
      st.fit = fitScale('page');
      next = Math.min(4, Math.max(st.fit * 0.45, next));
      var rect = img.getBoundingClientRect();
      if (fx == null) { var sr = stage.getBoundingClientRect(); fx = sr.left + sr.width / 2; fy = sr.top + sr.height / 2; }
      var ox = rect.width ? (fx - rect.left) / rect.width : .5;
      var oy = rect.height ? (fy - rect.top) / rect.height : .5;
      var from = st.scale, start = performance.now();
      cancelAnimationFrame(st.anim);
      var reduced = document.body.classList.contains('reduce-motion');
      function frame(now) {
        var k = animate && !reduced ? Math.min(1, (now - start) / 170) : 1;
        var e = 1 - Math.pow(1 - k, 3);
        st.scale = Math.exp(Math.log(from) + (Math.log(next) - Math.log(from)) * e);
        render();
        var r2 = img.getBoundingClientRect();
        stage.scrollLeft += (r2.left + ox * r2.width) - fx;
        stage.scrollTop += (r2.top + oy * r2.height) - fy;
        if (k < 1) st.anim = requestAnimationFrame(frame);
      }
      st.anim = requestAnimationFrame(frame);
    }
    function applyFit(mode) { st.mode = mode; setScale(fitScale(mode), null, null, true, true); }
    st.reset = function () { applyFit('page'); };
    zb.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var z = b.dataset.z;
      if (z === 'in') setScale(st.scale * 1.3, null, null, true);
      else if (z === 'out') setScale(st.scale / 1.3, null, null, true);
      else if (z === 'page' || z === 'width') applyFit(z);
      else if (z === 'full') {
        if (document.fullscreenElement === v) document.exitFullscreen().catch(function () {});
        else if (v.requestFullscreen) v.requestFullscreen().catch(function () {});
      }
    });
    stage.addEventListener('wheel', function (e) {
      if (e.shiftKey) return;
      e.preventDefault();
      var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientHeight : 1);
      setScale(st.scale * Math.exp(-d * 0.0016), e.clientX, e.clientY, false);
    }, { passive: false });
    stage.addEventListener('dblclick', function (e) {
      e.preventDefault();
      var fit = fitScale('page');
      setScale(st.scale > fit * 1.15 ? fit : Math.min(2, fit * 2.6), e.clientX, e.clientY, true);
    });
    var pointers = new Map(), drag = null, pinch = null;
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button,details,input')) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      if (pointers.size === 2) {
        var a = [...pointers.values()];
        pinch = { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), scale: st.scale };
        drag = null;
      } else drag = { x: e.clientX, y: e.clientY, sl: stage.scrollLeft, st: stage.scrollTop };
      stage.classList.add('dragging');
    });
    stage.addEventListener('pointermove', function (e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pointers.size === 2) {
        var a = [...pointers.values()];
        var d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
        setScale(pinch.scale * d / Math.max(1, pinch.d),
          (a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2, false);
      } else if (drag) {
        stage.scrollLeft = drag.sl - (e.clientX - drag.x);
        stage.scrollTop = drag.st - (e.clientY - drag.y);
      }
    });
    function endPointer(e) {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = null;
      if (!pointers.size) { drag = null; stage.classList.remove('dragging'); }
    }
    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', endPointer);
    v.addEventListener('keydown', function (e) {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
      if (e.key === '+' || e.key === '=') { e.preventDefault(); setScale(st.scale * 1.25, null, null, true); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); setScale(st.scale / 1.25, null, null, true); }
      else if (e.key === '0') { e.preventDefault(); applyFit('page'); }
      else if (e.key === '1') { e.preventDefault(); setScale(1, null, null, true); }
    });
    var lastSrc = img.getAttribute('src');
    new MutationObserver(function () {
      var src = img.getAttribute('src');
      if (src !== lastSrc) { lastSrc = src; if (img.complete) st.reset(); }
    }).observe(img, { attributes: true, attributeFilter: ['src'] });
    img.addEventListener('load', function () { if (st.mode === 'manual') render(); else st.reset(); });
    if (window.ResizeObserver) {
      var first = true;
      new ResizeObserver(function () {
        if (first) { first = false; return; }
        if (st.mode === 'page' || st.mode === 'width') applyFit(st.mode);
        else render();
      }).observe(stage);
    }
    if (img.complete && img.naturalWidth) st.reset();
    else render();
  }
  window.openViewer = function (title, html, kind) {
    origOpenViewer(title, html, kind);
    setupViewer();
  };
  window.deskViewerSetup = setupViewer;
})();

/* ===== نقاط التعلم: لوحة منظمة، لا خصم ولا بوابة ===== */
(function () {
  function ledgerHtml() {
    var rows = (state.pointsLedger || []).slice(-30).reverse();
    if (!rows.length) return '<p class="meta">لا حركات بعد؛ أكمل درسًا أو أصلح خطأ وستظهر هنا.</p>';
    return '<div class="ledger">' + rows.map(function (e) {
      var out = e.direction === 'out';
      return '<div class="ledger-row"><div><b>' + esc(e.reason || 'حركة نقاط') + '</b>' +
        '<small>' + esc(e.d || '') + ' · الرصيد بعدها ' + normalizePointsValue(e.balance) + '</small></div>' +
        '<span class="ledger-delta ' + (out ? 'out' : 'in') + '">' + (out ? '−' : '+') +
        normalizePointsValue(e.delta) + '</span></div>';
    }).join('') + '</div>';
  }
  window.pointsWalletSheet = function () {
    ensurePointsDay(); save();
    var used = state.awarded && state.awarded['luck:' + today()];
    var goalPct = Math.min(100, Math.round((state.todayXp || 0) / Math.max(1, state.goal || 30) * 100));
    var due = Object.values(state.srs || {}).filter(function (x) { return x.due <= today(); }).length;
    var mistakes = Object.keys(state.mistakes || {}).length;
    sheet('info', 'نقاط التعلم',
      '<div class="points-hero">' +
      '<div class="points-stat"><b>' + pointsBalance() + '</b><span>رصيد النقاط</span></div>' +
      '<div class="points-stat"><b>' + (state.todayXp || 0) + '/' + (state.goal || 30) + '</b><span>هدف اليوم</span></div>' +
      '<div class="points-stat"><b>' + (state.streak || 0) + '</b><span>أيام السلسلة</span></div>' +
      '<div class="points-stat"><b>' + (state.hearts || 0) + '</b><span>قلوب الإصلاح</span></div>' +
      '<div class="points-stat"><b>' + (state.gems || 0) + '</b><span>الجواهر</span></div></div>' +
      '<p><b>التعلم لا يتوقف أبدًا:</b> كل الدروس والدروس المعمقة والمحاكاة والتشخيص والكتاب والخرائط واللوحات مجانية دائمًا، ولو صار رصيدك صفرًا. النقاط مكافأة إنجاز وسجل تقدم، لا بوابة ولا خصم على الأخطاء.</p>' +
      '<div class="points-progress" role="progressbar" aria-label="تقدم هدف اليوم" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + goalPct + '"><i style="width:' + goalPct + '%"></i></div>' +
      '<p class="meta">أنجزت ' + goalPct + '% من هدف اليوم · بطاقات مراجعة مستحقة: ' + due + ' · أخطاء للإصلاح: ' + mistakes + '</p>' +
      '<h3>كيف تكسب؟</h3><div class="points-grid">' +
      '<div class="points-method"><h4>الإجابة والإكمال</h4><p>إجابة صحيحة +1 حتى 30 يوميًا، وإكمال درس أو اختبار مكافآت إضافية بسقف يومي واضح.</p></div>' +
      '<div class="points-method"><h4>الإصلاح والمراجعة</h4><p>إصلاح الأخطاء وبطاقات المراجعة يكسبانك؛ الخطأ نفسه لا يخصم شيئًا أبدًا.</p></div>' +
      '<div class="points-method"><h4>السلسلة والحد الأدنى</h4><p>سلسلة يومية +' + POINTS.streak + '، وحد أدنى يومي يرفع الرصيد إلى ' + POINTS.dailyFloor + ' إن نقص عنه.</p></div>' +
      '<div class="points-method"><h4>ضربة الحظ التعليمية</h4><p>سؤال مفاجئ واحد يوميًا بلا رهان وبلا خسارة: الصواب مكافأة أكبر، والمحاولة +2 مع التعليل.</p></div></div>' +
      '<div class="points-actions">' +
      '<button class="btn gold" id="luckBtn" ' + (used ? 'disabled' : '') + '>' +
        (used ? 'ضربة الحظ: استُعملت اليوم' : 'ضربة حظ تعليمية اليوم') + '</button>' +
      '<button class="btn ghost" id="recoverBtn">أصلح أخطائي واكسب</button>' +
      '<button class="btn ghost" id="reviewBtn">بطاقات المراجعة' + (due ? ' (' + due + ')' : '') + '</button></div>' +
      '<h3>سجل النقاط</h3>' + ledgerHtml() +
      '<p class="meta">النقاط داخل مُتقِن فقط: لا تُشترى ولا تُحوَّل ولا تُسحب ولا قيمة نقدية لها.</p>',
      'متابعة التعلم', closeSheet);
    var lb = document.getElementById('luckBtn');
    if (lb && !used) lb.onclick = window.luckStrike;
    var rb = document.getElementById('recoverBtn');
    if (rb) rb.onclick = function () { closeSheet(); if (mistakes) quiz('mistakes'); else show('exam'); };
    var rv = document.getElementById('reviewBtn');
    if (rv) rv.onclick = function () { closeSheet(); if (due) review(); else show('exam'); };
  };
  window.supportSheet = window.pointsWalletSheet;
  var sp = document.getElementById('streakPill');
  if (sp) sp.onclick = function () {
    var free = state.freeFreezeWeek !== today().slice(0, 8);
    sheet('info', 'سلسلة الأيام',
      '<div class="points-hero">' +
      '<div class="points-stat"><b>' + (state.streak || 0) + '</b><span>أيام السلسلة</span></div>' +
      '<div class="points-stat"><b>' + (state.freezes || 0) + '</b><span>حمايات متاحة</span></div>' +
      '<div class="points-stat"><b>' + (state.xp || 0) + '</b><span>نقاط الخبرة</span></div>' +
      '<div class="points-stat"><b>' + (state.gems || 0) + '</b><span>الجواهر</span></div></div>' +
      '<p>هدف اليوم ' + (state.goal || 30) + ' نقطة، أنجزت منها ' + (state.todayXp || 0) +
      '. حماية السلسلة تحفظ سلسلتك يوم غياب واحد، وأول حماية كل أسبوع مجانية.</p>' +
      '<div class="points-actions"><button class="btn gold" onclick="buyFreeze()">' +
      (free ? 'أضف حماية سلسلة مجانية هذا الأسبوع' : 'حماية سلسلة إضافية · 50 جوهرة') + '</button></div>',
      'حسنًا', closeSheet);
  };
})();

/* ===== بحث شامل حقيقي + بحث خرائط موضعي بلا إعادة بناء ===== */
(function () {
  function norm(x) { return typeof normAr === 'function' ? normAr(x || '') : String(x || ''); }
  function collect(q) {
    var nq = norm(q.trim()); if (nq.length < 2) return [];
    var has = function (x) { return x && norm(x).indexOf(nq) >= 0; };
    var out = [];
    try { TRACKS.forEach(function (t) { t.units.forEach(function (u) { u.lessons.forEach(function (l) {
      if (has(l.title)) out.push({ label: 'درس: ' + l.title, go: function () { lesson(t.id, u.id, l.id); } });
    }); }); }); } catch (e) {}
    try { (typeof DEEP_LESSONS !== 'undefined' ? DEEP_LESSONS : []).forEach(function (l, i) {
      if (has(l.title)) out.push({ label: 'درس معمق: ' + l.title, go: function () { show('library'); setTimeout(function () { deepLesson(i); }, 80); } });
    }); } catch (e) {}
    try { (typeof PLATE_LIST !== 'undefined' ? PLATE_LIST : []).forEach(function (p, i) {
      if (has(p[1] + ' ' + p[2])) out.push({ label: 'لوحة: ' + p[1] + ' — ' + p[2], go: function () { openPlate(i); } });
    }); } catch (e) {}
    try { (typeof MAPS !== 'undefined' ? MAPS : []).forEach(function (m, i) {
      if (has(m.title + ' ' + m.desc)) out.push({ label: 'خريطة: ' + m.title, go: function () { openBoard(i); } });
    }); } catch (e) {}
    try { if (typeof BOOK !== 'undefined') BOOK.forEach(function (part, pi) {
      (part.chapters || []).forEach(function (ch, ci) {
        if (has(ch.title)) out.push({ label: 'كتاب: ' + ch.title, go: function () { openChapter(pi, ci); } });
      });
    }); } catch (e) {}
    ['المظهر والخط', 'هدف اليوم والتذكير', 'نقاط التعلم', 'تصدير التقدم واستيراده'].forEach(function (s) {
      if (has(s)) out.push({ label: 'إعدادات: ' + s, go: function () { show('settings'); } });
    });
    try { (typeof QUESTIONS !== 'undefined' ? QUESTIONS : []).forEach(function (x) {
      if (out.length < 40 && has(x.q)) out.push({ label: 'سؤال: ' + x.q.slice(0, 90),
        go: function () { show('exam'); setTimeout(function () {
          var inp = document.querySelector('#qSearch,input[type=search]');
          if (inp) { inp.value = x.q.slice(0, 40); inp.dispatchEvent(new Event('input', { bubbles: true })); }
        }, 120); } });
    }); } catch (e) {}
    return out.slice(0, 40);
  }
  window.desktopSearch = function () {
    if (document.querySelector('#sheetRoot .sheet,#viewer')) return;
    sheet('info', 'بحث شامل في مُتقِن',
      '<label class="book-search">ابحث في الدروس والمعمقة واللوحات والخرائط والكتاب والأسئلة والإعدادات' +
      '<input type="search" id="deskSearch" placeholder="مثال: الحماية، الأطلس، ديداكتيك…" autocomplete="off"></label>' +
      '<div id="deskSearchOut"><p class="meta">اكتب حرفين على الأقل. اختصار البحث: Ctrl+K</p></div>',
      'إغلاق', closeSheet);
    var inp = document.getElementById('deskSearch'), out = document.getElementById('deskSearchOut');
    if (!inp) return; inp.focus();
    var timer = null;
    function run() {
      var res = collect(inp.value);
      out.innerHTML = res.length ? '' : '<p class="meta">لا نتائج بعد؛ جرّب كلمة أقصر أو بلا همزات.</p>';
      res.forEach(function (r) {
        var b = document.createElement('button');
        b.className = 'btn ghost'; b.style.cssText = 'display:block;width:100%;margin:6px 0;text-align:start';
        b.textContent = r.label;
        b.onclick = function () { closeSheet(); r.go(); };
        out.appendChild(b);
      });
    }
    inp.oninput = function () { clearTimeout(timer); timer = setTimeout(run, 140); };
    if (typeof loadScriptOnce === 'function') {
      if (typeof MAPS === 'undefined') loadScriptOnce('maps-data.js', function () { if (inp.value) run(); });
      if (typeof BOOK === 'undefined') loadScriptOnce('book-data.js', function () { if (inp.value) run(); });
    }
  };
  function bindMapSearch() {
    var inp = document.getElementById('mapSearch');
    if (!inp || inp.dataset.deskBound) return;
    inp.dataset.deskBound = '1';
    inp.removeAttribute('oninput');
    var timer = null;
    inp.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var nq = norm(inp.value.trim()), shown = 0;
        document.querySelectorAll('.map-card').forEach(function (card) {
          var ok = !nq || norm(card.textContent).indexOf(nq) >= 0;
          card.style.display = ok ? '' : 'none';
          if (ok) shown++;
        });
        var meta = inp.closest('.searchbar') && inp.closest('.searchbar').querySelector('.meta');
        if (meta) meta.textContent = shown + ' خريطة مطابقة · تقدم محفوظ لكل خريطة';
      }, 120);
    });
  }
  new MutationObserver(bindMapSearch).observe(document.getElementById('app'),
    { childList: true, subtree: false });
  bindMapSearch();
})();
