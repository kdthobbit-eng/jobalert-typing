/* Job Alert Typing — engine
   Layouts: English, Hindi Mangal (Inscript, built-in mapping; OS Hindi keyboards also work),
   Hindi Krutidev / Remington (ASCII keys converted to Unicode Devanagari).
   Results use a word-level alignment (LCS) so one skipped word doesn't mark the rest wrong. */
(function () {
  "use strict";

  /* ---------- Inscript (Windows "Hindi Traditional") ---------- */
  var INSCRIPT = {
    "q":"ौ","w":"ै","e":"ा","r":"ी","t":"ू","y":"ब","u":"ह","i":"ग","o":"द","p":"ज","[":"ड","]":"़","\\":"ॉ",
    "a":"ो","s":"े","d":"्","f":"ि","g":"ु","h":"प","j":"र","k":"क","l":"त",";":"च","'":"ट",
    "z":"ॆ","x":"ं","c":"म","v":"न","b":"व","n":"ल","m":"स","/":"य","=":"ृ","`":"ॊ",
    "Q":"औ","W":"ऐ","E":"आ","R":"ई","T":"ऊ","Y":"भ","U":"ङ","I":"घ","O":"ध","P":"झ","{":"ढ","}":"ञ","|":"ऑ",
    "A":"ओ","S":"ए","D":"अ","F":"इ","G":"उ","H":"फ","J":"ऱ","K":"ख","L":"थ",":":"छ","\"":"ठ",
    "Z":"ऎ","X":"ँ","C":"ण","V":"ऩ","B":"ऴ","N":"ळ","M":"श","<":"ष",">":"।","?":"य़","~":"ऒ",
    "_":"ः","+":"ऋ","!":"ऍ","@":"ॅ","#":"्र","$":"र्","%":"ज्ञ","^":"त्र","&":"क्ष","*":"श्र"
  };

  /* ---------- Krutidev 010 / Remington ---------- */
  var KD = [
    [")Z","र्द्ध"],["ºz","ह्र"],["{k","क्ष"],["{","क्ष्"],["=","त्र"],["«","त्र्"],["|","द्य"],["K","ज्ञ"],["}","द्व"],
    ["J","श्र"],["Vª","ट्र"],["Mª","ड्र"],["Nª","छ्र"],["Ø","क्र"],["Ý","फ्र"],["æ","द्र"],["ç","प्र"],["Á","प्र"],["xz","ग्र"],
    ["#","रु"],[":","रू"],["v‚","ऑ"],["vks","ओ"],["vkS","औ"],["vk","आ"],["v","अ"],["b±","ईं"],["Ã","ई"],["bZ","ई"],["b","इ"],
    ["m","उ"],["Å","ऊ"],[",s","ऐ"],[",","ए"],["_","ऋ"],["ô","क्क"],["Dk","क"],["d","क"],["D","क्"],["[k","ख"],["[","ख्"],
    ["Xk","ग"],["x","ग"],["X","ग्"],["Ä","घ"],["?k","घ"],["?","घ्"],["³","ङ"],["Pk","च"],["p","च"],["P","च्"],["N","छ"],
    ["Tk","ज"],["t","ज"],["T","ज्"],[">","झ"],["÷","झ्"],["¥","ञ"],["ê","ट्ट"],["ë","ट्ठ"],["V","ट"],["B","ठ"],["ì","ड्ड"],["ï","ड्ढ"],
    ["M+","ड़"],["<+","ढ़"],["M","ड"],["<","ढ"],[".k","ण"],[".","ण्"],["Rk","त"],["r","त"],["R","त्"],["Fk","थ"],["F","थ्"],
    [")","द्ध"],["n","द"],["/k","ध"],["èk","ध"],["/","ध्"],["Ë","ध्"],["è","ध्"],["Uk","न"],["u","न"],["U","न्"],["Ik","प"],["i","प"],["I","प्"],
    ["Q+","फ़"],["Q","फ"],["¶","फ्"],["Ck","ब"],["c","ब"],["C","ब्"],["Hk","भ"],["H","भ्"],["Ek","म"],["e","म"],["E","म्"],
    [";","य"],["¸","य्"],["j","र"],["Yk","ल"],["y","ल"],["Y","ल्"],["G","ळ"],["Ok","व"],["o","व"],["O","व्"],
    ["'k","श"],["'","श्"],["\"k","ष"],["\"","ष्"],["Lk","स"],["l","स"],["L","स्"],["g","ह"],["È","ीं"],["z","्र"],
    ["‚","ॉ"],["ks","ो"],["kS","ौ"],["k","ा"],["h","ी"],["q","ु"],["w","ू"],["`","ृ"],["s","े"],["S","ै"],
    ["a","ं"],["¡","ँ"],["%","ः"],["W","ॅ"],["~j","्र"],["~","्"],["\\","?"],["+","़"],["^","‘"],["*","’"],["Þ","“"],["ß","”"],
    ["(",";"],["¼","("],["½",")"],["¿","{"],["À","}"],["¾","="],["A","।"],["-","."],["&","-"],["]",","],["@","/"],
    ["Z","\u0001"],["f","\u0002"]
  ];
  var KD_MAP = {}, KD_MAXLEN = 1;
  KD.forEach(function (p) { KD_MAP[p[0]] = p[1]; if (p[0].length > KD_MAXLEN) KD_MAXLEN = p[0].length; });

  var CONS = /[\u0915-\u0939\u0958-\u095F\u0929\u0931\u0934]/;
  var MATRA = /[\u093E-\u094C\u0901-\u0903\u0945\u0949\u0962\u0963]/;

  function krutiToUnicode(s) {
    var out = "", i = 0, n = s.length;
    while (i < n) {
      var hit = false;
      for (var L = Math.min(KD_MAXLEN, n - i); L > 0; L--) {
        var k = s.substr(i, L);
        if (Object.prototype.hasOwnProperty.call(KD_MAP, k)) { out += KD_MAP[k]; i += L; hit = true; break; }
      }
      if (!hit) { out += s[i]; i++; }
    }
    // half letter + aa sign = full letter
    out = out.replace(/\u094D\u093E/g, "");
    // ि (typed before the letter) moves after the consonant cluster
    var a = Array.from(out), r = [];
    for (var j = 0; j < a.length; j++) {
      if (a[j] === "\u0002") {
        var k2 = j + 1, cl = [];
        if (k2 < a.length && CONS.test(a[k2])) {
          cl.push(a[k2++]);
          if (a[k2] === "\u093C") cl.push(a[k2++]);
          while (k2 + 1 < a.length && a[k2] === "\u094D" && CONS.test(a[k2 + 1])) {
            cl.push(a[k2++], a[k2++]);
            if (a[k2] === "\u093C") cl.push(a[k2++]);
          }
          r.push.apply(r, cl); r.push("\u093F"); j = k2 - 1;
        } else { r.push("\u093F"); }
      } else r.push(a[j]);
    }
    // reph (Z typed after the syllable) moves before the consonant cluster
    for (var q = 0; q < r.length; q++) {
      if (r[q] !== "\u0001") continue;
      var p = q - 1;
      while (p >= 0 && MATRA.test(r[p])) p--;
      if (p >= 0 && r[p] === "\u093C") p--;
      if (p >= 0 && CONS.test(r[p])) {
        while (p - 2 >= 0 && r[p - 1] === "\u094D" && CONS.test(r[p - 2])) p -= 2;
        r.splice(q, 1); r.splice(p, 0, "र", "\u094D");
        q++;
      } else { r.splice(q, 1); q--; }
    }
    return r.join("").replace(/\u0002/g, "\u093F").normalize("NFC");
  }

  /* ---------- Word alignment & scoring ---------- */
  var PUNCT = /[।॥,\.;:\?!'"‘’“”\(\)\-–—\/]/g;
  function looseEq(a, b) { return a.replace(PUNCT, "").toLowerCase() === b.replace(PUNCT, "").toLowerCase(); }
  function words(t) { t = (t || "").trim(); return t ? t.split(/\s+/) : []; }

  function compare(passage, typed) {
    var A = words(passage.normalize("NFC")), B = words(typed.normalize("NFC"));
    var n = B.length, m = Math.min(A.length, n + 80);
    var ops = [];
    if (n === 0) return { ops: ops, typedWords: 0, correct: 0, full: 0, half: 0, omitted: 0, extra: 0, wrong: 0, attempted: 0 };
    var W = m + 1, dp = new Uint16Array((n + 1) * W);
    for (var i = n - 1; i >= 0; i--) for (var j = m - 1; j >= 0; j--) {
      dp[i * W + j] = B[i] === A[j] ? dp[(i + 1) * W + j + 1] + 1 : Math.max(dp[(i + 1) * W + j], dp[i * W + j + 1]);
    }
    var x = 0, y = 0, raw = [];
    while (x < n && y < m) {
      if (B[x] === A[y]) { raw.push(["ok", A[y], B[x]]); x++; y++; }
      else if (dp[(x + 1) * W + y] >= dp[x * W + y + 1]) { raw.push(["ins", null, B[x]]); x++; }
      else { raw.push(["del", A[y], null]); y++; }
    }
    while (x < n) { raw.push(["ins", null, B[x++]]); }
    // pair neighbouring del/ins into substitutions
    for (var k = 0; k < raw.length; k++) {
      var o = raw[k];
      if (o[0] === "ok") { ops.push(o); continue; }
      var dels = [], ins = [];
      while (k < raw.length && raw[k][0] !== "ok") { (raw[k][0] === "del" ? dels : ins).push(raw[k]); k++; }
      k--;
      var pairs = Math.min(dels.length, ins.length);
      for (var z = 0; z < pairs; z++) {
        var a = dels[z][1], b = ins[z][2];
        ops.push([looseEq(a, b) ? "half" : "sub", a, b]);
      }
      for (z = pairs; z < dels.length; z++) ops.push(["del", dels[z][1], null]);
      for (z = pairs; z < ins.length; z++) ops.push(["ins", null, ins[z][2]]);
    }
    // passage words after the last typed word are "not attempted", not mistakes
    while (ops.length && ops[ops.length - 1][0] === "del") ops.pop();
    var r = { ops: ops, typedWords: n, correct: 0, full: 0, half: 0, omitted: 0, extra: 0, wrong: 0, attempted: 0 };
    ops.forEach(function (o) {
      if (o[0] === "ok") r.correct++;
      else if (o[0] === "half") r.half++;
      else if (o[0] === "sub") { r.full++; r.wrong++; }
      else if (o[0] === "del") { r.full++; r.omitted++; }
      else if (o[0] === "ins") { r.full++; r.extra++; }
      if (o[0] !== "ins") r.attempted++;
    });
    return r;
  }

  /* ---------- Engine ---------- */
  function Engine(opt) {
    this.opt = opt;
    this.mode = opt.mode || "en"; // en | inscript | kruti
    this.passage = opt.passage.replace(/\s+/g, " ").trim().normalize("NFC");
    this.pWords = this.passage.split(" ");
    this.raw = ""; this.text = "";
    this.started = false; this.finished = false;
    this.total = (opt.minutes || 10) * 60;
    this.elapsed = 0; this.t0 = 0;
    this.keystrokes = 0; this.backspaces = 0;
  }
  Engine.prototype.attach = function (ta) {
    var self = this; this.ta = ta;
    this.ac = new AbortController(); var sig = { signal: this.ac.signal };
    ["autocomplete", "autocorrect", "autocapitalize", "spellcheck"].forEach(function (a) { ta.setAttribute(a, "off"); });
    ta.spellcheck = false; ta.value = "";
    ["paste", "copy", "cut", "drop", "contextmenu", "dragstart"].forEach(function (ev) {
      ta.addEventListener(ev, function (e) { e.preventDefault(); }, sig);
    });
    ta.addEventListener("keydown", function (e) {
      if (self.finished) { e.preventDefault(); return; }
      if (/^(Arrow|Home|End|PageUp|PageDown)/.test(e.key)) e.preventDefault();
      if ((e.ctrlKey || e.metaKey) && /^[azxcv]$/i.test(e.key)) e.preventDefault();
      if (e.key === "Tab") e.preventDefault();
      if (self.opt.onKey) self.opt.onKey(e, true);
    }, sig);
    ta.addEventListener("keyup", function (e) { if (self.opt.onKey) self.opt.onKey(e, false); }, sig);
    ta.addEventListener("beforeinput", function (e) {
      if (self.finished) { e.preventDefault(); return; }
      if (!e.cancelable) return; // composition on mobile: handled in "input"
      var t = e.inputType;
      if (t === "insertText") { e.preventDefault(); self.insert(e.data || ""); }
      else if (t === "insertLineBreak" || t === "insertParagraph") { e.preventDefault(); self.insert(" "); }
      else if (t === "deleteContentBackward") { e.preventDefault(); self.backspace(1); }
      else if (t === "deleteWordBackward") { e.preventDefault(); self.backspace("word"); }
      else { e.preventDefault(); }
    }, sig);
    ta.addEventListener("input", function () { self.resync(); }, sig);
    var toEnd = function () { var l = ta.value.length; if (ta.selectionStart !== l || ta.selectionEnd !== l) ta.setSelectionRange(l, l); };
    ta.addEventListener("click", toEnd, sig); ta.addEventListener("select", toEnd, sig); ta.addEventListener("focus", toEnd, sig);
  };
  Engine.prototype.start = function () {
    if (this.started) return;
    var self = this; this.started = true; this.t0 = Date.now();
    this.timer = setInterval(function () {
      self.elapsed = Math.min(self.total, (Date.now() - self.t0) / 1000);
      if (self.opt.onTick) self.opt.onTick(self.total - self.elapsed, self.live());
      if (self.elapsed >= self.total) self.finish("time");
    }, 250);
    if (this.opt.onStart) this.opt.onStart();
  };
  Engine.prototype.mapChar = function (ch) {
    if (this.mode === "inscript") return Object.prototype.hasOwnProperty.call(INSCRIPT, ch) ? INSCRIPT[ch] : ch;
    return ch;
  };
  Engine.prototype.insert = function (s) {
    if (this.finished || !s) return;
    this.start();
    for (var i = 0; i < s.length; i++) {
      var ch = s[i] === "\n" || s[i] === "\t" ? " " : s[i];
      this.raw += this.mode === "kruti" ? ch : this.mapChar(ch);
      this.keystrokes++;
    }
    this.render();
  };
  Engine.prototype.backspace = function (n) {
    if (this.finished) return;
    if (this.opt.backspace === false) { this.render(); return; }
    if (n === "word") { this.raw = this.raw.replace(/\S+\s*$/, ""); }
    else { var a = Array.from(this.raw); a.splice(-1, 1); this.raw = a.join(""); }
    this.backspaces++;
    this.render();
  };
  Engine.prototype.resync = function () {
    var val = this.ta.value;
    if (val === this.text) return;
    if (this.finished) { this.render(); return; }
    var cur = this.text, p = 0;
    while (p < cur.length && p < val.length && cur[p] === val[p]) p++;
    if (val.length < cur.length && p === val.length) {
      if (this.opt.backspace === false) { this.render(); return; }
      if (this.mode === "kruti") { while (this.raw && krutiToUnicode(this.raw).length > val.length) this.raw = this.raw.slice(0, -1); }
      else this.raw = val;
      this.backspaces++; this.render(); return;
    }
    if (p === cur.length) { this.insert(val.slice(p)); return; }
    if (this.mode === "en") { this.start(); this.keystrokes += Math.max(0, val.length - cur.length); this.raw = val; this.render(); return; }
    this.render();
  };
  Engine.prototype.render = function () {
    this.text = this.mode === "kruti" ? krutiToUnicode(this.raw) : this.raw.normalize("NFC");
    if (this.ta) {
      this.ta.value = this.text;
      var l = this.text.length; try { this.ta.setSelectionRange(l, l); } catch (e) {}
      this.ta.scrollTop = this.ta.scrollHeight;
    }
    if (this.opt.onUpdate) this.opt.onUpdate(this.live());
  };
  Engine.prototype.typedKeystrokes = function () { return this.mode === "kruti" ? this.raw.length : Array.from(this.text).length; };
  Engine.prototype.live = function () {
    var tw = words(this.text), endsSpace = /\s$/.test(this.text) || this.text === "";
    var cur = endsSpace ? tw.length : tw.length - 1;
    // live alignment: a skipped or extra word does not turn every later word red
    var P = this.pWords, states = [], wrong = 0, p = 0;
    for (var i = 0; i < tw.length && i < cur; i++) {
      var w = tw[i];
      if (w === P[p]) { states[p++] = true; continue; }
      var k = -1;
      for (var d = 1; d <= 3; d++) if (P[p + d] === w) { k = p + d; break; }
      if (k > 0) { while (p < k) { states[p++] = false; wrong++; } states[p++] = true; continue; }
      if (i + 1 < cur && tw[i + 1] === P[p]) { wrong++; continue; }
      states[p++] = false; wrong++;
    }
    cur = p;
    var mins = Math.max(this.elapsed, 1) / 60;
    var gross = this.started && this.elapsed >= 5 ? (this.typedKeystrokes() / 5) / mins : 0;
    var curWord = endsSpace ? "" : (tw[tw.length - 1] || ""), target = this.pWords[cur] || "";
    return {
      current: Math.max(cur, 0), states: states, wrongLive: wrong, typedWords: tw.length,
      gross: gross, net: Math.max(0, gross - wrong / mins), curOk: target.indexOf(curWord) === 0,
      remaining: this.total - this.elapsed, elapsed: this.elapsed
    };
  };
  Engine.prototype.finish = function (why) {
    if (this.finished) return; this.finished = true;
    clearInterval(this.timer);
    if (this.started) this.elapsed = Math.min(this.total, (Date.now() - this.t0) / 1000);
    var c = compare(this.passage, this.text);
    var mins = Math.max(this.elapsed, 1) / 60;
    var ks = this.typedKeystrokes();
    var gross = this.started ? (ks / 5) / mins : 0;
    var errors = c.full + c.half / 2;
    var res = {
      reason: why || "submit", minutes: mins, elapsed: this.elapsed, totalTime: this.total,
      keystrokes: ks, backspaces: this.backspaces, passageWords: this.pWords.length,
      typedWords: c.typedWords, correct: c.correct, full: c.full, half: c.half,
      wrong: c.wrong, omitted: c.omitted, extra: c.extra, errors: errors,
      gross: gross, net: Math.max(0, gross - errors / mins),
      wordSpeed: c.typedWords / mins,
      accuracy: c.typedWords ? Math.max(0, 100 * c.correct / Math.max(1, c.correct + c.full + c.half)) : 0,
      errorPct: c.typedWords ? 100 * errors / c.typedWords : 0,
      ops: c.ops, text: this.text
    };
    if (this.ta) this.ta.blur();
    if (this.opt.onFinish) this.opt.onFinish(res);
    return res;
  };
  Engine.prototype.destroy = function () { clearInterval(this.timer); this.finished = true; if (this.ac) this.ac.abort(); };

  /* ---------- Helpers for pages ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function renderPassage(el, engine) {
    el.innerHTML = engine.pWords.map(function (w, i) { return '<span class="w" data-i="' + i + '">' + esc(w) + "</span>"; }).join(" ");
    var spans = el.querySelectorAll(".w"), last = { cur: -1, n: 0 };
    return function update(live, highlight) {
      var cur = live.current;
      for (var i = 0; i < Math.max(live.states.length, last.n); i++) {
        var s = spans[i]; if (!s) continue;
        s.classList.remove("ok", "bad", "cur");
        if (highlight !== false && i < live.states.length) s.classList.add(live.states[i] ? "ok" : "bad");
      }
      if (spans[last.cur]) spans[last.cur].classList.remove("cur", "warn");
      if (spans[cur]) {
        spans[cur].classList.add("cur");
        spans[cur].classList.toggle("warn", highlight !== false && !live.curOk);
        var top = spans[cur].offsetTop - el.offsetTop, h = el.clientHeight;
        if (top < el.scrollTop + 8 || top > el.scrollTop + h * 0.55) el.scrollTop = Math.max(0, top - h * 0.3);
      }
      last.cur = cur; last.n = live.states.length;
    };
  }
  function renderDiff(ops) {
    return ops.map(function (o) {
      if (o[0] === "ok") return '<span class="d-ok">' + esc(o[1]) + "</span>";
      if (o[0] === "sub") return '<span class="d-sub" title="Typed: ' + esc(o[2]) + '"><s>' + esc(o[1]) + "</s> <b>" + esc(o[2]) + "</b></span>";
      if (o[0] === "half") return '<span class="d-half" title="Typed: ' + esc(o[2]) + '"><s>' + esc(o[1]) + "</s> <b>" + esc(o[2]) + "</b></span>";
      if (o[0] === "del") return '<span class="d-del">' + esc(o[1]) + "</span>";
      return '<span class="d-ins">+' + esc(o[2]) + "</span>";
    }).join(" ");
  }
  function mistakeList(ops, max) {
    var out = [];
    ops.forEach(function (o) {
      if (o[0] === "ok") return;
      out.push({ type: o[0], expected: o[1] || "—", typed: o[2] || "—" });
    });
    return max ? out.slice(0, max) : out;
  }
  function fmtTime(sec) { sec = Math.max(0, Math.ceil(sec)); var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }

  /* key labels for an on-screen keyboard */
  function keyLabel(mode, ch) {
    if (mode === "inscript") return INSCRIPT[ch] || ch;
    if (mode === "kruti") { var u = KD_MAP[ch]; if (u === "\u0001") return "र्"; if (u === "\u0002") return "ि"; return u || ch; }
    return ch;
  }

  window.JA = {
    Engine: Engine, krutiToUnicode: krutiToUnicode, compare: compare, renderPassage: renderPassage,
    renderDiff: renderDiff, mistakeList: mistakeList, fmtTime: fmtTime, keyLabel: keyLabel, esc: esc,
    INSCRIPT: INSCRIPT,
    passages: function (lang) { return (window.JA_PASSAGES || []).filter(function (p) { return p.lang === lang; }); },
    MODES: {
      en: { label: "English", lang: "en" },
      inscript: { label: "Hindi — Mangal (Inscript)", lang: "hi" },
      kruti: { label: "Hindi — Krutidev / Remington", lang: "hi" }
    }
  };
})();
