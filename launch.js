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
    var pic = new Image(); pic.src = WD.icon;      // asked for already here, so that it is ready when the page is
    WD.start = function () { wake(target); };
    return;
  }

  /** Google needs some seconds before it sends the first piece of the app. Until then the browser keeps this page on the screen, but only what it has already drawn:
   *  so the whale is drawn first, and then the page leaves. Nothing is waited for longer than a moment.
   *  After 10 seconds, without internet, or when somebody comes back to this page, there is a button instead: it never waits for ever and never sends anybody on by itself again. */
  function wake(url) {
    var ko = (get('localStorage', 'wd-launch-lang') || navigator.language || '').slice(0, 2).toLowerCase() === 'ko', left = false, late = 0;
    document.documentElement.lang = ko ? 'ko' : 'en';
    document.getElementById('main').innerHTML = '<div class="wake"><img src="' + WD.icon + '" alt="" width="112" height="112"><p role="status">' + (ko ? '고래를 깨우는 중…' : 'Waking the whale…') + '</p><button class="btn" hidden></button></div>';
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
    var img = document.querySelector('.wake img');
    if (document.hidden) { go(); return; }     // behind another tab nothing is drawn
    if (img.decode) img.decode().then(drawn, drawn); else drawn();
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
