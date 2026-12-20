/* محرك الشخصية — مستقل تمامًا عن أي شخصية أو واجهة
   بياخد: رسمة الشخصية (SVG فيه data-part) + إعدادات اللغة والطبقة والصوت
   وبيدي: حالات (ساكتة/بتسمع/بتفكر/بتتكلم) + صوت داخل وخارج + حركة بق
   © جمال أيمن */
(function () {
  'use strict';

  var PARTS = ['head', 'bust', 'mouth', 'lid', 'strand'];

  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  function Character(opts) {
    if (!(this instanceof Character)) return new Character(opts);
    opts = opts || {};
    this.opts = opts;
    this.locale = opts.locale || 'ar';
    this.tier = opts.tier || 'free';
    this.character = opts.character || {};
    this.strings = opts.strings || {};
    this.mode = (opts.stt && opts.stt.mode) || 'auto';
    this.model = (opts.stt && opts.stt.model) || 'onnx-community/whisper-tiny';
    this.dtype = (opts.stt && opts.stt.dtype) || 'q8';
    this.state = 'idle';
    this.handlers = {};
    this.parts = {};
    this.recorder = null;
    this.browserRec = null;
    this.voice = null;
    this.voiceIndex = null;
    this.muted = false;
    this._mouthRAF = 0;
    this._blinkTimer = 0;
  }

  Character.prototype.on = function (name, fn) {
    (this.handlers[name] = this.handlers[name] || []).push(fn);
    return this;
  };
  Character.prototype.emit = function (name, data) {
    (this.handlers[name] || []).forEach(function (fn) { try { fn(data); } catch (e) {} });
  };
  Character.prototype.t = function (key, vars) {
    var s = (this.strings && this.strings[key]) || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  };

  /* ===== التركيب ===== */
  Character.prototype.mount = function (container) {
    var self = this;
    this.root = container;
    var svgText = this.character.svg || '';
    if (svgText) container.innerHTML = svgText;
    var svg = container.querySelector('svg');
    if (svg) {
      PARTS.forEach(function (p) {
        var list = svg.querySelectorAll('[data-part="' + p + '"]');
        self.parts[p] = list.length > 1 ? Array.prototype.slice.call(list) : list[0];
      });
    }
    this.svg = svg;
    this.startLife();
    return this;
  };

  Character.prototype.startLife = function () {
    var self = this;
    if (!this.svg) return;
    this.svg.classList.add('char-live');
    /* رمشة غير منتظمة شوية عشان تبان حية */
    function blinkLoop() {
      var delay = 2600 + Math.random() * 4200;
      self._blinkTimer = setTimeout(function () {
        self.blink();
        if (Math.random() > 0.7) setTimeout(function () { self.blink(); }, 260);
        blinkLoop();
      }, delay);
    }
    blinkLoop();
  };

  Character.prototype.blink = function () {
    var lids = this.parts.lid;
    if (!lids) return;
    var list = lids.length ? lids : [lids];
    list.forEach(function (l) {
      l.classList.add('blinking');
      setTimeout(function () { l.classList.remove('blinking'); }, 170);
    });
  };

  Character.prototype.setState = function (s) {
    if (this.state === s) return;
    this.state = s;
    if (this.root) {
      this.root.classList.remove('is-idle', 'is-listening', 'is-thinking', 'is-speaking');
      this.root.classList.add('is-' + s);
    }
    this.emit('state', { state: s, label: this.t(s) });
  };

  /* ===== الكلام ===== */
  Character.prototype.pickVoice = function (lang) {
    if (!('speechSynthesis' in window)) return null;
    var vs = window.speechSynthesis.getVoices() || [];
    var want = (lang || this.locale || 'ar').split('-')[0];
    var pool = vs.filter(function (v) { return new RegExp('^' + want, 'i').test(v.lang); });
    if (!pool.length) return null;
    if (this.voiceIndex != null && pool[this.voiceIndex]) return pool[this.voiceIndex];
    var exact = pool.filter(function (v) { return v.lang.toLowerCase() === (lang || '').toLowerCase(); });
    var pick = (exact[0] || pool.filter(function (v) { return v.localService; })[0] || pool[0]);
    return pick;
  };

  Character.prototype.voices = function (lang) {
    if (!('speechSynthesis' in window)) return [];
    var want = (lang || this.locale || 'ar').split('-')[0];
    return (window.speechSynthesis.getVoices() || []).filter(function (v) {
      return new RegExp('^' + want, 'i').test(v.lang);
    });
  };

  Character.prototype.setVoice = function (index) {
    this.voiceIndex = index;
    this.voice = this.pickVoice(this.locale);
    return this.voice;
  };

  Character.prototype.hasVoice = function (lang) {
    return !!this.pickVoice(lang);
  };

  Character.prototype.say = function (text, done) {
    var self = this;
    text = (text || '').trim();
    if (!text || this.muted || !('speechSynthesis' in window)) { if (done) done(); return; }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    u.lang = this.locale;
    this.voice = this.voice || this.pickVoice(this.locale);
    if (this.voice) u.voice = this.voice;
    u.rate = 0.98; u.pitch = 1.05;
    var finished = false;
    function finish() {
      if (finished) return; finished = true;
      self.setState('idle');
      if (done) done();
    }
    u.onstart = function () { self.setState('speaking'); };
    u.onboundary = function (e) { self.pulse(Math.min(1, 0.45 + (e.charLength || 2) / 12)); };
    u.onend = finish;
    u.onerror = finish;
    setTimeout(function () {
      if (!finished && !window.speechSynthesis.speaking) finish();
    }, Math.min(25000, 2500 + text.length * 160));
    window.speechSynthesis.speak(u);
  };

  Character.prototype.cancelSpeech = function () {
    try { window.speechSynthesis.cancel(); } catch (e) {}
    this.setState('idle');
  };

  Character.prototype.setMuted = function (m) {
    this.muted = !!m;
    if (m) this.cancelSpeech();
  };

  /* ===== حركة البق ===== */
  Character.prototype.pulse = function (v) {
    this._pulse = Math.max(this._pulse || 0, v);
  };

  Character.prototype.startMouth = function () {
    var self = this;
    var mouth = this.parts.mouth;
    if (!mouth) return;
    var t = 0;
    cancelAnimationFrame(this._mouthRAF);
    (function loop() {
      t += 0.18;
      var open;
      if (self.state === 'speaking') {
        var osc = Math.abs(Math.sin(t) * Math.cos(t * 0.41));
        open = 1.6 + 8.4 * Math.max(osc, (self._pulse || 0) * 0.8);
        self._pulse = (self._pulse || 0) * 0.82;
      } else if (self.state === 'listening') {
        open = 0.6 + 1.2 * Math.abs(Math.sin(t * 0.7));
      } else {
        open = 0;
      }
      mouth.setAttribute('ry', open.toFixed(2));
      self._mouthRAF = requestAnimationFrame(loop);
    })();
  };

  /* ===== السماع ===== */
  Character.prototype.canListen = function () {
    return !!(window.CharSTT && (window.CharSTT.hasBrowser() || window.isSecureContext));
  };

  Character.prototype.prepareWhisper = function (onProgress) {
    return window.CharSTT.loadWhisper(this.model, this.dtype, onProgress);
  };

  Character.prototype.listen = async function () {
    var self = this;
    if (this.state === 'listening') { this.stopListening(); return; }
    if (this.state === 'speaking') { this.cancelSpeech(); }
    this.setState('listening');
    this.emit('transcript', '');

    var useWhisper = this.mode === 'whisper' || (this.mode === 'auto' && !window.CharSTT.hasBrowser());
    if (this.mode === 'browser') useWhisper = false;

    if (!useWhisper) {
      this.browserRec = window.CharSTT.listenBrowser(
        this.locale,
        function (txt, final) { self.emit('transcript', txt); if (final) self._finishWith(txt); },
        function () { if (self.state === 'listening') self.setState('idle'); },
        function (err) { self.emit('error', err); self.setState('idle'); }
      );
      return;
    }

    try {
      this.recorder = window.CharSTT.createRecorder();
      await this.recorder.start();
      this.emit('mic', true);
      var limit = setTimeout(function () { if (self.state === 'listening') self.stopListening(); }, 15000);
      this._limit = limit;
    } catch (e) {
      this.emit('error', (e && e.name) === 'NotAllowedError' ? 'not-allowed' : 'mic-failed');
      this.setState('idle');
    }
  };

  Character.prototype.stopListening = async function () {
    var self = this;
    clearTimeout(this._limit);
    if (this.browserRec) { try { this.browserRec.stop(); } catch (e) {} this.browserRec = null; return; }
    if (!this.recorder) { this.setState('idle'); return; }
    this.setState('thinking');
    var pcm;
    try { pcm = await this.recorder.stop(); } catch (e) { this.emit('error', 'mic-failed'); this.setState('idle'); return; }
    this.recorder = null;
    this.emit('mic', false);
    try {
      var text = await window.CharSTT.transcribe(pcm, this.locale, this.model, this.dtype, function (pct) {
        self.emit('progress', pct);
      });
      if (!text) { this.emit('error', 'no-speech'); this.setState('idle'); return; }
      this._finishWith(text);
    } catch (e) {
      this.emit('error', 'stt-failed');
      this.setState('idle');
    }
  };

  Character.prototype._finishWith = function (text) {
    this.emit('transcript', text);
    this.emit('heard', text);
  };

  Character.prototype.destroy = function () {
    cancelAnimationFrame(this._mouthRAF);
    clearTimeout(this._blinkTimer);
    clearTimeout(this._limit);
    this.cancelSpeech();
  };

  window.CharEngine = { create: function (opts) { return new Character(opts); }, version: '1.0' };
})();
