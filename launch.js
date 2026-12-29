/* Shared by index.html (students), teacher.html (test version) and guest.html (sample, no sign-in). Each page sets WD first. */
(function () {
  'use strict';
  var q = new URLSearchParams(location.search), ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var KEY = 'wd-setup-' + WD.page;
  function get(store, k) { try { return window[store].getItem(k); } catch (e) { return null; } }
  function put(store, k, v) { try { window[store].setItem(k, v); } catch (e) { /* private mode */ } }

  // Through this address Google asks for the school account. Without it, a browser with only a personal account gets "unable to open the file".
  var SCHOOL = 'https://accounts.google.com/AccountChooser?hd=gafl.hs.kr&continue=' + encodeURIComponent(WD.app);
  var APP = WD.teacher || WD.guest ? WD.app : SCHOOL;

  // ---------- The app's own loading scene: the whale at night ----------
  // Copied from the app without changes (Sprites.html: whale_nap, whale_sleep, whale, z; App.html: SleepScene, bandSky, drawWhale). When it changes there, change it here too: test_night.js compares the two.
  var ART = {
    nap: {"p":"1B2D4F4A6FB51726447D9BD62E4E7EBFDDEAEAF4F8F2D38B3B5D97F5AA83243C64EFF1EF8FBFD9284162","f":[".456a.36a2.3a2bc.34ad2c.ab3c.34ad3cb4c.34ad2b6c.5a9.19ad2b2eb4c.3a2d7b2ca.18cb3eb3c.2a2d4f3b6c.18cb6ca2d6b10c.18cb7d3fdb5gb7c.18cb5d4b16c.18cb3d2b5gb2hb11c.18cidb22c.19cb15gb7c.19aib4gb4gb13c.19cb8e4b3j2b3klc.21cb6ed2b2el5k2lic.22cb5mdb3ml8c.24cbl2mdb3iml4f2l2n.25cbmdb3iemfl5fn.27cdb3im2l2f2l2n2.28adb2imlf4ln2.29adbiecnbl3n2.31abiec.ai2en.33aic2.ai2ec.35c.4cac.42c.193",".497a2.41adbc.35a2.2ab3c.34ad2cab5c.6a9.18adb8c.4a2d7b2ca.16ab5eb2c.3a2d4f3b6c.15ab5eb2ca.ad6b10c.15c2b8cd3fdb5gb7c.16c2b6d4b16c.17cb4d2b5gb2hb11c.17cbidb22c.18cib15gb7c.19cib4gb4gb13c.19cb8e4b3j2b3klc.21cb6ed2b2el5k2lic.22cb4ed2b3ml8c.24cbl2mdb3iml4f2l2n.25cbmdb2i2emfl5fn.27cdb2iem2l2f2l2n2.27adb2iemlf4ln2.28adbiec2nbl3n2.30abic2.2ai2en.33c2.3abiec.40cec.42c.193",".496a.42adc.40adb2c.35a.3ab4c.7a9.17adca2b5c.5a2d7b2ca.15ab5eb3c.3a2d4f3b6c.14ab5eb2ca2.ad6b10c.14cb10cd3fdb5gb7c.13ab10d4b16c.13c4b4id2b5gb2hb11c.16c2i2db22c.18cib15gb7c.19cib4gb4gb13c.19cb8e4b3j2b3klc.21cb6ed2b2el5k2lic.22cb4ed2b3ml8c.24cbl2mdb3iml4f2l2n.25cbmdb3iemfl5fn.27cdb2i2m2l2f2l2n2.27adb2iemlf4ln2.28adb2ic2n2bl2an.30abiec.3ai2ec.32c3.3abiec.39aiec.41c2.192",".495a2.41ad2c.40ab3c.35a2.2ab4c.8a8.17adbcab5c.6a2d7bc.16ab6eb2c.4a2d3f3b5ca.15cb5eb2ca4d6b9c.14ab11d3fdb5gb7c.14cb9d4b16c.14c4b3id2b5gb2hb11c.17ci2db22c.18cib15gb7c.19cib4gb4gb12ic.19cb8e4b3j2b3klc.21cb6ed2b2el5k2lic.22cb5mdb3ml8c.24cbl2mdb3iml4f2l2n.25cbmdb3iemfl5fn.27cedb2ieml2f2l2n2.28adb2im2f4n3.29adb2icn3i2ec.31ab2ic.2abiec.32aiec.3ai2ec.33c2.4aiec.40aec.42c.148",".453a.42adc.40adb2c.35a5b4c.33ad2b7c.7a7.19ab5eb3c.5a2d7ca.18cb4eb2c.4a2d3f3b5ca.16ab8ca3d6b9c.16c2b8d3fdb5gb7c.17c2b5d4b16c.18cb2id2b5gb2hb11c.18cidb22c.18aib15gb7c.19cib4gb4gb12ic.19cb8e4b3j2b3klc.21cb6ed2b2el5k2lic.22cb5mdb3ml8c.24cbl2mdb3iml4f2lic.25cblmdb2iemfl5fc.27cndb2i2ml2f2ln3.29adb2imf4en.32ab2icn2i2ec.32adbic.2ai2ec.32abic.2abiec.34c2.3ai2ec.39aiec.41c2.147",".412a.36a.5abc.34adc.3ab2c.34ad2ca2b3c.34ad3b5c.34ad2b2eb4c.5a7.21ab4eb3c.4a2d7ca.20cb6c.3a2d3f3db4ca.19cb6ca2d6b9c.19cb6d3fdb5gb7c.19cb4d4b16c.19cb2d2b5gb2hb11c.18aidb22c.19cb15gb7c.19aib4gb4gb12ic.19cb8e4b3j2b3klc.21cb6ed2b2el5k2lic.22cb5mdb3ml8c.24cbl2mdb3iml4f2ln.26cblmdb2i2mfl5fn.27cnmb3iml2f2ln3.30nb2imf4en.32adb2en2i2ec.33ab2icabi2c.34abic.abiec.34aic.2ai2c.36c.3aeac.41c2.147",".406a.42adc.4a2.35ad2c.2ab2c.34ad3cab3c.34ad2b6c.34adb3eb3c.5a7.23cb3eb3c.3a2d7ca.22cb5c.2a2d3f3b5ca.20ab5ca2d6b9c.20cb5d3fdb5gb7c.19ab4d4b16c.19cb2d2b5gb2hb11c.18abdb22c.19cb15gb7c.20cb4gb4gb12ic.19ab8e4b3j2b3klc.21cb6ed2b2el5k2lic.22cb5mdb3ml8c.24cbl2mdb3iml4f2lic.25cblmdb2i2mfl5fc.27cnmb3iml2f2ln3.29adb2imf4n2.32adbienbi2ec.33ab2icai2ec.33adbic.aiec.35cic.ai2ac.36c.3c3.191",".406a.42adc.5a.35ad2c.2a2bc.34ad3cab3c.34ad2b6c.33ad2b2eb4c.5a8.21cb3eb4c.3a2d7bc.21cb6c.2a2d3f3b5ca.20cb4ca3d6b9c.20cb5d3fdb5gb7c.19ab4d4b16c.19cb2d2b5gb2hb11c.18abdb22c.19cb15gb7c.19aib4gb4gb12ic.19cb8e4b3j2b3klc.21cb6ed2b2el5k2lic.22cb5mdb3ml8c.24cbl2mdb3iml4f2l2n.25cblmdb2iemfl5fn.27cedb2ieml2f2l2n2.29cb2iemf4n3.30adb2icni2en.33ab2icabiec.34abic.ai2c.36c2.2aeac.41c2.192"],"eyes":[[33,20]],"w":44,"h":40},
    sleep: {"p":"1B2D4F7D9BD61726444A6FB52E4E7EBFDDEAEAF4F8F2D38B0F1A303B5D97F5AA83243C64EFF1EF8FBFD9284162","d":".168a.24a.5abc.22abc.3ad2c.22ab2ca2d3c.22ab3d5c.22ab2d7c.5a7.9ad4ed3c.4a2b7ca.8cd3ed2c.3a2b3f3d5ca.7cd6ca2b6d9c.7cd6b3fbd5gd7c.7cd3b4d17c.7cdb3d5gd2hd11c.6abd23c.7cd15gdi3d3c.7ad5gd4gd12jc.7cd8e4d3k2d2jlmc.9cd6eb2d2em5l2mjc.10cd5nbd3nm8c.12cdm2nbd3jnm4f2mo.14cdnbdbdjenfm5fo.15cob2djn2m2f2mo3.16abd2jcmf3o3.18abd2jc.o4.21ad2ec.27ajec.29c2.50"},
    whale: {"p":"1B2D4F7D9BD61726444A6FB52E4E7EBFDDEAEAF4F8F2D38BF3EEE60F1A303B5D97F5AA83243C64EFF1EF8FBFD9284162","d":".168a.24a.5abc.22abc.3ad2c.22ab2ca2d3c.22ab3d5c.22ab2d7c.5a7.9ad4ed3c.4a2b7ca.8cd3ed2c.3a2b3f3d5ca.7cd6ca2b6d9c.7cd6b3fbd5gd7c.7cd3b4d17c.7cdb3d5gd2hd6ijd3c.6abd18j2d3c.7cd15gd2j2d3c.7ad5gd4gd12kc.7cd8e4d3l2d2kmnc.9cd6eb2d2en5m2nkc.10cd5obd3on8c.12cdn2obd3kon4f2np.14cdobdbdkeofn5fp.15cpb2dko2n2f2np3.16abd2kcnf3p3.18abd2kc.p4.21ad2ec.27akec.29c2.50"},
    z: {"p":"36567DF3EEE6284162325177BFDDEA263E5E","d":".a4.ab4c.c2bc.2decd.de4f.f4.","w":6,"h":6}
  };
  function paint(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function unpack(e, code) {
    var c = paint(e.w || 32, e.h || 32), x = c.getContext('2d'), n = 0, re = /([A-Za-z.])(\d*)/g, m;
    while ((m = re.exec(code || e.d))) {
      var q = m[1].charCodeAt(0), k = m[1] === '.' ? -1 : q >= 97 ? q - 97 : q - 39;
      for (var i = +(m[2] || 1); i > 0; i--, n++) if (k >= 0) { x.fillStyle = '#' + e.p.substr(k * 6, 6); x.fillRect(n % c.width, Math.floor(n / c.width), 1, 1); }
    }
    return c;
  }
  function Night(canvas) {
    var ctx = canvas.getContext('2d'), seed = 77, stars = [], i, x, y;
    var z = unpack(ART.z), asleep = unpack(ART.sleep), eye = ART.nap.eyes[0], nap = ART.nap.f.map(function (f) { var c = unpack(ART.nap, f), g = c.getContext('2d'); g.fillStyle = '#0F1A30'; g.fillRect(eye[0] - 1, eye[1] + 2, 3, 1); return c; });
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    var sky = paint(96, 64), k = sky.getContext('2d'), bands = ['#0F1A30', '#152440', '#1B2D4F', '#253E67', '#2E4E7E'], bh = 64 / 5;
    for (y = 0; y < 64; y++) {
      i = Math.min(4, Math.floor(y / bh)); k.fillStyle = bands[i]; k.fillRect(0, y, 96, 1);
      var left = (i + 1) * bh - y;
      if (bands[i + 1] && left <= 3) { k.fillStyle = bands[i + 1]; for (x = 0; x < 96; x++) if (left <= 1 ? !(x % 2 === 1 && y % 2 === 1) : left <= 2 ? (x + y) % 2 === 0 : x % 2 === 0 && y % 2 === 0) k.fillRect(x, y, 1, 1); }
    }
    for (i = 0; i < 22; i++) stars.push({ x: Math.floor(rnd() * 96), y: Math.floor(rnd() * 60), ph: rnd() * 6.28 });
    ctx.imageSmoothingEnabled = false;
    this.draw = function (now, still) {
      var s = still ? 0 : now / 1000, i;
      ctx.drawImage(sky, 0, 0);
      stars.forEach(function (st) { var tw = still ? 1 : Math.sin(s * 1.3 + st.ph); if (tw > -0.2) { ctx.fillStyle = tw > 0.7 ? '#F3EEE6' : '#5E93C2'; ctx.fillRect(st.x, st.y, 1, 1); } });
      var wy = 20 + (still ? 0 : Math.round(Math.sin(s * 0.8) * 2));
      if (still) ctx.drawImage(asleep, 30, wy); else ctx.drawImage(nap[Math.floor(now / 340) % nap.length], 22, wy - 4);
      for (i = 0; i < 3; i++) { var ph = still ? 0.3 * i : ((s * 0.4) + i / 3) % 1; ctx.drawImage(z, 58 + Math.floor(ph * 16), wy + 4 - Math.floor(ph * 18)); }
    };
  }
  WD.Night = Night;

  // 1. Opened from an icon: go straight to the app. A tab that is showing the steps stays on them, even if reloaded.
  var installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  var before = !WD.teacher && !WD.guest && get('localStorage', 'wd-home') === '1'; // icons made with the first version of this page
  if (!q.has('help') && (installed || (!get('sessionStorage', KEY) && (q.has('go') || before)))) {
    var target = q.get('go') === 'student' && WD.student ? WD.student : APP;
    // A copied "go" link, or a device that used the first version of this page: leave time to choose the steps instead.
    if (!installed && !WD.guest && !(q.has('go') && get('localStorage', 'wd-seen') === '1')) {
      put('localStorage', 'wd-seen', '1');
      WD.start = function () { pause(target); };
      return;
    }
    if (WD.guest) { document.documentElement.className = 'going'; WD.start = function () {}; location.replace(target); return; }      // the guest app is on this site and opens at once
    (APP === SCHOOL ? ['https://accounts.google.com', 'https://script.google.com'] : ['https://script.google.com']).forEach(function (u) { var l = document.createElement('link'); l.rel = 'preconnect'; l.href = u; document.head.appendChild(l); });
    var bar = document.querySelector('meta[name=theme-color]'); if (bar) bar.content = '#0F1A30';      // the bar at the top is night too while the whale shows
    WD.start = function () { wake(target); };
    return;
  }

  /** Google needs some seconds before it sends the first piece of the app. Until then the browser keeps this page on the screen, but only what it has already drawn:
   *  so the whale is drawn first, and then the page leaves. Nothing is waited for longer than a moment.
   *  After 10 seconds, without internet, or when somebody comes back to this page, there is a button instead: it never waits for ever and never sends anybody on by itself again. */
  function wake(url) {
    var ko = (get('localStorage', 'wd-launch-lang') || navigator.language || '').slice(0, 2).toLowerCase() === 'ko', left = false, late = 0;
    document.documentElement.lang = ko ? 'ko' : 'en';
    document.getElementById('main').innerHTML = '<div class="wake"><div class="wake-top" aria-hidden="true"><canvas width="32" height="32"></canvas><span>Whale\'s Dream</span></div><canvas class="night" width="96" height="64" aria-hidden="true"></canvas><p role="status">' + (ko ? '고래를 깨우는 중…' : 'Waking the whale…') + '</p><button class="btn" hidden></button></div>';
    var say = document.querySelector('.wake p'), btn = document.querySelector('.wake .btn');
    function stop(text, word) { left = true; clearTimeout(late); say.textContent = text; btn.textContent = word; btn.hidden = false; }
    function slow() { late = setTimeout(function () { stop(ko ? '조금 더 걸리고 있어요. 기다리거나 다시 시도해 주세요.' : 'This is taking a little longer. You can wait, or try again.', ko ? '다시 시도' : 'Try again'); }, 10000); }
    function off() { stop(ko ? '인터넷에 연결되어 있지 않아요.' : 'There is no internet connection.', ko ? '다시 시도' : 'Try again'); }
    function go() { if (left) return; left = true; if (navigator.onLine === false) { off(); return; } slow(); location.replace(url); }
    btn.onclick = function () { btn.hidden = true; say.textContent = ko ? '고래를 깨우는 중…' : 'Waking the whale…'; left = false; go(); };
    addEventListener('pageshow', function (e) { if (e.persisted) stop(ko ? '고래가 기다리고 있어요.' : 'The whale is waiting for you.', ko ? '앱 열기' : 'Open the app'); });
    function frames() { requestAnimationFrame(function () { requestAnimationFrame(function () { setTimeout(go, 0); }); }); }
    // A phone that starts Chrome for the icon draws late, so the browser itself is asked whether something is on the screen yet.
    function drawn() {
      try {
        if (PerformanceObserver.supportedEntryTypes.indexOf('paint') < 0) { frames(); return; }
        new PerformanceObserver(function (l, o) { if (l.getEntriesByName('first-contentful-paint').length) { o.disconnect(); frames(); } }).observe({ type: 'paint', buffered: true });
      } catch (e) { frames(); }
    }
    document.querySelector('.wake-top canvas').getContext('2d').drawImage(unpack(ART.whale), 0, 0);
    var night = new Night(document.querySelector('.night')), last = 0;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) night.draw(0, true);
    else { night.draw(performance.now()); requestAnimationFrame(function step(now) { requestAnimationFrame(step); if (now - last >= 1000 / 30 - 1) { last = now; night.draw(now); } }); }
    if (document.hidden) { go(); return; }     // behind another tab nothing is drawn
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('600 18px WDWake'), document.fonts.load('700 18px WDLogo')]).then(drawn, drawn); else drawn();
    setTimeout(go, 1500);                      // never longer than this, whatever the browser says
  }

  function hero(name, lead) { return '<div class="hero"><img src="' + WD.icon + '" alt="" width="112" height="112"><h1>' + name + '</h1><p class="lead">' + lead + '</p></div>'; }

  function pause(url) {
    var ko = (get('localStorage', 'wd-launch-lang') || navigator.language || '').slice(0, 2).toLowerCase() === 'ko';
    document.documentElement.lang = ko ? 'ko' : 'en';
    document.getElementById('main').innerHTML = hero(ko ? '여는 중…' : 'Opening…', '') +
      '<div class="card"><h2>' + (ko ? '처음 오셨나요?' : 'First time here?') + '</h2><a class="btn" href="' + WD.page + '?help">' + (ko ? '고래 아이콘 추가하기' : 'Put the whale on this device') + '</a>' +
      '<a class="btn plain" href="' + url + '">' + (ko ? '바로 열기' : 'Open now') + '</a></div>';
    var t = setTimeout(function () { if (WD.guest) location.replace(url); else wake(url); }, 5000);
    document.querySelector('.btn.plain').onclick = function () { clearTimeout(t); };      // coming back later must not send anybody on
  }

  // 2. Showing the steps.
  put('sessionStorage', KEY, '1');
  put('localStorage', 'wd-seen', '1');
  // iPhones save the address on screen, so give them the "go" address. Others use the manifest, which makes a real app.
  try { history.replaceState(null, '', WD.page + (ios ? '?go=1' : (q.has('help') ? '?help' : '')) + location.hash); } catch (e) { /* opened as a file */ }
  if (!ios || WD.guest) {
    var l = document.createElement('link');
    l.rel = 'manifest'; l.href = WD.manifest;
    document.head.appendChild(l);
  }
  var ask = null, ready = false;
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; if (ready) draw(); });
  addEventListener('appinstalled', function () { ask = null; WD.done = true; if (ready) draw(); });

  function svg(body, label) { return '<span class="ico" role="img" aria-label="' + label + '"><svg viewBox="0 0 16 16" fill="none" stroke="#2E4E7E" stroke-width="1.6">' + body + '</svg></span>'; }
  var SHARE = svg('<path d="M8 10V1.5M5 4.5l3-3 3 3"/><path d="M4.5 7H3v7.5h10V7h-1.5"/>', 'Share');
  var LINES = svg('<path d="M2 4h12M2 8h12M2 12h8"/>', 'three lines');
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r=".9"/>'; }
  var DOTS = svg(dot(3, 8) + dot(8, 8) + dot(13, 8), 'three dots');
  var VDOTS = svg(dot(8, 3) + dot(8, 8) + dot(8, 13), 'three dots');

  var T = {
    en: {
      name: WD.teacher ? "Whale's Dream Teacher" : WD.guest ? "Whale's Dream Guest" : "Whale's Dream",
      lead: WD.teacher ? 'Your own icon for the <b>newest version</b>, before students get it. It only opens for accounts that can edit the app.' : WD.guest ? 'Look around a <b>sample</b> of the island. No account needed.' : 'IB Biology on your own island. Sign in with your <b>school Google account</b>.',
      h1: '1. Put the whale on your device', h2: '2. Open it',
      install: "Install Whale's Dream", installNote: 'Tap the button, then <b>Install</b>. The whale appears with your other apps.',
      done: '<b>Installed!</b> Look for the whale with your other apps, and open it from there.',
      manual: 'No button working? Follow these steps',
      ios: ['Open this page in <b>Safari</b>, and add the whale from <b>this page</b>, not from inside the app.',
        'Tap <b>Share</b> ' + SHARE + '. If you can\'t see it, first tap ' + LINES + ' (left of the address bar) or ' + DOTS + ' (right of it), then <b>Share</b>.',
        'Scroll down and tap <b>Add to Home Screen</b>. (Not there? Tap <b>View More</b>.)',
        WD.guest ? 'If you see <b>Open as Web App</b>, leave it <b>on</b>.' : 'If you see <b>Open as Web App</b>, turn it <b>off</b>. The whale then uses the sign-in you already have in Safari.',
        'Check that you see the <b>whale picture</b>, then tap <b>Add</b>. Only a letter? Tap <b>Cancel</b> and come back to this page.'],
      android: ['Open this page in <b>Chrome</b>.', 'Tap the menu ' + VDOTS + ' at the top right.',
        'Tap <b>Add to Home screen</b> or <b>Install app</b>, then <b>Install</b>.'],
      chrome: ['In <b>Chrome</b>, click the menu ' + VDOTS + ' at the top right.', 'Choose <b>Cast, save and share</b>, then <b>Install page as app…</b>', 'Click <b>Install</b>.'],
      edge: ['In <b>Edge</b>, click the menu ' + DOTS + ' at the top right.', 'Choose <b>Apps</b>, then <b>Install this site as an app</b>.', 'Click <b>Install</b>. Tick <b>Pin to taskbar</b> if Edge asks.'],
      safari: ['<b>Chrome</b> or <b>Edge</b> on your Mac works best. To use <b>Safari</b>, open the <b>File</b> menu.', 'Choose <b>Add to Dock…</b>, then <b>Add</b>.'].concat(WD.guest ? [] : ['You may need to sign in with your school account once more.']),
      other: ['Open this page in <b>Chrome</b> or <b>Edge</b>.'],
      inapp: 'You are inside another app', inappText: WD.guest ? "Installing doesn't work in here. Open this page in your normal browser first." : "School sign-in and installing don't work in here. Open this page in your normal browser first.",
      inappBtn: 'Open in my browser', inappMenu: "If nothing happens, open this app's menu and choose <b>Open in browser</b>.",
      open: "Open Whale's Dream", openNote: WD.guest ? 'Your progress is saved only on this device. We count visits with a random number that stays on this device: time and pages opened, no names.' : 'Use your <b>@gafl.hs.kr</b> account if Google asks. Personal Gmail accounts will not work.',
      student: 'Open what students see now', lang: '한국어',
      inappIos: "The whale icon can't be added from in here. Copy the link and open it in <b>Safari</b>.", copy: 'Copy this link', copied: 'Copied! Now open <b>Safari</b> and paste it in the address bar.', classroom: 'Came here from <b>Google Classroom</b> or another app? Open this page in Safari first:',
      home: 'Go to your Home Screen and tap the <b>whale</b>.', noIcon: 'Open without the icon',
      help: '"Unable to open the file"?', helpText: 'Google is using a different account. Tap the button and sign in with your <b>@gafl.hs.kr</b> account.', helpBtn: 'Use my school account',
      helpMore: 'Still not working? In this browser, open <b>google.com</b>, tap your picture, sign out of all accounts, and sign in with only your school account.',
      helpIos: 'Does the icon show only a letter, or keep asking you to sign in? Delete it and add it again with the steps above.'
    },
    ko: {
      name: WD.teacher ? "Whale's Dream 선생님용" : WD.guest ? "Whale's Dream 게스트" : "Whale's Dream",
      lead: WD.teacher ? '학생들보다 먼저 <b>최신 버전</b>을 여는 선생님 전용 아이콘입니다. 앱을 편집할 수 있는 계정에서만 열립니다.' : WD.guest ? '섬의 <b>체험판</b>을 둘러보세요. 계정이 필요 없습니다.' : '나만의 섬에서 배우는 IB 생물. <b>학교 구글 계정</b>으로 로그인하세요.',
      h1: '1. 기기에 고래 아이콘 추가하기', h2: '2. 열기',
      install: "Whale's Dream 설치하기", installNote: '버튼을 누른 다음 <b>설치</b>를 누르세요. 다른 앱들과 함께 고래가 나타납니다.',
      done: '<b>설치되었습니다!</b> 다른 앱들 사이에서 고래를 찾아 열어 보세요.',
      manual: '버튼이 안 되나요? 이렇게 하세요',
      ios: ['이 페이지를 <b>Safari</b>에서 여세요. 앱 안이 아니라 <b>이 페이지</b>에서 추가해야 합니다.',
        '<b>공유</b> ' + SHARE + ' 버튼을 누르세요. 보이지 않으면 먼저 주소창 왼쪽의 ' + LINES + ' 또는 오른쪽의 ' + DOTS + ' 버튼을 누른 다음 <b>공유</b>를 누르세요.',
        '아래로 내려 <b>홈 화면에 추가</b>를 누르세요. (없으면 <b>더 보기</b>를 누르세요.)',
        WD.guest ? '<b>웹 앱으로 열기</b>가 보이면 <b>켜 두세요</b>.' : '<b>웹 앱으로 열기</b>가 보이면 <b>끄세요</b>. 그러면 Safari에 이미 되어 있는 로그인을 그대로 씁니다.',
        '<b>고래 그림</b>이 보이는지 확인하고 <b>추가</b>를 누르세요. 글자만 보이면 <b>취소</b>를 누르고 이 페이지로 돌아오세요.'],
      android: ['이 페이지를 <b>Chrome</b>에서 여세요.', '오른쪽 위의 메뉴 ' + VDOTS + ' 를 누르세요.',
        '<b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 누른 다음 <b>설치</b>를 누르세요.'],
      chrome: ['<b>Chrome</b> 오른쪽 위의 메뉴 ' + VDOTS + ' 를 누르세요.', '<b>전송, 저장, 공유</b>에서 <b>페이지를 앱으로 설치</b>를 선택하세요.', '<b>설치</b>를 누르세요.'],
      edge: ['<b>Edge</b> 오른쪽 위의 메뉴 ' + DOTS + ' 를 누르세요.', '<b>앱</b>에서 <b>이 사이트를 앱으로 설치</b>를 선택하세요.', '<b>설치</b>를 누르세요. Edge가 물어보면 <b>작업 표시줄에 고정</b>을 선택하세요.'],
      safari: ['Mac에서는 <b>Chrome</b>이나 <b>Edge</b>가 가장 잘 됩니다. <b>Safari</b>를 쓰려면 <b>파일</b> 메뉴를 여세요.', '<b>Dock에 추가</b>를 선택한 다음 <b>추가</b>를 누르세요.'].concat(WD.guest ? [] : ['학교 계정으로 한 번 더 로그인해야 할 수 있습니다.']),
      other: ['이 페이지를 <b>Chrome</b>이나 <b>Edge</b>에서 여세요.'],
      inapp: '다른 앱 안에서 열렸습니다', inappText: WD.guest ? '여기에서는 설치가 되지 않습니다. 먼저 기본 브라우저에서 이 페이지를 여세요.' : '여기에서는 학교 로그인과 설치가 되지 않습니다. 먼저 기본 브라우저에서 이 페이지를 여세요.',
      inappBtn: '브라우저에서 열기', inappMenu: '아무 일도 일어나지 않으면 이 앱의 메뉴에서 <b>다른 브라우저로 열기</b>를 선택하세요.',
      open: "Whale's Dream 열기", openNote: WD.guest ? '진행 상황은 이 기기에만 저장됩니다. 이 기기에 저장되는 무작위 번호로 방문 수를 셉니다. 시간과 연 페이지만 보내고, 이름은 보내지 않습니다.' : '구글이 계정을 물어보면 <b>@gafl.hs.kr</b> 계정을 선택하세요. 개인 Gmail 계정으로는 열 수 없습니다.',
      student: '지금 학생들이 보는 버전 열기', lang: 'English',
      inappIos: '여기에서는 고래 아이콘을 추가할 수 없습니다. 링크를 복사해서 <b>Safari</b>에서 여세요.', copy: '이 링크 복사하기', copied: '복사했습니다! 이제 <b>Safari</b>를 열고 주소창에 붙여 넣으세요.', classroom: '<b>구글 클래스룸</b>이나 다른 앱에서 오셨나요? 먼저 Safari에서 이 페이지를 여세요.',
      home: '홈 화면으로 가서 <b>고래</b>를 누르세요.', noIcon: '아이콘 없이 열기',
      help: '"파일을 열 수 없습니다"라고 나오나요?', helpText: '구글이 다른 계정을 쓰고 있습니다. 버튼을 누르고 <b>@gafl.hs.kr</b> 계정으로 로그인하세요.', helpBtn: '학교 계정으로 열기',
      helpMore: '그래도 안 되나요? 이 브라우저에서 <b>google.com</b>을 열고 프로필 사진을 눌러 모든 계정에서 로그아웃한 다음, 학교 계정으로만 로그인하세요.',
      helpIos: '아이콘에 글자만 보이거나 계속 로그인하라고 나오나요? 아이콘을 지우고 위의 방법대로 다시 추가하세요.'
    }
  };

  // ?plat=ios|android|chrome|edge|safari|other and ?inapp are for checking the page on a computer.
  var plat = q.get('plat') || (ios ? 'ios' : /Android/.test(ua) ? 'android' : /Edg\//.test(ua) ? 'edge' : /Chrome\//.test(ua) ? 'chrome' : /Safari\//.test(ua) && /Macintosh/.test(ua) ? 'safari' : 'other');
  var kakao = /KAKAOTALK/i.test(ua);
  var inapp = q.has('inapp') || kakao || /NAVER\(inapp|Instagram|FBAN|FBAV|; wv\)|Line\//i.test(ua) || (ios && !navigator.standalone && !/Safari\//.test(ua)); // apps such as Classroom leave out "Safari"
  var lang = q.get('lang') || get('localStorage', 'wd-launch-lang') || (/^ko/i.test(navigator.language || '') ? 'ko' : 'en');
  if (!T[lang]) lang = 'en';

  function outside() {
    var url = location.origin + location.pathname.replace(/[^\/]*$/, '') + WD.page;
    if (kakao) return 'kakaotalk://web/openExternal?url=' + encodeURIComponent(url);
    if (/Android/.test(ua)) return 'intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end';
    return '';
  }

  function COPY(t) { return '<button class="btn plain copy" id="copy">' + t.copy + '</button><p class="small" id="copied" role="status"></p>'; }

  function draw() {
    var icon = plat === 'ios' && !WD.guest; // iPhone and iPad: open from the icon, so nobody adds Google's page by mistake
    var t = T[lang], steps = '<ol><li>' + t[plat].join('</li><li>') + '</li></ol>', first, out = outside();
    if (inapp) first = '<h2>' + t.inapp + '</h2><p>' + (ios && !kakao ? t.inappIos : t.inappText) + '</p>' + (out ? '<a class="btn" href="' + out + '">' + t.inappBtn + '</a>' : '') + (ios ? COPY(t) : '') + (ios && !kakao ? '' : '<p class="small">' + t.inappMenu + '</p>');
    else if (WD.done) first = '<h2>' + t.h1 + '</h2><p>' + t.done + '</p>';
    else if (ask) first = '<h2>' + t.h1 + '</h2><button class="btn" id="install">' + t.install + '</button><p>' + t.installNote + '</p><details class="small"><summary>' + t.manual + '</summary>' + steps + '</details>';
    else first = '<h2>' + t.h1 + '</h2>' + (plat === 'ios' ? '<p class="small">' + t.classroom + '</p>' + COPY(t) : '') + steps;
    document.documentElement.lang = lang;
    document.getElementById('main').innerHTML =
      '<div class="top"><button class="lang" id="lang">' + t.lang + '</button></div>' +
      hero(t.name, t.lead) +
      '<div class="card">' + first + '</div>' +
      (inapp ? '' : '<div class="card"><h2>' + t.h2 + '</h2>' + (icon ? '<p>' + t.home + '</p>' : '') +
        '<a class="btn' + (ask || icon ? ' plain' : '') + '" href="' + APP + '">' + (icon ? t.noIcon : t.open) + '</a>' +
        (WD.student ? '<a class="btn plain" href="' + WD.student + '">' + t.student + '</a>' : '') + '<p class="small">' + t.openNote + '</p></div>') +
      (inapp || WD.guest ? '' : '<div class="card"><h2>' + t.help + '</h2><p>' + t.helpText + '</p><a class="btn plain" href="' + SCHOOL + '">' + t.helpBtn + '</a>' +
        '<p class="small">' + t.helpMore + '</p>' + (icon ? '<p class="small">' + t.helpIos + '</p>' : '') + '</div>');
    document.getElementById('lang').onclick = function () { lang = lang === 'ko' ? 'en' : 'ko'; put('localStorage', 'wd-launch-lang', lang); draw(); };
    var c = document.getElementById('copy');
    if (c) c.onclick = function () {
      var url = location.origin + location.pathname.replace(/[^\/]*$/, '') + WD.page + '?help', say = document.getElementById('copied');
      function show() { say.innerHTML = t.copied; }
      function plain() { say.textContent = url; } // copying is blocked: show the address instead
      try { navigator.clipboard.writeText(url).then(show, plain); } catch (e) { plain(); }
    };
    var b = document.getElementById('install');
    if (b) b.onclick = function () { var a = ask; ask = null; a.prompt(); a.userChoice.then(function () { draw(); }); };
  }
  WD.start = function () { ready = true; draw(); };
})();
