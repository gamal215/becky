/* السمع: Whisper جوه المتصفح (Transformers.js) + سمع المتصفح كتحسين اختياري */
(function () {
  'use strict';

  var CDN = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3/dist/';
  var LIB = './transformers.min.js';
  var DEFAULT_MODEL = 'onnx-community/whisper-tiny';
  var pipe = null, loading = null;

  function browserSTT() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function loadWhisper(model, dtype, onProgress) {
    if (pipe) return Promise.resolve(pipe);
    if (loading) return loading;
    loading = (async function () {
      var mod = await import(LIB);
      var env = mod.env;
      env.allowLocalModels = false;
      if (!env.backends.onnx.wasm.wasmPaths) env.backends.onnx.wasm.wasmPaths = CDN;
      var p = await mod.pipeline('automatic-speech-recognition', model || DEFAULT_MODEL, {
        dtype: dtype || 'q8',
        device: 'wasm',
        progress_callback: function (d) {
          if (!onProgress) return;
          if (d && d.status === 'progress' && d.total) onProgress(Math.round(d.loaded / d.total * 100));
        }
      });
      pipe = p;
      return p;
    })();
    loading.catch(function () { loading = null; });
    return loading;
  }

  /* تسجيل من المايك وتحويله ١٦ كيلو */
  function Recorder() {
    var stream = null, ctx = null, node = null, chunks = [], sampleRate = 48000;
    return {
      start: async function () {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        sampleRate = ctx.sampleRate;
        var src = ctx.createMediaStreamSource(stream);
        node = ctx.createScriptProcessor(4096, 1, 1);
        chunks = [];
        node.onaudioprocess = function (e) {
          var d = e.inputBuffer.getChannelData(0);
          chunks.push(new Float32Array(d));
        };
        var mute = ctx.createGain(); mute.gain.value = 0;
        src.connect(node); node.connect(mute); mute.connect(ctx.destination);
      },
      stop: function () {
        return new Promise(function (resolve) {
          try { node && node.disconnect(); } catch (e) {}
          try { ctx && ctx.close(); } catch (e) {}
          try { stream && stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
          var total = 0, i;
          for (i = 0; i < chunks.length; i++) total += chunks[i].length;
          var out = new Float32Array(total), off = 0;
          for (i = 0; i < chunks.length; i++) { out.set(chunks[i], off); off += chunks[i].length; }
          chunks = [];
          if (sampleRate === 16000) { resolve(out); return; }
          /* إعادة عيّنة بسيطة */
          var ratio = sampleRate / 16000;
          var n = Math.floor(out.length / ratio);
          var res = new Float32Array(n);
          for (var j = 0; j < n; j++) {
            var pos = j * ratio, idx = Math.floor(pos), frac = pos - idx;
            var a = out[idx] || 0, b = out[idx + 1] || 0;
            res[j] = a + (b - a) * frac;
          }
          resolve(res);
        });
      }
    };
  }

  window.CharSTT = {
    hasBrowser: function () { return !!browserSTT(); },
    loadWhisper: loadWhisper,
    isWhisperReady: function () { return !!pipe; },
    createRecorder: function () { return Recorder(); },
    transcribe: async function (pcm, lang, model, dtype, onProgress) {
      var p = await loadWhisper(model, dtype, onProgress);
      var res = await p(pcm, { language: (lang || 'ar').split('-')[0], task: 'transcribe', chunk_length_s: 30, stride_length_s: 5 });
      return (res && res.text || '').trim();
    },
    /* سمع المتصفح */
    listenBrowser: function (lang, onText, onEnd, onError) {
      var SR = browserSTT();
      if (!SR) { onError('unsupported'); return null; }
      var rec = new SR();
      rec.lang = lang; rec.continuous = false; rec.interimResults = true; rec.maxAlternatives = 1;
      rec.onresult = function (e) {
        var txt = '', final = false;
        for (var i = e.resultIndex; i < e.results.length; i++) {
          txt += e.results[i][0].transcript;
          if (e.results[i].isFinal) final = true;
        }
        onText(txt, final);
        if (final) { try { rec.stop(); } catch (x) {} }
      };
      rec.onerror = function (e) { onError(e.error || 'error'); };
      rec.onend = function () { onEnd(); };
      try { rec.start(); } catch (e) { onError('start-failed'); }
      return rec;
    }
  };
})();
