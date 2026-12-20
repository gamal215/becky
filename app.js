/* واجهة تطبيق بيكي — شاشة مكالمة
   © جمال أيمن */
(function () {
  'use strict';

  var BRAIN_URL = 'https://becky-ai.becky-assistant.workers.dev/';
  var BRAIN_TOKEN = '';     /* مفتاح قصير بيننا وبين الخدمة */
  var MODEL = 'onnx-community/whisper-tiny';
  var PACK_MB = 43;

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    call: $('call'), stage: $('stage'), status: $('status'), dot: $('dot'), timer: $('timer'),
    wave: $('wave'), line: $('line'), pending: $('pending'), pcount: $('pcount'), plabel: $('plabel'),
    talk: $('talkBtn'), kb: $('kbBtn'), mute: $('muteBtn'), typebar: $('typebar'), input: $('typeInput'),
    send: $('sendBtn'), toast: $('toast'), toastText: $('toastText'), waveArc: $('waveArc'),
    sheet: $('packSheet'), packBar: $('packBar'), packGo: $('packGo'), packBrowser: $('packBrowser'),
    packTitle: $('packTitle'), packBody: $('packBody'), charName: $('charName'),
    setBtn: $('setBtn'), voiceSheet: $('voiceSheet'), voiceList: $('voiceList'),
    voiceClose: $('voiceClose'), voiceCopy: $('voiceCopy'), voiceHint: $('voiceHint')
  };

  /* ===== اللغة ===== */
  var locale = localStorage.getItem('becky.lang') || 'ar';
  function stringsFor(l) {
    var base = window.CHAR_STRINGS.en;
    var own = window.CHAR_STRINGS[l] || {};
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = own[k] || base[k]; });
    Object.keys(own).forEach(function (k) { if (!(k in out)) out[k] = own[k]; });
    return out;
  }
  var S = stringsFor(locale);
  document.documentElement.lang = locale;
  document.documentElement.dir = S.dir || 'rtl';

  var char = window.CHARACTERS.becky;
  el.charName.textContent = (char.name && (char.name[locale] || char.name.ar)) || 'بيكي';

  /* ===== المحرك ===== */
  var savedMode = localStorage.getItem('becky.sttMode');
  var engine = window.CharEngine.create({
    locale: S.voice,
    tier: 'free',
    character: char,
    strings: S,
    stt: { mode: savedMode || 'auto', model: MODEL, dtype: 'q8' }
  });
  engine.mount(el.stage);
  engine.startMouth();

  /* ===== الحالة ===== */
  function setStatus(txt, offline) {
    el.status.textContent = txt;
    el.dot.classList.toggle('off', !!offline);
  }
  engine.on('state', function (d) {
    var s = d.state;
    el.call.classList.remove('is-idle', 'is-listening', 'is-thinking', 'is-speaking');
    el.call.classList.add('is-' + s);
    el.talk.classList.toggle('rec', s === 'listening');
    if (s === 'idle') setStatus(navigator.onLine ? S.idle : S.offline, !navigator.onLine);
    else setStatus(d.label, false);
  });

  var heardText = '';
  engine.on('transcript', function (t) {
    if (t) { heardText = t; el.line.textContent = t; el.line.classList.remove('queued'); }
  });
  engine.on('heard', function (t) { heardText = ''; handleUser(t); });
  engine.on('error', function (code) {
    var map = {
      'not-allowed': S.micDenied, 'service-not-allowed': S.micDenied,
      'no-speech': S.noSpeech, network: S.sttNetwork,
      'mic-failed': S.sttFail, 'stt-failed': S.sttFail
    };
    toast(map[code] || S.sttFail);
  });
  engine.on('progress', function (pct) {
    el.packBar.style.width = pct + '%';
    el.packBody.textContent = S.packDownloading.replace('{pct}', pct);
  });

  /* ===== الموجة ===== */
  (function () {
    var c = el.wave, ctx = c.getContext('2d');
    var bars = 34, level = 0, t = 0;
    function resize() {
      var r = c.getBoundingClientRect();
      c.width = Math.max(1, Math.floor(r.width * 2));
      c.height = Math.max(1, Math.floor(r.height * 2));
    }
    function draw() {
      t += 0.05;
      var st = engine.state;
      var target = st === 'speaking' ? 0.5 + 0.45 * Math.abs(Math.sin(t * 2.3) * Math.cos(t * 0.9))
                 : st === 'listening' ? 0.28 + 0.24 * Math.abs(Math.sin(t * 1.7))
                 : 0.06;
      level += (target - level) * 0.12;
      var w = c.width, h = c.height, mid = h / 2, gap = w / bars;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < bars; i++) {
        var d = Math.abs(i - (bars - 1) / 2) / ((bars - 1) / 2);
        var env = Math.pow(1 - d, 1.5);
        var jitter = 0.55 + 0.45 * Math.abs(Math.sin(t * 1.9 + i * 0.7));
        var bh = Math.max(2, h * 0.9 * level * env * jitter);
        var x = i * gap + gap * 0.25, bw = gap * 0.5;
        ctx.fillStyle = st === 'idle' ? 'rgba(104,108,90,.55)' : 'rgba(211,253,55,.85)';
        ctx.beginPath();
        if (ctx.roundRect) { ctx.roundRect(x, mid - bh / 2, bw, bh, bw / 2); ctx.fill(); }
        else { ctx.rect(x, mid - bh / 2, bw, bh); ctx.fill(); }
      }
      requestAnimationFrame(draw);
    }
    window.addEventListener('resize', resize);
    resize(); draw();
  })();

  /* الإضاءة: بتتفاعل مع حالتها وصوتها */
  (function lightLoop() {
    var t = 0, lvl = 0;
    function frame() {
      t += 0.05;
      var st = engine.state;
      var target = st === 'speaking' ? 0.55 + 0.45 * Math.abs(Math.sin(t * 3.1) * Math.cos(t * 1.3))
                 : st === 'listening' ? 0.22 + 0.16 * Math.abs(Math.sin(t * 1.1))
                 : 0.08 + 0.05 * Math.abs(Math.sin(t * 0.35));
      lvl += (target - lvl) * 0.14;
      el.call.style.setProperty('--lvl', lvl.toFixed(3));
      el.call.style.setProperty('--spin', (t * 22 % 360).toFixed(1) + 'deg');
      requestAnimationFrame(frame);
    }
    frame();
  })();

  function toast(t) {
    el.toastText.textContent = t;
    el.toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.toast.classList.remove('show'); }, 2600);
  }

  /* ===== المخ ===== */
  var history = [];
  function pushHistory(role, text) {
    history.push({ role: role, text: text });
    if (history.length > 24) history = history.slice(-24);
  }

  function askBrain(text) {
    if (!BRAIN_URL) return Promise.reject(new Error('no-brain'));
    var ctrl = new AbortController();
    var to = setTimeout(function () { ctrl.abort(); }, 20000);
    return fetch(BRAIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-B': BRAIN_TOKEN },
      body: JSON.stringify({ q: text, h: history.slice(-12), lang: locale }),
      signal: ctrl.signal
    }).then(function (r) {
      clearTimeout(to);
      if (!r.ok) throw new Error('http-' + r.status);
      return r.json();
    }).then(function (j) {
      if (!j || !j.reply) throw new Error('empty');
      return String(j.reply);
    });
  }

  function localReply(text) {
    var t = (text || '').trim().toLowerCase();
    if (/^(هاي|هلا|اهلا|أهلا|السلام|سلام|صباح|مساء|ازيك|إزيك|ازيكي|hi|hello|hey)/.test(t))
      return locale === 'en' ? "Hey Jimmy 😊 I'm right here." : 'أهلاً يا جيمي 😊 أنا هنا، قولي عملت إيه النهاردة؟';
    if (/(الساعة|الوقت|time)/.test(t)) {
      var n = new Date(), hh = n.getHours(), mm = n.getMinutes();
      return (locale === 'en' ? 'It is ' : 'الساعة عندك دلوقتي ') + hh + ':' + (mm < 10 ? '0' + mm : mm);
    }
    if (/(مين انتي|مين انت|اسمك|who are you|your name)/.test(t))
      return locale === 'en' ? "I'm Becky, your assistant." : 'أنا بيكي، مساعدتك.';
    if (/(شكرا|شكراً|تسلم|thanks|thank you)/.test(t))
      return locale === 'en' ? 'Any time, Jimmy ❤️' : 'العفو يا جيمي، ده واجبي ❤️';
    if (/(باي|سلام|اشوفك|أشوفك|bye|good night)/.test(t))
      return locale === 'en' ? 'See you, Jimmy.' : 'أشوفك على خير يا جيمي، وأنا موجودة لو احتجتني.';
    return '';
  }

  function handleUser(text) {
    text = (text || '').trim();
    if (!text) return;
    el.line.textContent = text;
    el.line.classList.remove('queued');
    pushHistory('user', text);
    engine.setState('thinking');

    if (!navigator.onLine) { queueAndAnswer(text); return; }

    askBrain(text).then(function (reply) {
      pushHistory('assistant', reply);
      showReply(reply, false);
    }).catch(function () {
      var local = localReply(text);
      if (local) { pushHistory('assistant', local); showReply(local, false); }
      else queueAndAnswer(text);
    });
  }

  function showReply(reply, wasQueued) {
    el.line.textContent = reply;
    el.line.classList.toggle('queued', !!wasQueued);
    engine.say(reply);
  }

  /* ===== المستني ===== */
  var KEY = 'becky.pending.v1';
  function getQueue() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function setQueue(q) { try { localStorage.setItem(KEY, JSON.stringify(q)); } catch (e) {} renderQueue(); }
  function renderQueue() {
    var n = getQueue().length;
    el.pending.hidden = n === 0;
    el.pcount.textContent = n;
    el.plabel.textContent = n === 1 ? S.queuedOne : S.queuedMany;
  }
  function queueAndAnswer(text) {
    var q = getQueue(); q.push({ text: text, at: Date.now() }); setQueue(q);
    var reply = navigator.onLine ? S.noBrain : S.queuedReply;
    el.line.textContent = reply;
    el.line.classList.add('queued');
    engine.say(reply);
    if (navigator.onLine && BRAIN_URL) setTimeout(flush, 1500);
  }
  function flush() {
    var q = getQueue();
    if (!q.length || !navigator.onLine) return;
    var first = q[0];
    askBrain(first.text).then(function (reply) {
      var rest = getQueue(); rest.shift(); setQueue(rest);
      pushHistory('user', first.text);
      pushHistory('assistant', reply);
      showReply(reply, true);
      toast(S.queuedSent);
      if (getQueue().length) setTimeout(flush, 900);
    }).catch(function () {});
  }
  window.addEventListener('online', function () { engine.setState('idle'); flush(); });
  window.addEventListener('offline', function () { engine.setState('idle'); });

  /* ===== الأزرار ===== */
  var askedPack = localStorage.getItem('becky.sttMode') != null;
  el.talk.addEventListener('click', function () {
    if (engine.state === 'listening') { engine.stopListening(); return; }
    if (engine.state === 'speaking') { engine.cancelSpeech(); return; }
    if (!askedPack && !window.CharSTT.hasBrowser()) { openSheet(); return; }
    engine.listen();
  });

  function openSheet() {
    el.packTitle.textContent = S.packTitle;
    el.packBody.textContent = S.packBody + ' ' + S.packSize.replace('{size}', PACK_MB);
    el.packGo.textContent = S.packDownload;
    el.packBrowser.textContent = S.packBrowser;
    el.sheet.classList.add('open');
  }
  function closeSheet() { el.sheet.classList.remove('open'); }

  el.packGo.addEventListener('click', async function () {
    el.packGo.disabled = true;
    try {
      await engine.prepareWhisper();
      localStorage.setItem('becky.sttMode', 'whisper');
      engine.mode = 'whisper';
      askedPack = true;
      closeSheet();
      toast(S.packReady);
      engine.listen();
    } catch (e) {
      el.packGo.disabled = false;
      el.packBody.textContent = S.packFailed;
    }
  });
  el.packBrowser.addEventListener('click', function () {
    localStorage.setItem('becky.sttMode', 'browser');
    engine.mode = 'browser';
    askedPack = true;
    closeSheet();
    engine.listen();
  });

  el.kb.addEventListener('click', function () {
    el.typebar.classList.add('open');
    setTimeout(function () { el.input.focus(); }, 120);
  });
  el.send.addEventListener('click', sendTyped);
  el.input.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendTyped(); });
  function sendTyped() {
    var v = el.input.value.trim();
    if (!v) return;
    el.input.value = '';
    el.typebar.classList.remove('open');
    handleUser(v);
  }
  el.mute.addEventListener('click', function () {
    var m = !engine.muted;
    engine.setMuted(m);
    el.waveArc.style.opacity = m ? '.2' : '1';
    toast(m ? S.soundOff : S.soundOn);
  });

  /* ===== الأصوات ===== */
  var TEST_SENT = 'إزيك يا جيمي، أنا بيكي، عاملة إيه النهاردة؟';
  function voiceRow(v, idx) {
    var d = document.createElement('div');
    d.className = 'v';
    d.style.cssText = 'display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #24252a';
    var m = document.createElement('div');
    m.style.cssText = 'flex:1;min-width:0';
    var n = document.createElement('div');
    n.style.cssText = 'font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    n.textContent = v.name || '(بدون اسم)';
    if (v.default) { var b = document.createElement('span'); b.textContent = 'افتراضي'; b.style.cssText = 'font-size:10px;background:#2A2C24;color:#D3FD37;border-radius:99px;padding:2px 6px;margin-inline-start:6px'; n.appendChild(b); }
    var l = document.createElement('div');
    l.style.cssText = 'font-size:11px;color:#8A8C80;margin-top:2px';
    l.textContent = v.lang + (v.localService ? ' · على الجهاز' : ' · شبكة');
    m.appendChild(n); m.appendChild(l);
    var btn = document.createElement('button');
    btn.textContent = 'جرّب';
    btn.style.cssText = 'min-width:62px;font-size:12.5px;padding:8px 10px';
    btn.onclick = function () {
      try { speechSynthesis.cancel(); } catch (e) {}
      var u = new SpeechSynthesisUtterance(TEST_SENT);
      u.voice = v; u.lang = v.lang; u.rate = 1; u.pitch = 1;
      btn.textContent = 'بيتكلم…';
      u.onend = u.onerror = function () { btn.textContent = 'جرّب'; };
      speechSynthesis.speak(u);
    };
    var pick = document.createElement('button');
    pick.textContent = 'اختار';
    pick.style.cssText = 'min-width:56px;font-size:12.5px;padding:8px 10px';
    pick.onclick = function () {
      var ar = arabicVoices();
      var i = ar.indexOf(v);
      engine.setVoice(i >= 0 ? i : null);
      localStorage.setItem('becky.voiceName', v.name || '');
      toast('الصوت اتغير');
    };
    d.appendChild(m); d.appendChild(btn); d.appendChild(pick);
    return d;
  }

  function arabicVoices() {
    var all = ('speechSynthesis' in window) ? (speechSynthesis.getVoices() || []) : [];
    var ar = all.filter(function (v) { return /^ar/i.test(v.lang); });
    ar.sort(function (a, b) {
      var ae = /^ar[-_]EG/i.test(a.lang) ? 0 : 1, be = /^ar[-_]EG/i.test(b.lang) ? 0 : 1;
      return ae - be;
    });
    return ar;
  }

  function renderVoices() {
    var ar = arabicVoices();
    el.voiceList.innerHTML = '';
    if (!ar.length) {
      var e = document.createElement('div');
      e.style.cssText = 'font-size:13px;color:#9A9C90;line-height:1.7;padding:6px 0';
      e.textContent = 'مفيش صوت عربي على الجهاز ده. بيتظبط من إعدادات أندرويد ← اللغة والإدخال ← تحويل النص لكلام.';
      el.voiceList.appendChild(e);
      return;
    }
    ar.forEach(function (v) { el.voiceList.appendChild(voiceRow(v)); });
  }

  el.setBtn.addEventListener('click', function () {
    renderVoices();
    el.voiceSheet.classList.add('open');
  });
  el.voiceClose.addEventListener('click', function () { el.voiceSheet.classList.remove('open'); });
  el.voiceCopy.addEventListener('click', function () {
    var ar = arabicVoices();
    var txt = ar.map(function (v) { return [v.name, v.lang, v.localService ? 'على الجهاز' : 'شبكة'].join(' | '); }).join('\n');
    if (!txt) txt = 'مفيش أصوات عربية';
    try { navigator.clipboard.writeText(txt); } catch (e) {}
    el.voiceHint.textContent = txt;
  });

  /* ===== المؤقت ===== */
  var startedAt = Date.now();
  setInterval(function () {
    var s = Math.floor((Date.now() - startedAt) / 1000);
    var m = Math.floor(s / 60);
    el.timer.textContent = (m < 10 ? '0' + m : m) + ':' + (s % 60 < 10 ? '0' + s % 60 : s % 60);
  }, 1000);

  if ('speechSynthesis' in window) {
    var savedVoice = localStorage.getItem('becky.voiceName');
    if (savedVoice) {
      speechSynthesis.onvoiceschanged = function () {
        var i = arabicVoices().findIndex(function (v) { return v.name === savedVoice; });
        if (i >= 0) engine.setVoice(i);
      };
    }
  }

  renderQueue();
  engine.setState('idle');
  el.input.placeholder = S.typeHere;
  el.send.textContent = S.send;

  setTimeout(function () {
    if ('speechSynthesis' in window && !engine.hasVoice()) toast(S.noArabicVoice);
  }, 1500);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
