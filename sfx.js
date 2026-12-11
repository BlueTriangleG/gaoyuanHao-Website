/* gaoyuanhao.com 声音层
 * 只加声音，不碰画面逻辑：右上角小喇叭开关，默认静音，点开才下载音频。
 * 音频：audio/ambient.m4a（氛围底乐循环）、audio/open.m4a（开场 riser + shimmer）。
 * 章节 tick / hover / click / 开启提示音由 WebAudio 现场合成，没有文件。出处见 CREDITS.md。 */
(function () {
  'use strict';
  var KEY = 'gh-sfx';
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  var html = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;

  var ctx = null, master = null, ambBuf = null, openBuf = null, ambSrc = null, ambGain = null;
  var wantOn = false;      // 用户想要声音（存在 localStorage）
  var running = false;     // 声音真的在播
  var loading = null;
  var openingStarted = 0;  // 开场开始的时刻（performance.now）
  var lastTick = 0, lastHover = 0;
  var keep = null;         // iOS：循环播放的无声 <audio>，让 Web Audio 不被静音键吞掉

  // iOS：Web Audio 默认是 ambient 类别，静音键一开就没声。iOS 17+ 用 audioSession，旧版靠播一个无声 <audio> 把类别抬到 playback。
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  function keepAlive() {
    if (keep) { if (keep.paused) keep.play().catch(function () {}); return; }
    keep = document.createElement('audio');
    keep.setAttribute('playsinline', ''); keep.setAttribute('x-webkit-airplay', 'deny'); keep.preload = 'auto'; keep.loop = true; keep.controls = false;
    keep.src = 'data:audio/wav;base64,UklGRsQPAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YaAPAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
    keep.style.display = 'none'; document.body.appendChild(keep);
    window.__sfxKeep = keep;
    keep.play().catch(function () {});
  }

  // iOS 要在手势里同步做三件事才算解锁：resume、立刻播一小段无声 buffer、播无声 <audio>
  function unlockNow() {
    getCtx();
    try { ctx.resume(); } catch (e) {}
    try { var sb = ctx.createBuffer(1, 1, 22050), ss = ctx.createBufferSource(); ss.buffer = sb; ss.connect(ctx.destination); ss.start(0); } catch (e) {}
    keepAlive();
    if (wantOn) ambPlay();
  }

  function store(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }   // null = 没选过（默认开）、'1' 开过、'0' 关过

  /* ---------- 按钮 ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.sfx-btn{position:fixed;z-index:70;width:34px;height:34px;padding:0;border:0;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;' +
    'top:28px;left:0;opacity:0;pointer-events:none;' +
    'background:var(--nb,rgba(250,249,246,.84));color:var(--nf,#1a1a1a);' +
    '-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2);' +
    'box-shadow:0 0 0 1px var(--nr,rgba(0,0,0,.07)),0 6px 18px -10px rgba(0,0,0,.3);' +
    'transition:background .35s,color .35s,box-shadow .35s,opacity .6s;-webkit-tap-highlight-color:transparent}' +
    '.sfx-btn.nav-dark{--nb:rgba(11,13,23,.66);--nf:#fff;--nr:rgba(255,255,255,.14)}' +
    '.sfx-btn.sfx-ready{opacity:1;pointer-events:auto}' +
    'html.menu-open .sfx-btn,html.v4-opening .sfx-btn{opacity:0;pointer-events:none}' +
    'html.v4-open-a.v4-onphoto .sfx-btn{background:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#FAF3E6!important}' +
    '.sfx-btn:focus-visible{outline:1.5px solid currentColor;outline-offset:3px}' +
    '.sfx-btn svg{width:16px;height:16px;display:block;overflow:visible}' +
    '.sfx-btn .w{transition:opacity .25s,transform .25s;transform-origin:8px 8px}' +
    '.sfx-btn:not(.on) .w{opacity:0;transform:scale(.6)}' +
    '.sfx-btn .x{transition:opacity .25s}' +
    '.sfx-btn.on .x{opacity:0}';
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'sfx-btn';
  btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('aria-label', 'Sound off. Turn sound on');
  btn.innerHTML =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M2.2 6.2h2.3L8 3.2v9.6l-3.5-3H2.2z" fill="currentColor" stroke="none"/>' +
    '<path class="w" d="M10.4 5.6a3.3 3.3 0 0 1 0 4.8M12.3 3.8a5.9 5.9 0 0 1 0 8.4"/>' +
    '<path class="x" d="M10.6 6.2l3.4 3.6M14 6.2l-3.4 3.6"/></svg>';
  document.body.appendChild(btn);

  function place() {
    var nav = document.querySelector('body > nav.fixed'), mb = document.querySelector('.m-menu-btn');
    var ref = (mb && getComputedStyle(mb).display !== 'none') ? mb : nav;
    if (!ref) return;
    var r = ref.getBoundingClientRect(); if (!r.width) return;
    btn.style.left = Math.round(r.left - 34 - (ref === mb ? 8 : 10)) + 'px';
    btn.style.top = Math.round(r.top + (r.height - 34) / 2) + 'px';
    var dark = nav && nav.classList.contains('nav-dark');
    btn.classList.toggle('nav-dark', !!dark);
  }
  place(); addEventListener('resize', place); addEventListener('load', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  var navEl = document.querySelector('body > nav.fixed');
  if (navEl) new MutationObserver(place).observe(navEl, { attributes: true, attributeFilter: ['class'] });
  setTimeout(place, 600); setTimeout(place, 2400);
  // 开场结束前不露出喇叭（开场一帧不动）
  function revealWhenReady() {
    if (html.classList.contains('v4-opening')) return false;
    place(); btn.classList.add('sfx-ready'); return true;
  }
  if (!revealWhenReady()) {
    var iv = setInterval(function () { if (revealWhenReady()) clearInterval(iv); }, 300);
  }

  function paint() {
    btn.classList.toggle('on', wantOn);
    btn.setAttribute('aria-pressed', String(wantOn));
    btn.setAttribute('aria-label', wantOn ? 'Sound on. Turn sound off' : 'Sound off. Turn sound on');
  }

  /* ---------- 加载（点开才下载） ---------- */
  function getCtx() {
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination);
    }
    return ctx;
  }
  function fetchBuf(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); })
      .then(function (ab) { return new Promise(function (ok, no) { var p = ctx.decodeAudioData(ab, ok, no); if (p && p.catch) p.catch(no); }); });
  }
  function load() {
    if (loading) return loading;
    getCtx();
    loading = Promise.all([
      fetchBuf('audio/ambient.m4a').then(function (b) { ambBuf = b; }),
      fetchBuf('audio/open.m4a').then(function (b) { openBuf = b; })
    ]).catch(function (e) { loading = null; console.warn('[sfx] load failed', e); throw e; });
    return loading;
  }

  /* ---------- 播放 ---------- */
  // 底乐用 <audio> 播：iOS 上 HTMLMediaElement 最稳，play() 要在手势里同步调（unlockNow 里）
  var ambEl = null, AMB_VOL = 0.85;
  function ambPlay() {
    if (!ambEl) { ambEl = new Audio('audio/ambient.m4a'); ambEl.loop = true; ambEl.setAttribute('playsinline', ''); ambEl.preload = 'auto'; ambEl.volume = AMB_VOL; }
    var p = ambEl.play(); if (p && p.catch) p.catch(function () {});
  }
  function startAmbient() { ambPlay(); ambSrc = ambEl; }
  function stopAmbient() { if (ambEl) ambEl.pause(); ambSrc = null; }

  /* 开场时底乐提前压低（炸开前吸一口气）：开场时间线（页面秒）2.95→3.22 压到 -6dB，保持到 4.80，再 0.8 秒放回。
   * 只在开场跑这一次；用 <audio>.volume 渐变（iOS 的 <audio> 音量改不了，那里只是没有这个压低，其余照常）。 */
  var duckF = 1, duckT = null;
  function duckAt(p) {   // p = 开场页面秒；返回振幅系数，dB 线性
    var db = 0;
    if (p >= 2.95 && p < 3.22) db = -6 * (p - 2.95) / 0.27;
    else if (p >= 3.22 && p < 4.80) db = -6;
    else if (p >= 4.80 && p < 5.60) db = -6 * (1 - (p - 4.80) / 0.80);
    return Math.pow(10, db / 20);
  }
  function runDuck(offsetSec) {
    if (duckT) clearInterval(duckT);
    var t0 = performance.now() - (offsetSec || 0) * 1000;
    duckT = setInterval(function () {
      var p = (performance.now() - t0) / 1000; duckF = duckAt(p);
      if (ambEl) { try { ambEl.volume = AMB_VOL * duckF; } catch (e) {} }
      if (p > 5.7) { clearInterval(duckT); duckT = null; duckF = 1; if (ambEl) { try { ambEl.volume = AMB_VOL; } catch (e) {} } }
    }, 40);
  }
  function playOpening(offsetSec) {
    if (!running || !openBuf) return;
    var o = Math.max(0, offsetSec || 0); if (o > 3.2) return;
    var s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = AMB_VOL;   // 和底乐同一档（成片里两者 1:1）
    s.buffer = openBuf; s.connect(g); g.connect(master); s.start(0, o);
    runDuck(o);
  }

  function env(g, t, peak, att, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + att);
    g.gain.exponentialRampToValueAtTime(0.0001, t + att + dec);
  }
  var noiseBuf = null;
  function noise() {
    if (noiseBuf) return noiseBuf;
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return noiseBuf;
  }
  function sfx(kind) {
    if (!running || !ctx || ctx.state !== 'running') return;
    var t = ctx.currentTime + 0.01, g = ctx.createGain(); g.connect(master);
    if (kind === 'tick') {          // 章节：极轻的一小段上扬气声
      var s = ctx.createBufferSource(); s.buffer = noise();
      var f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.1;
      f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.3);
      s.connect(f); f.connect(g); env(g, t, 0.11, 0.07, 0.26); s.start(t, Math.random() * 0.1, 0.4);
    } else if (kind === 'click') {  // 点击：短促柔和的一下
      var o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(800, t + 0.05);
      o.connect(g); env(g, t, 0.14, 0.003, 0.07); o.start(t); o.stop(t + 0.12);
    } else if (kind === 'hover') {  // hover：更轻更高
      var h = ctx.createOscillator(); h.type = 'sine'; h.frequency.value = 2300;
      h.connect(g); env(g, t, 0.04, 0.004, 0.05); h.start(t); h.stop(t + 0.09);
    } else if (kind === 'on') {     // 刚打开：两个音的小提示
      [[660, 0], [990, 0.09]].forEach(function (p) {
        var q = ctx.createOscillator(), qg = ctx.createGain(); q.type = 'sine'; q.frequency.value = p[0];
        q.connect(qg); qg.connect(master); env(qg, t + p[1], 0.09, 0.01, 0.4); q.start(t + p[1]); q.stop(t + p[1] + 0.5);
      });
    }
  }

  /* ---------- 开关 ---------- */
  function turnOn(fromUser) {
    wantOn = true; store(true); paint();
    getCtx(); keepAlive();
    var rs = ctx.state === 'running' ? Promise.resolve() : ctx.resume();
    return Promise.all([rs, load()]).then(function () {
      if (!wantOn) return;
      if (ctx.state !== 'running') return;   // 没有用户手势：等下一次手势
      running = true; startAmbient();
      if (fromUser) sfx('on');
      // 开场进行中就开的：把 riser/shimmer 对准炸开那一下
      if (openingStarted) playOpening((performance.now() - openingStarted) / 1000);
    }).catch(function () { running = false; });
  }
  function turnOff() {
    wantOn = false; store(false); running = false; paint(); stopAmbient(); if (keep) keep.pause();
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    // 显示开着但还没真响（手机上常见）：点喇叭就是把声音叫起来，不是关掉
    if (wantOn && running) turnOff(); else { unlockNow(); turnOn(true); }
  });

  /* 默认开：没选过或选过「开」都算开。浏览器不让无手势自动播，所以第一次手势（点、触摸结束、按键，滚动不算）才真正启动；
   * 启动失败（iOS 要 touchend/click 才算）就留着监听，等下一次手势。点喇叭本身不算启动，点它就是关。 */
  var pref = stored();
  wantOn = pref === '1'; paint();   // 默认关（gavin 12-11：开不了自动声就默认关），点喇叭才开；开过的回访者记着
  if (pref === '1') {      // 明确开过的回访者：先预载，能自动播的浏览器（Chrome 有互动记录）直接起
    getCtx(); load().catch(function () {});
    ctx.resume().then(function () { if (ctx.state === 'running' && wantOn) turnOn(false); }).catch(function () {});
  }
  if (wantOn) {
    var unlock = function (e) {
      if (!wantOn || running) { done(); return; }
      if (e && e.target && e.target.closest && e.target.closest('.sfx-btn')) return;
      unlockNow();
      turnOn(false).then(function () { if (running) done(); });
    };
    var EV = ['touchend', 'click', 'keydown'];   // pointerdown/touchstart 在 iOS 不算激活，在那里先建 AudioContext 反而会卡住
    var done = function () { EV.forEach(function (n) { removeEventListener(n, unlock, true); }); };
    EV.forEach(function (n) { addEventListener(n, unlock, true); });
  }

  /* ---------- 开场：星星炸开 ----------
   * 开场 JS 在 html 上加 v4-opening-run 的那一刻开始计时；open.m4a 里 shimmer 对准开场时间线的 3.28 秒（OPEN_P 3.2 + 0.08）。 */
  (function watchOpening() {
    var seen = false, mo;
    function check() {
      if (!seen && html.classList.contains('v4-opening-run')) {
        seen = true; openingStarted = performance.now();
        window.__sfxOpenAt = openingStarted;
        if (running) playOpening(0);
        setTimeout(function () { openingStarted = 0; }, 3500);
        if (mo) mo.disconnect();
      }
    }
    mo = new MutationObserver(check); mo.observe(html, { attributes: true, attributeFilter: ['class'] }); check();
  })();

  /* ---------- 章节切换 ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    var cur = null;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || e.target === cur) return;
        var first = cur === null; cur = e.target;
        var now = performance.now();
        if (first || html.classList.contains('v4-opening') || now - lastTick < 700) return;
        lastTick = now; sfx('tick');
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    Array.prototype.forEach.call(document.querySelectorAll('section, footer'), function (s) { io.observe(s); });
  }

  /* ---------- hover / click ---------- */
  var HOVER = 'body > nav.fixed a, .m-menu a, .v4-btn, .group.border, .v4-ph, .scroll-stack-card, .v4-fan-card, .ss-link';
  var CLICK = 'a[href], button:not(.sfx-btn), .group.border, .scroll-stack-card, .v4-ph, .v4-fan-card';
  if (canHover) {
    var lastEl = null;
    document.addEventListener('pointerover', function (e) {
      var el = e.target.closest && e.target.closest(HOVER);
      if (!el || el === lastEl) { if (!el) lastEl = null; return; }
      lastEl = el;
      var now = performance.now(); if (now - lastHover < 120) return; lastHover = now;
      sfx('hover');
    }, true);
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.sfx-btn')) return;
    if (e.target.closest && e.target.closest(CLICK)) sfx('click');
  }, true);

  /* 标签页切走就静音，回来接着播 */
  document.addEventListener('visibilitychange', function () {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (wantOn) ctx.resume();
  });

  /* ?sfxdebug：屏幕左下角显示声音状态，排查手机没声用 */
  if (/sfxdebug/.test(location.search)) {
    var dd = document.createElement('div');
    dd.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:99999;background:rgba(0,0,0,.8);color:#0f0;font:11px monospace;padding:6px;white-space:pre;pointer-events:none';
    document.body.appendChild(dd);
    var evs = [];
    ['pointerdown','touchend','click'].forEach(function (n) { addEventListener(n, function () { evs.push(n[0]); if (evs.length > 12) evs.shift(); }, true); });
    setInterval(function () {
      dd.textContent = 'want=' + wantOn + ' running=' + running + '\nctx=' + (ctx ? ctx.state + ' t=' + ctx.currentTime.toFixed(1) + ' sr=' + ctx.sampleRate : 'none') +
        '\namb=' + !!ambBuf + ' open=' + !!openBuf + ' ambSrc=' + !!ambSrc +
        '\nsession=' + (navigator.audioSession ? navigator.audioSession.type : 'n/a') + ' keep=' + (keep ? (keep.paused ? 'paused' : 'playing') : 'none') + ' ambEl=' + (ambEl ? (ambEl.paused ? 'paused' : 'playing t=' + ambEl.currentTime.toFixed(1)) : 'none') +
        '\nduck=' + duckF.toFixed(2) + ' vol=' + (ambEl ? ambEl.volume.toFixed(2) : '-') + ' open=' + (openingStarted ? ((performance.now() - openingStarted) / 1000).toFixed(1) + 's' : '-') + '\nev=' + evs.join('');
    }, 400);
  }
})();
