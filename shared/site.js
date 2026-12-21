/* Job Alert Typing — full site (demo). Hash-routed pages shared by all three designs.
   Data lives in the browser (localStorage) because this demo runs on GitHub Pages. */
(function () {
  "use strict";
  var JA = window.JA, esc = JA.esc;
  var T = {}, NS = "ja", $app;

  /* ---------------- data ---------------- */
  var LAYOUT = { kruti: "कृतिदेव", inscript: "मंगल", en: "English" };
  var LAYOUT_FULL = { kruti: "हिंदी कृतिदेव (Remington)", inscript: "हिंदी मंगल (Inscript)", en: "English" };
  var EXAMS = [
    { id: "upsssc", name: "UPSSSC कनिष्ठ सहायक", en: "UPSSSC Junior Assistant", icon: "📝", layouts: ["kruti", "inscript", "en"], min: 10, target: { hi: 25, en: 30 }, color: "#4f46e5",
      about: "उत्तर प्रदेश की लिपिकीय भर्तियों के टाइपिंग टेस्ट जैसा अभ्यास। हिंदी कृतिदेव और मंगल, दोनों में।" },
    { id: "highcourt", name: "High Court / Civil Court", en: "Court Clerk & Assistant", icon: "⚖️", layouts: ["kruti", "inscript", "en"], min: 10, target: { hi: 25, en: 30 }, color: "#0f766e",
      about: "कोर्ट क्लर्क, सहायक और कनिष्ठ लिपिक पदों के टाइपिंग टेस्ट के लिए न्यायालय से जुड़े विषयों पर पैसेज।" },
    { id: "ssc", name: "SSC CHSL / CGL (DEST)", en: "SSC Skill Test", icon: "⌨️", layouts: ["en", "inscript"], min: 15, target: { hi: 30, en: 35 }, color: "#c2410c",
      about: "SSC स्किल टेस्ट जैसा अभ्यास, English और हिंदी यूनिकोड (मंगल) में।" },
    { id: "cpct", name: "CPCT अभ्यास", en: "CPCT Practice", icon: "💻", layouts: ["en", "inscript"], min: 15, target: { hi: 20, en: 30 }, color: "#7c3aed",
      about: "कंप्यूटर दक्षता प्रमाणन जैसी टाइपिंग का अभ्यास, English और मंगल में।" },
    { id: "police", name: "UP Police लिपिक / ASI", en: "Police Clerk Typing", icon: "🛡️", layouts: ["kruti", "en"], min: 10, target: { hi: 25, en: 30 }, color: "#1d4ed8",
      about: "पुलिस विभाग की लिपिकीय भर्तियों जैसा टाइपिंग अभ्यास।" },
    { id: "deo", name: "Data Entry Operator", en: "DEO Practice", icon: "📊", layouts: ["en", "inscript"], min: 15, target: { hi: 25, en: 35 }, color: "#0369a1",
      about: "डेटा एंट्री ऑपरेटर पदों के लिए तेज़ और शुद्ध टाइपिंग।" },
    { id: "endurance", name: "20 मिनट Endurance", en: "Long Test", icon: "⏱️", layouts: ["kruti", "inscript", "en"], min: 20, target: { hi: 30, en: 35 }, color: "#be123c",
      about: "लंबा टेस्ट, बड़ा पैसेज। तेज़ टाइपिस्ट भी 20 मिनट में पूरा पैसेज नहीं कर पाता।" }
  ];
  var FAQ = [
    ["क्या यह टाइपिंग टेस्ट मोबाइल पर चलेगा?", "हाँ, साइट मोबाइल पर खुलती है और English टेस्ट मोबाइल पर दिया जा सकता है। हिंदी कृतिदेव और मंगल का असली अभ्यास कंप्यूटर कीबोर्ड पर करना बेहतर है।"],
    ["कृतिदेव मोड कैसे काम करता है?", "सामान्य English कीबोर्ड पर Remington (कृतिदेव) लेआउट से टाइप करें। स्क्रीन पर अपने आप यूनिकोड हिंदी बनती है, कोई फ़ॉन्ट इंस्टॉल नहीं करना पड़ता।"],
    ["मंगल (Inscript) के लिए क्या कंप्यूटर में हिंदी कीबोर्ड चाहिए?", "नहीं। साइट में Inscript लेआउट पहले से है। अगर आपके कंप्यूटर में हिंदी कीबोर्ड चालू है, तो वह भी काम करेगा।"],
    ["Gross और Net speed कैसे निकलती है?", "5 keystroke को 1 शब्द माना जाता है। Gross speed = (कुल keystroke ÷ 5) ÷ मिनट। Net speed = Gross speed − (गलतियाँ ÷ मिनट)।"],
    ["पूरी और आधी गलती क्या है?", "गलत शब्द, छूटा शब्द या अतिरिक्त शब्द पूरी गलती है। विराम चिह्न या capital letter की गलती आधी गलती मानी जाती है।"],
    ["क्या Backspace बंद किया जा सकता है?", "हाँ। हर टेस्ट से पहले Backspace चालू या बंद करने का विकल्प है, क्योंकि कुछ परीक्षाओं में यह बंद रहता है।"],
    ["मेरे नतीजे कहाँ सेव होते हैं?", "इस डेमो में नतीजे आपके ब्राउज़र में सेव होते हैं। असली वेबसाइट में यह सर्वर पर सेव होंगे और किसी भी फ़ोन या कंप्यूटर से दिखेंगे।"],
    ["क्या आधिकारिक परीक्षा के नियम यही हैं?", "यह अभ्यास के लिए है। हर परीक्षा के आधिकारिक नियम उसकी अधिसूचना में देखें।"]
  ];
  var BASE_NOTICES = [
    { d: "2026-12-21", t: "Job Alert Typing का नया डेमो तैयार: 7 परीक्षाएँ, 3 लेआउट, 2 से 20 मिनट के टेस्ट।", tag: "नया" },
    { d: "2026-12-20", t: "20 मिनट Endurance टेस्ट जोड़े गए, बड़े पैसेज के साथ।", tag: "टेस्ट" },
    { d: "2026-12-19", t: "कृतिदेव, मंगल और English के लिए कीबोर्ड पाठ (Learn Typing) शुरू।", tag: "सीखें" },
    { d: "2026-12-18", t: "रिज़ल्ट में अब पूरी और आधी गलतियाँ अलग दिखती हैं, शब्द-दर-शब्द जाँच के साथ।", tag: "अपडेट" },
    { d: "2026-12-17", t: "Daily Live Typing: हर दिन एक नया पैसेज, सबके लिए एक ही टेस्ट।", tag: "Live" }
  ];
  var SAMPLE_BOARD = [
    ["नमूना: अंकित", 41.2, 97.1], ["नमूना: पूजा", 38.6, 96.4], ["नमूना: राहुल", 36.9, 95.2], ["नमूना: सना", 34.1, 94.8], ["नमूना: विकास", 31.7, 93.5]
  ];

  /* lessons: raw key strings; target text is built from the layout */
  var LESSONS = {
    en: [
      ["Home row", "asdf jkl; asdf jkl; ask lad sad fall jak dad lass flask salad alas glad flag gall hall shall dash"],
      ["Top row", "qwer uiop type quiet tower power route outer pity your ripe write equip quote upper rope wipe"],
      ["Bottom row", "zxcv bnm, zinc calm cabin mix van ban numb comb brave climb vex oxen zone bronze maxim"],
      ["Capital letters", "India Delhi Lucknow Banda Kanpur Agra Prayagraj Varanasi Court Office Notice Order Judge Clerk"],
      ["Common words", "the and of to in is for with that on by this be are from at as it an or which was has have"],
      ["Short sentences", "The office opens at ten. Please submit the form today. The court will hear the matter tomorrow."]
    ],
    kruti: [
      ["होम रो (a s d f g h j k l ;)", "dk lk jk gk ;k dh lh jh gh ds ls js gs fd fl fj fg dkj lkj gkj ;kj dky jkx"],
      ["ऊपर की लाइन", "uke dke tu tye eu ou rw eq iku ikuh rkj ue ;g og ij rqe tc vc ;s os"],
      ["नीचे की लाइन", "cl ny xksn mu vxj cgu cku nku xk; ck/k nl ckr ny mij vc rc ;gka ogka"],
      ["Shift अक्षर", "Hkkjr Hkh Hkk\"kk Fkk Fkh 'kgj 'kke Mkd Mky {ks= Jfed Kku [ksr [kkuk ?kj ?kVuk"],
      ["आम शब्द", "dk dh ds esa gS vkSj ls dks Hkh ;g og ij rFkk fd tks dqN vius mlds ljdkj jkT;"],
      ["छोटे वाक्य", "Hkkjr ,d d`f\"k iz/kku ns'k gSA xkao esa fdlku [ksrh djrs gSaA dk;kZy; nl cts [kqyrk gSA"]
    ],
    inscript: [
      ["होम रो (a s d f g h j k l ;)", "kf jf lf hf kg ka ks ja ls hs kdl jl lj kj hj ;s ;a ka ks lf"],
      ["ऊपर की लाइन", "ke je le he kr jr lr ue Ye pe oe ie ye ke ke lu ju ku kr"],
      ["नीचे की लाइन", "ce ve be ne me ,e cs vs bs ns ms /e cx vx bx nx mx /x ca va"],
      ["Shift अक्षर", "Yejl Ye Ka Ke La Ma Kle Ul Pe Ie Oe Ae Se Ee Fe Ge He Ie"],
      ["आम शब्द", "ke kr ks csx uw Qj ms ka Yr /u bu hj lLe ke kr ks csx uw"],
      ["छोटे वाक्य", "Yejl kr Eldce iexbax csx ymlr uw> imlr ka hmxs Yr vjb uw>"]
    ]
  };

  /* ---------------- storage ---------------- */
  function get(k, d) { try { var v = localStorage.getItem(NS + "_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(NS + "_" + k, JSON.stringify(v)); } catch (e) {} }
  function user() { return get("session", null); }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  async function hash(s) {
    if (window.crypto && crypto.subtle) {
      var b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, "0"); }).join("");
    }
    return s.split("").reverse().join("");
  }

  function passages() { return (window.JA_PASSAGES || []).concat(get("passages", [])); }
  function passage(id) { return passages().filter(function (p) { return p.id === id; })[0]; }
  function langOf(layout) { return layout === "en" ? "en" : "hi"; }
  function tests() {
    var out = [];
    EXAMS.forEach(function (ex) {
      var n = 0;
      ex.layouts.forEach(function (lay) {
        passages().forEach(function (p) {
          if (p.lang !== langOf(lay)) return;
          if (p.exams && p.exams.indexOf(ex.id) < 0) return;
          n++;
          out.push({ id: ex.id + "~" + p.id + "~" + lay, exam: ex.id, pid: p.id, layout: lay, min: p.min || ex.min, title: "Test " + n + ": " + p.title, words: p.text.split(/\s+/).length, custom: !!p.custom });
        });
      });
    });
    return out;
  }
  function test(id) { return tests().filter(function (t) { return t.id === id; })[0]; }
  function exam(id) { return EXAMS.filter(function (e) { return e.id === id; })[0]; }
  function notices() { return get("notices", []).concat(BASE_NOTICES); }
  function attempts() { return get("attempts", []); }
  function dayIndex() { var d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); }

  /* ---------------- router ---------------- */
  var current = null;
  function go(h) { location.hash = h; }
  function route() {
    if (current && current.destroy) current.destroy();
    current = null;
    var h = (location.hash || "#/").replace(/^#\/?/, ""), parts = h.split("/").map(decodeURIComponent), name = parts[0] || "home";
    var view = VIEWS[name] || VIEWS.notfound;
    document.body.setAttribute("data-page", name);
    $app.innerHTML = "";
    current = view.apply(null, parts.slice(1)) || null;
    [].forEach.call(document.querySelectorAll("[data-nav]"), function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === name); });
    document.body.classList.remove("menu-open");
    updateUserBox();
    window.scrollTo(0, 0);
    if (T.onRoute) T.onRoute(name);
  }
  function html(s) { $app.innerHTML = s; }
  function on(sel, ev, fn) { [].forEach.call($app.querySelectorAll(sel), function (el) { el.addEventListener(ev, fn); }); }
  function head(title, sub, crumbs) {
    return '<div class="page-head">' + (crumbs ? '<div class="crumbs">' + crumbs + "</div>" : "") + "<h1>" + title + "</h1>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>";
  }
  function demoNote(t) { return '<div class="demo-note">ⓘ ' + (t || "डेमो: यह जानकारी सिर्फ़ इसी ब्राउज़र में सेव होती है। असली वेबसाइट में सर्वर और डेटाबेस जुड़ेंगे।") + "</div>"; }
  function updateUserBox() {
    var u = user(), el = document.getElementById("userBox");
    if (!el) return;
    el.innerHTML = u ? '<a href="#/profile" class="ubtn"><span class="av">' + esc(u.name.charAt(0).toUpperCase()) + "</span>" + esc(u.name.split(" ")[0]) + "</a>"
      : '<a href="#/login" class="ubtn ghost">Login</a><a href="#/register" class="ubtn solid">Register</a>';
  }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return iso; } }

  /* ---------------- views ---------------- */
  var VIEWS = {};

  VIEWS.home = function () {
    var ts = tests(), at = attempts(), daily = dailyTest();
    var cats = EXAMS.map(function (e) {
      var c = ts.filter(function (t) { return t.exam === e.id; }).length;
      return '<a class="card exam-card" href="#/exam/' + e.id + '" style="--c:' + e.color + '"><span class="ic">' + e.icon + '</span><b>' + esc(e.name) + "</b><small>" + esc(e.en) + '</small><span class="meta">' + c + " टेस्ट · " + e.layouts.map(function (l) { return LAYOUT[l]; }).join(" · ") + "</span></a>";
    }).join("");
    var nt = notices().slice(0, 5).map(function (n) { return '<li><span class="badge">' + esc(n.tag) + "</span>" + esc(n.t) + "<time>" + fmtDate(n.d) + "</time></li>"; }).join("");
    html(
      '<section class="hero"><div class="hero-in"><div class="hero-text">' +
      '<span class="eyebrow">सरकारी परीक्षा टाइपिंग अभ्यास</span>' +
      "<h1>" + (T.heroTitle || "टाइपिंग की तैयारी, <em>असली परीक्षा</em> जैसे माहौल में") + "</h1>" +
      "<p>कृतिदेव (Remington), मंगल (Inscript) और English में " + ts.length + "+ टेस्ट, कीबोर्ड पाठ, रोज़ का Live पैसेज और शब्द-दर-शब्द रिज़ल्ट।</p>" +
      '<div class="cta"><a class="btn btn-p" href="#/exams">टेस्ट शुरू करें</a><a class="btn btn-g" href="#/learn">टाइपिंग सीखें</a></div></div>' +
      '<div class="hero-card"><div class="hc-top"><span>Daily Live Typing</span><span class="live">● LIVE</span></div><b>' + esc(daily ? passage(daily.pid).title : "") + "</b><small>" + (daily ? LAYOUT_FULL[daily.layout] + " · " + daily.min + " मिनट" : "") + '</small><a class="btn btn-p" href="#/daily">आज का टेस्ट दें</a></div></div></section>' +
      '<section class="stats"><div><b>' + ts.length + "</b><span>टाइपिंग टेस्ट</span></div><div><b>" + EXAMS.length + "</b><span>परीक्षाएँ</span></div><div><b>3</b><span>कीबोर्ड लेआउट</span></div><div><b>" + (LESSONS.en.length * 3) + "</b><span>कीबोर्ड पाठ</span></div></section>" +
      '<section class="sec"><div class="sec-head"><h2>परीक्षा चुनें</h2><a href="#/exams">सभी देखें →</a></div><div class="grid exam-grid">' + cats + "</div></section>" +
      '<section class="sec two"><div class="card pad"><div class="sec-head"><h2>ताज़ा अपडेट</h2><a href="#/notices">सभी →</a></div><ul class="notice-list">' + nt + "</ul></div>" +
      '<div class="card pad why"><h2>Job Alert Typing क्यों?</h2><ul class="ticks"><li>असली परीक्षा जैसा टेस्ट: copy-paste और arrow keys बंद</li><li>Backspace चालू या बंद करने का विकल्प</li><li>पूरी और आधी गलती, Gross और Net speed</li><li>रिज़ल्ट में हर गलत शब्द रंग से दिखता है</li><li>हर पैसेज बड़ा, 20 मिनट में भी ख़त्म न हो</li><li>मोबाइल और कंप्यूटर दोनों पर</li></ul></div></section>' +
      '<section class="sec"><h2>कैसे काम करता है</h2><div class="grid steps"><div class="card pad"><span class="num">1</span><b>परीक्षा और टेस्ट चुनें</b><p>अपनी परीक्षा के हिसाब से लेआउट और समय वाला टेस्ट।</p></div><div class="card pad"><span class="num">2</span><b>टाइप करें</b><p>पहला अक्षर दबाते ही समय शुरू, समय पूरा होते ही टेस्ट जमा।</p></div><div class="card pad"><span class="num">3</span><b>रिज़ल्ट देखें</b><p>Speed, accuracy, गलतियाँ और सुधार की जगहें।</p></div></div></section>' +
      (at.length ? '<section class="sec"><div class="sec-head"><h2>आपके पिछले टेस्ट</h2><a href="#/history">सभी →</a></div>' + historyTable(at.slice(0, 3)) + "</section>" : "")
    );
  };

  VIEWS.exams = function () {
    var ts = tests();
    html(head("सभी परीक्षाएँ", "अपनी परीक्षा चुनें। हर परीक्षा में हिंदी और English के अलग टेस्ट हैं।") +
      '<div class="grid exam-grid big">' + EXAMS.map(function (e) {
        var c = ts.filter(function (t) { return t.exam === e.id; }).length;
        return '<a class="card exam-card" href="#/exam/' + e.id + '" style="--c:' + e.color + '"><span class="ic">' + e.icon + "</span><b>" + esc(e.name) + "</b><small>" + esc(e.about) + '</small><span class="meta">' + c + " टेस्ट · " + e.min + " मिनट · " + e.layouts.map(function (l) { return LAYOUT[l]; }).join(" · ") + '</span><span class="go">टेस्ट देखें →</span></a>';
      }).join("") + "</div>");
  };

  VIEWS.exam = function (id) {
    var e = exam(id); if (!e) return VIEWS.notfound();
    var ts = tests().filter(function (t) { return t.exam === id; }), done = attempts();
    function rows(f) {
      return ts.filter(function (t) { return f === "all" || t.layout === f; }).map(function (t) {
        var best = done.filter(function (a) { return a.test === t.id; }).sort(function (a, b) { return b.net - a.net; })[0];
        return "<tr><td><b>" + esc(t.title) + "</b>" + (t.custom ? ' <span class="badge">नया</span>' : "") + "</td><td>" + LAYOUT[t.layout] + "</td><td>" + t.min + " मिनट</td><td>" + t.words + "</td><td>" + (best ? best.net.toFixed(1) + " WPM" : "—") + '</td><td><a class="btn btn-p sm" href="#/test/' + encodeURIComponent(t.id) + '">' + (best ? "फिर दें" : "शुरू करें") + "</a></td></tr>";
      }).join("");
    }
    html(head(e.icon + " " + esc(e.name), esc(e.about), '<a href="#/">Home</a> / <a href="#/exams">Exams</a> / ' + esc(e.name)) +
      '<div class="exam-info card pad"><div><span>समय</span><b>' + e.min + " मिनट</b></div><div><span>लक्ष्य (हिंदी)</span><b>" + e.target.hi + " WPM</b></div><div><span>लक्ष्य (English)</span><b>" + e.target.en + " WPM</b></div><div><span>कुल टेस्ट</span><b>" + ts.length + "</b></div></div>" +
      '<div class="tabs" id="tabs"><button data-f="all" class="on">सभी</button>' + e.layouts.map(function (l) { return '<button data-f="' + l + '">' + LAYOUT[l] + "</button>"; }).join("") + "</div>" +
      '<div class="card table-wrap"><table class="table"><thead><tr><th>टेस्ट</th><th>लेआउट</th><th>समय</th><th>शब्द</th><th>आपका best</th><th></th></tr></thead><tbody id="rows">' + rows("all") + "</tbody></table></div>" +
      '<p class="muted small">लक्ष्य speed अभ्यास के लिए है। आधिकारिक मानक परीक्षा की अधिसूचना में देखें।</p>');
    on("#tabs button", "click", function () {
      var f = this.getAttribute("data-f");
      [].forEach.call($app.querySelectorAll("#tabs button"), function (b) { b.classList.toggle("on", b.getAttribute("data-f") === f); });
      document.getElementById("rows").innerHTML = rows(f);
    });
  };

  function dailyTest() {
    var ts = tests().filter(function (t) { return t.exam === "upsssc" || t.exam === "highcourt"; });
    return ts.length ? ts[dayIndex() % ts.length] : null;
  }
  VIEWS.daily = function () {
    var t = dailyTest(); if (!t) return VIEWS.notfound();
    var p = passage(t.pid), at = attempts().filter(function (a) { return a.daily === new Date().toDateString(); });
    html(head("Daily Live Typing", "आज का पैसेज सबके लिए एक जैसा है। अपनी speed देखें और रोज़ अभ्यास करें।") +
      '<div class="card pad daily"><div class="daily-top"><span class="live">● LIVE</span><b>' + esc(p.title) + "</b><span>" + LAYOUT_FULL[t.layout] + " · " + t.min + " मिनट · " + t.words + ' शब्द</span></div><p class="preview">' + esc(p.text.slice(0, 260)) + '…</p><a class="btn btn-p" href="#/test/' + encodeURIComponent(t.id) + '/daily">आज का टेस्ट शुरू करें</a></div>' +
      (at.length ? '<div class="sec"><h2>आज के आपके प्रयास</h2>' + historyTable(at) + "</div>" : ""));
  };

  /* ----- test ----- */
  VIEWS.test = function (id, flag) {
    var t = test(id); if (!t) return VIEWS.notfound();
    var e = exam(t.exam), p = passage(t.pid), u = user(), prefs = get("prefs", { bs: true, hl: true });
    html(head("टेस्ट निर्देश", "", '<a href="#/">Home</a> / <a href="#/exam/' + e.id + '">' + esc(e.name) + "</a> / " + esc(t.title)) +
      '<div class="grid two pre">' +
      '<div class="card pad"><h2>' + esc(t.title) + '</h2><div class="kv"><span>परीक्षा</span><b>' + esc(e.name) + '</b><span>लेआउट</span><b>' + LAYOUT_FULL[t.layout] + "</b><span>समय</span><b>" + t.min + " मिनट</b><span>शब्द</span><b>" + t.words + "</b><span>अभ्यर्थी</span><b>" + esc(u ? u.name : "Guest") + "</b></div>" +
      '<label class="field"><span>समय बदलें</span><select id="dur">' + [2, 5, 10, 15, 20].map(function (m) { return '<option value="' + m + '"' + (m === t.min ? " selected" : "") + ">" + m + " मिनट</option>"; }).join("") + "</select></label>" +
      '<label class="check"><input type="checkbox" id="bs"' + (prefs.bs ? " checked" : "") + '> Backspace चालू</label><label class="check"><input type="checkbox" id="hl"' + (prefs.hl ? " checked" : "") + '> टाइप करते समय सही/गलत रंग दिखाएँ</label>' +
      (u ? "" : '<p class="muted small">Login करेंगे तो नतीजा आपके नाम से सेव होगा और Leaderboard में आएगा। <a href="#/login">Login</a></p>') +
      '<button class="btn btn-p big" id="go">टेस्ट शुरू करें</button></div>' +
      '<div class="card pad"><h2>निर्देश</h2><ol class="ins"><li>पहला अक्षर टाइप करते ही समय शुरू होगा।</li><li>ऊपर का पैसेज नीचे के बॉक्स में हूबहू टाइप करें।</li><li>Copy, paste, arrow keys और mouse से cursor हटाना बंद है।</li>' +
      (t.layout === "kruti" ? "<li>सामान्य English कीबोर्ड पर कृतिदेव (Remington) लेआउट से टाइप करें। स्क्रीन पर यूनिकोड हिंदी बनेगी।</li>" : t.layout === "inscript" ? "<li>Inscript लेआउट साइट में है। कंप्यूटर का हिंदी कीबोर्ड भी चलेगा।</li>" : "<li>English में capital letters और विराम चिह्न भी जाँचे जाते हैं।</li>") +
      "<li>समय पूरा होते ही टेस्ट अपने आप जमा होगा। पहले जमा करना हो तो Submit दबाएँ।</li></ol>" +
      '<div class="rule"><b>Scoring</b>5 keystrokes = 1 शब्द · गलत/छूटा/अतिरिक्त शब्द = पूरी गलती · विराम चिह्न/capital = आधी गलती · Net = Gross − (गलतियाँ ÷ मिनट)</div></div></div>');
    document.getElementById("go").onclick = function () {
      var cfg = { min: +document.getElementById("dur").value, bs: document.getElementById("bs").checked, hl: document.getElementById("hl").checked };
      put("prefs", { bs: cfg.bs, hl: cfg.hl });
      current = runTest(t, p, cfg, flag === "daily");
    };
  };

  function runTest(t, p, cfg, isDaily) {
    var e = exam(t.exam), u = user(), samples = [], last = 0;
    document.body.setAttribute("data-page", "testing");
    html('<div class="test-shell lang-' + langOf(t.layout) + '">' +
      '<div class="t-head"><div><b>' + esc(t.title) + "</b><small>" + esc(e.name) + " · " + LAYOUT_FULL[t.layout] + '</small></div><div class="t-timer" id="timer">' + JA.fmtTime(cfg.min * 60) + "</div></div>" +
      '<div class="t-body"><aside class="t-side"><div><span>अभ्यर्थी</span><b>' + esc(u ? u.name : "Guest") + '</b></div><div><span>Speed</span><b id="sp">0 WPM</b></div><div><span>टाइप शब्द</span><b id="wd">0</b></div><div><span>गलत (live)</span><b id="wr">0</b></div><div><span>कुल शब्द</span><b>' + t.words + '</b></div><div class="prog"><i id="pg"></i></div></aside>' +
      '<div class="t-main"><div class="passage" id="passage"></div><textarea id="ta" aria-label="Typing area" placeholder="यहाँ टाइप करना शुरू करें…"></textarea>' +
      '<div class="t-bar"><span id="hint">पहला अक्षर दबाते ही समय शुरू होगा।</span><button class="btn btn-g" id="quit">छोड़ें</button><button class="btn btn-p" id="sub">Submit</button></div></div></div>' +
      (T.keyboard ? '<div class="kb" id="kb"></div>' : "") + "</div>");
    var kb = T.keyboard ? keyboard(document.getElementById("kb"), t.layout) : null;
    var upd, eng = new JA.Engine({
      passage: p.text, mode: t.layout, minutes: cfg.min, backspace: cfg.bs,
      onKey: kb ? kb.onKey : null,
      onStart: function () { document.getElementById("hint").textContent = cfg.bs ? "टेस्ट चल रहा है।" : "टेस्ट चल रहा है। Backspace बंद है।"; },
      onTick: function (left, l) {
        document.getElementById("timer").textContent = JA.fmtTime(left);
        document.getElementById("timer").classList.toggle("low", left <= 60);
        document.getElementById("sp").textContent = Math.round(l.gross) + " WPM";
        document.getElementById("pg").style.width = (100 * (1 - left / (cfg.min * 60))) + "%";
        if (l.elapsed - last >= 5) { last = l.elapsed; samples.push([Math.round(l.elapsed), Math.round(l.gross * 10) / 10]); }
      },
      onUpdate: function (l) { upd(l, cfg.hl); document.getElementById("wd").textContent = l.typedWords; document.getElementById("wr").textContent = cfg.hl ? l.wrongLive : "—"; },
      onFinish: function (r) {
        samples.push([Math.round(r.elapsed), Math.round(r.gross * 10) / 10]);
        var a = { id: uid(), at: new Date().toISOString(), test: t.id, exam: t.exam, layout: t.layout, title: t.title, user: u ? u.id : null, name: u ? u.name : "Guest",
          min: cfg.min, net: +r.net.toFixed(2), gross: +r.gross.toFixed(2), acc: +r.accuracy.toFixed(2), full: r.full, half: r.half, wrong: r.wrong, omitted: r.omitted, extra: r.extra,
          words: r.typedWords, correct: r.correct, ks: r.keystrokes, bsp: r.backspaces, elapsed: Math.round(r.elapsed), errPct: +r.errorPct.toFixed(2), reason: r.reason,
          ops: r.ops.slice(0, 2500), samples: samples, daily: isDaily ? new Date().toDateString() : null };
        var all = attempts(); all.unshift(a); put("attempts", all.slice(0, 60));
        go("#/result/" + a.id);
      }
    });
    upd = JA.renderPassage(document.getElementById("passage"), eng);
    eng.attach(document.getElementById("ta")); upd(eng.live(), cfg.hl);
    document.getElementById("sub").onclick = function () { eng.finish("submit"); };
    document.getElementById("quit").onclick = function () { eng.destroy(); go("#/exam/" + t.exam); };
    setTimeout(function () { document.getElementById("ta").focus(); }, 60);
    return { destroy: function () { eng.destroy(); } };
  }

  /* ----- result ----- */
  VIEWS.result = function (id) {
    var a = attempts().filter(function (x) { return x.id === id; })[0]; if (!a) return VIEWS.notfound();
    var e = exam(a.exam), tgt = e ? e.target[langOf(a.layout)] : 25, pass = a.net >= tgt;
    var TY = { sub: "गलत शब्द", half: "आधी गलती", del: "छूटा शब्द", ins: "अतिरिक्त शब्द" };
    var ml = JA.mistakeList(a.ops, 80);
    html(head("टेस्ट रिज़ल्ट", esc(a.title) + " · " + LAYOUT_FULL[a.layout] + " · " + fmtDate(a.at), '<a href="#/">Home</a> / <a href="#/history">My Results</a> / Result') +
      '<div class="res-top"><div class="card pad res-main ' + (pass ? "pass" : "fail") + '"><span>Net speed</span><b>' + a.net.toFixed(1) + "</b><small>WPM</small><em>" + (pass ? "✓ लक्ष्य " + tgt + " WPM पूरा" : "लक्ष्य " + tgt + " WPM से " + (tgt - a.net).toFixed(1) + " कम") + "</em></div>" +
      '<div class="grid kpis"><div class="card kpi"><span>Gross speed</span><b>' + a.gross.toFixed(1) + '</b></div><div class="card kpi"><span>Accuracy</span><b>' + a.acc.toFixed(1) + '%</b></div><div class="card kpi"><span>समय</span><b>' + JA.fmtTime(a.elapsed) + '</b></div><div class="card kpi"><span>पूरी गलती</span><b>' + a.full + '</b></div><div class="card kpi"><span>आधी गलती</span><b>' + a.half + '</b></div><div class="card kpi"><span>Error %</span><b>' + a.errPct.toFixed(1) + "</b></div></div></div>" +
      '<div class="grid two"><div class="card pad"><h2>पूरा विवरण</h2><table class="table kvt"><tr><th>अभ्यर्थी</th><td>' + esc(a.name) + "</td></tr><tr><th>परीक्षा</th><td>" + esc(e ? e.name : "") + "</td></tr><tr><th>कुल keystrokes</th><td>" + a.ks + "</td></tr><tr><th>टाइप शब्द</th><td>" + a.words + "</td></tr><tr><th>सही शब्द</th><td>" + a.correct + "</td></tr><tr><th>गलत / छूटे / अतिरिक्त</th><td>" + a.wrong + " / " + a.omitted + " / " + a.extra + "</td></tr><tr><th>Backspace</th><td>" + a.bsp + " बार</td></tr><tr><th>जमा हुआ</th><td>" + (a.reason === "time" ? "समय पूरा होने पर" : "Submit से") + "</td></tr></table></div>" +
      '<div class="card pad"><h2>Speed ग्राफ़</h2>' + spark(a.samples) + '<div class="res-actions"><a class="btn btn-p" href="#/test/' + encodeURIComponent(a.test) + '">फिर से दें</a><a class="btn btn-g" href="#/exam/' + a.exam + '">दूसरा टेस्ट</a><button class="btn btn-g" onclick="window.print()">Print / PDF</button></div></div></div>' +
      '<div class="card"><div class="card-h"><h2>शब्द-दर-शब्द जाँच</h2><div class="legend"><i class="l-sub"></i>गलत <i class="l-half"></i>आधी <i class="l-del"></i>छूटा <i class="l-ins"></i>अतिरिक्त</div></div><div class="diff lang-' + langOf(a.layout) + '">' + (a.ops.length ? JA.renderDiff(a.ops) : "<em>कुछ टाइप नहीं हुआ।</em>") + "</div></div>" +
      '<div class="card table-wrap"><div class="card-h"><h2>गलतियों की सूची</h2></div><table class="table lang-' + langOf(a.layout) + '"><thead><tr><th>#</th><th>होना था</th><th>टाइप हुआ</th><th>प्रकार</th></tr></thead><tbody>' +
      (ml.length ? ml.map(function (m, i) { return "<tr><td>" + (i + 1) + "</td><td>" + esc(m.expected) + "</td><td>" + esc(m.typed) + "</td><td>" + TY[m.type] + "</td></tr>"; }).join("") : '<tr><td colspan="4">कोई गलती नहीं 🎉</td></tr>') + "</tbody></table></div>");
  };
  function spark(s) {
    s = (s || []).filter(function (x) { return x[0] > 0; });
    if (s.length < 2) return '<p class="muted">ग्राफ़ के लिए कम से कम 10 सेकंड टाइप करें।</p>';
    var mx = Math.max.apply(null, s.map(function (x) { return x[1]; })) * 1.15 || 1, tm = s[s.length - 1][0] || 1;
    var pts = s.map(function (x) { return [(x[0] / tm) * 590 + 5, 115 - (x[1] / mx) * 105]; });
    var d = "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
    return '<svg class="spark" viewBox="0 0 600 120" preserveAspectRatio="none"><path class="sa" d="' + d + ' L595 120 L5 120Z"/><path class="sl" d="' + d + '" vector-effect="non-scaling-stroke"/></svg><div class="spark-x"><span>0:00</span><span>' + JA.fmtTime(tm) + "</span></div>";
  }

  function historyTable(list) {
    if (!list.length) return '<div class="empty">अभी कोई टेस्ट नहीं दिया। <a href="#/exams">पहला टेस्ट दें →</a></div>';
    return '<div class="card table-wrap"><table class="table"><thead><tr><th>तारीख</th><th>टेस्ट</th><th>लेआउट</th><th>Net</th><th>Accuracy</th><th></th></tr></thead><tbody>' +
      list.map(function (a) { return "<tr><td>" + fmtDate(a.at) + "</td><td>" + esc(a.title) + "</td><td>" + LAYOUT[a.layout] + "</td><td><b>" + a.net.toFixed(1) + "</b></td><td>" + a.acc.toFixed(1) + '%</td><td><a href="#/result/' + a.id + '">देखें →</a></td></tr>'; }).join("") + "</tbody></table></div>";
  }
  VIEWS.history = function () {
    var u = user(), list = attempts().filter(function (a) { return !u || a.user === u.id || !a.user; });
    var best = list.slice().sort(function (a, b) { return b.net - a.net; })[0];
    var avg = list.length ? list.reduce(function (s, a) { return s + a.net; }, 0) / list.length : 0;
    html(head("मेरे नतीजे", u ? esc(u.name) + " के सभी टेस्ट" : "Guest के रूप में दिए गए टेस्ट। Login करेंगे तो नतीजे आपके नाम से सेव होंगे।") +
      '<div class="grid kpis"><div class="card kpi"><span>कुल टेस्ट</span><b>' + list.length + '</b></div><div class="card kpi"><span>Best net speed</span><b>' + (best ? best.net.toFixed(1) : "—") + '</b></div><div class="card kpi"><span>औसत net speed</span><b>' + (list.length ? avg.toFixed(1) : "—") + '</b></div></div>' +
      historyTable(list));
  };
  VIEWS.leaderboard = function (lay) {
    lay = lay || "kruti";
    var rows = attempts().filter(function (a) { return a.layout === lay && a.user; });
    var best = {}; rows.forEach(function (a) { if (!best[a.user] || best[a.user].net < a.net) best[a.user] = a; });
    var list = Object.keys(best).map(function (k) { var a = best[k]; return [a.name, a.net, a.acc, false]; }).concat(SAMPLE_BOARD.map(function (s) { return [s[0], s[1] - (lay === "en" ? -6 : 0), s[2], true]; }));
    list.sort(function (a, b) { return b[1] - a[1]; });
    html(head("Leaderboard", "हर लेआउट में सबसे अच्छी net speed। आपका नाम आने के लिए Login करके टेस्ट दें।") +
      '<div class="tabs">' + ["kruti", "inscript", "en"].map(function (l) { return '<a href="#/leaderboard/' + l + '" class="' + (l === lay ? "on" : "") + '">' + LAYOUT[l] + "</a>"; }).join("") + "</div>" +
      '<div class="card table-wrap"><table class="table board"><thead><tr><th>रैंक</th><th>नाम</th><th>Net speed</th><th>Accuracy</th></tr></thead><tbody>' +
      list.map(function (r, i) { return '<tr class="' + (r[3] ? "sample" : "me") + '"><td><span class="rank r' + (i + 1) + '">' + (i + 1) + "</span></td><td>" + esc(r[0]) + (r[3] ? "" : ' <span class="badge">आप</span>') + "</td><td><b>" + r[1].toFixed(1) + "</b> WPM</td><td>" + r[2].toFixed(1) + "%</td></tr>"; }).join("") +
      "</tbody></table></div>" + demoNote("डेमो: \"नमूना\" वाली पंक्तियाँ सिर्फ़ दिखाने के लिए हैं। असली साइट में सभी छात्रों के नतीजे सर्वर से आएँगे।"));
  };

  /* ----- learn ----- */
  VIEWS.learn = function (lay) {
    lay = lay || "kruti";
    var done = get("lessons", {});
    html(head("टाइपिंग सीखें", "होम रो से शुरू करके पूरे कीबोर्ड तक। हर पाठ छोटा है और स्क्रीन पर कीबोर्ड दिखता है।") +
      '<div class="tabs">' + ["kruti", "inscript", "en"].map(function (l) { return '<a href="#/learn/' + l + '" class="' + (l === lay ? "on" : "") + '">' + LAYOUT_FULL[l] + "</a>"; }).join("") + "</div>" +
      '<div class="grid lessons">' + LESSONS[lay].map(function (ls, i) {
        var d = done[lay + i];
        return '<a class="card lesson" href="#/lesson/' + lay + "/" + i + '"><span class="num">' + (i + 1) + "</span><b>" + esc(ls[0]) + "</b><small>" + esc(target(lay, ls[1]).slice(0, 48)) + "…</small>" + (d ? '<span class="badge ok">✓ ' + d.toFixed(0) + " WPM</span>" : '<span class="badge">शुरू करें</span>') + "</a>";
      }).join("") + "</div>" +
      '<div class="card pad tips"><h2>उँगलियों की सही जगह</h2><p>बाएँ हाथ की उँगलियाँ <b>A S D F</b> पर और दाएँ हाथ की <b>J K L ;</b> पर रखें। F और J पर उभरे निशान से बिना देखे जगह मिल जाती है। अंगूठा Space पर रहे। हर key दबाने के बाद उँगली वापस होम रो पर लाएँ।</p></div>');
  };
  function target(lay, raw) {
    if (lay === "kruti") return raw.split(" ").map(JA.krutiToUnicode).join(" ");
    if (lay === "inscript") return raw.split("").map(function (c) { return JA.INSCRIPT[c] || c; }).join("").normalize("NFC");
    return raw;
  }
  VIEWS.lesson = function (lay, n) {
    var ls = LESSONS[lay] && LESSONS[lay][+n]; if (!ls) return VIEWS.notfound();
    var text = (target(lay, ls[1]) + " ").repeat(3).trim();
    html(head("पाठ " + (+n + 1) + ": " + esc(ls[0]), LAYOUT_FULL[lay] + " · नीचे दिखे अक्षर टाइप करें। रंग से तुरंत पता चलेगा कि सही है या गलत।", '<a href="#/learn/' + lay + '">टाइपिंग सीखें</a> / पाठ ' + (+n + 1)) +
      '<div class="test-shell lesson-shell lang-' + langOf(lay) + '"><div class="t-main"><div class="passage" id="passage"></div><textarea id="ta" placeholder="यहाँ टाइप करें…"></textarea><div class="t-bar"><span id="hint">Speed: <b id="sp">0</b> WPM · गलत: <b id="wr">0</b></span><a class="btn btn-g" href="#/learn/' + lay + '">सभी पाठ</a><button class="btn btn-p" id="sub">पाठ पूरा करें</button></div></div><div class="kb" id="kb"></div></div>');
    var kb = keyboard(document.getElementById("kb"), lay), upd;
    var eng = new JA.Engine({ passage: text, mode: lay, minutes: 5, backspace: true, onKey: kb.onKey,
      onTick: function (left, l) { document.getElementById("sp").textContent = Math.round(l.gross); },
      onUpdate: function (l) { upd(l, true); document.getElementById("wr").textContent = l.wrongLive; if (l.current >= eng.pWords.length) eng.finish("done"); },
      onFinish: function (r) {
        var d = get("lessons", {}); d[lay + n] = Math.max(d[lay + n] || 0, r.net); put("lessons", d);
        $app.querySelector(".t-bar").innerHTML = '<span>✓ पाठ पूरा · Net ' + r.net.toFixed(1) + " WPM · Accuracy " + r.accuracy.toFixed(0) + '%</span><a class="btn btn-g" href="#/lesson/' + lay + "/" + n + '">दोबारा</a>' + (LESSONS[lay][+n + 1] ? '<a class="btn btn-p" href="#/lesson/' + lay + "/" + (+n + 1) + '">अगला पाठ →</a>' : '<a class="btn btn-p" href="#/exams">टेस्ट दें →</a>');
      } });
    upd = JA.renderPassage(document.getElementById("passage"), eng); eng.attach(document.getElementById("ta")); upd(eng.live(), true);
    document.getElementById("sub").onclick = function () { eng.finish("submit"); };
    setTimeout(function () { document.getElementById("ta").focus(); }, 60);
    return { destroy: function () { eng.destroy(); } };
  };

  /* on-screen keyboard */
  function keyboard(el, lay) {
    var ROWS = [["`1234567890-=", "Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal"],
      ["qwertyuiop[]\\", "KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash"],
      ["asdfghjkl;'", "KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote"],
      ["zxcvbnm,./", "KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash"]];
    var SH = { "`": "~", "1": "!", "2": "@", "3": "#", "4": "$", "5": "%", "6": "^", "7": "&", "8": "*", "9": "(", "0": ")", "-": "_", "=": "+", "[": "{", "]": "}", "\\": "|", ";": ":", "'": "\"", ",": "<", ".": ">", "/": "?" };
    var shift = false;
    function draw() {
      var h = "";
      ROWS.forEach(function (r, ri) {
        var codes = r[1].split(" "); h += '<div class="r">';
        if (ri === 1) h += '<div class="k w15" data-c="Tab">tab</div>'; if (ri === 2) h += '<div class="k w18" data-c="CapsLock">caps</div>'; if (ri === 3) h += '<div class="k w22" data-c="ShiftLeft">shift</div>';
        r[0].split("").forEach(function (ch, i) {
          var c = shift ? (SH[ch] || ch.toUpperCase()) : ch, u = lay === "en" ? "" : JA.keyLabel(lay, c);
          h += '<div class="k' + (/Key[FJ]/.test(codes[i]) ? " home" : "") + '" data-c="' + codes[i] + '"><i>' + esc(c) + "</i>" + (u && u !== c ? "<u>" + esc(u) + "</u>" : "") + "</div>";
        });
        if (ri === 0) h += '<div class="k w15" data-c="Backspace">⌫</div>'; if (ri === 2) h += '<div class="k w18" data-c="Enter">enter</div>'; if (ri === 3) h += '<div class="k w22" data-c="ShiftRight">shift</div>';
        h += "</div>";
      });
      el.innerHTML = h + '<div class="r"><div class="k space" data-c="Space">space</div></div>';
    }
    draw();
    return { onKey: function (e, down) {
      if (e.key === "Shift" && shift !== down) { shift = down; draw(); }
      var k = el.querySelector('[data-c="' + e.code + '"]'); if (k) k.classList.toggle("dn", down);
    } };
  }

  /* ----- account ----- */
  VIEWS.login = function () {
    if (user()) return go("#/profile");
    html(head("Login", "अपने खाते में login करें।") + '<div class="auth card pad"><form id="f" class="form">' +
      '<label class="field"><span>मोबाइल नंबर या ईमेल</span><input name="id" required autocomplete="username"></label>' +
      '<label class="field"><span>पासवर्ड</span><input name="pw" type="password" required autocomplete="current-password"></label>' +
      '<button class="btn btn-p big">Login</button><p class="err" id="err"></p><p class="muted small">नया खाता? <a href="#/register">Register करें</a></p></form></div>' + demoNote());
    document.getElementById("f").onsubmit = async function (ev) {
      ev.preventDefault();
      var fd = new FormData(this), id = String(fd.get("id")).trim().toLowerCase(), h = await hash(String(fd.get("pw")));
      var u = get("users", []).filter(function (x) { return x.login === id && x.pw === h; })[0];
      if (!u) { document.getElementById("err").textContent = "मोबाइल/ईमेल या पासवर्ड सही नहीं है।"; return; }
      put("session", { id: u.id, name: u.name, login: u.login, admin: !!u.admin }); go("#/profile");
    };
  };
  VIEWS.register = function () {
    if (user()) return go("#/profile");
    html(head("Register", "मुफ़्त खाता बनाएँ। नतीजे आपके नाम से सेव होंगे और Leaderboard में दिखेंगे।") + '<div class="auth card pad"><form id="f" class="form">' +
      '<label class="field"><span>पूरा नाम</span><input name="name" required maxlength="40"></label>' +
      '<label class="field"><span>मोबाइल नंबर या ईमेल</span><input name="id" required maxlength="60"></label>' +
      '<label class="field"><span>लक्ष्य परीक्षा</span><select name="exam">' + EXAMS.map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + "</option>"; }).join("") + "</select></label>" +
      '<label class="field"><span>पासवर्ड (कम से कम 6 अक्षर)</span><input name="pw" type="password" minlength="6" required autocomplete="new-password"></label>' +
      '<button class="btn btn-p big">खाता बनाएँ</button><p class="err" id="err"></p><p class="muted small">पहले से खाता है? <a href="#/login">Login</a></p></form></div>' + demoNote());
    document.getElementById("f").onsubmit = async function (ev) {
      ev.preventDefault();
      var fd = new FormData(this), id = String(fd.get("id")).trim().toLowerCase(), users = get("users", []);
      if (users.some(function (x) { return x.login === id; })) { document.getElementById("err").textContent = "यह मोबाइल/ईमेल पहले से रजिस्टर है।"; return; }
      var u = { id: uid(), name: String(fd.get("name")).trim(), login: id, exam: fd.get("exam"), pw: await hash(String(fd.get("pw"))), at: new Date().toISOString(), admin: users.length === 0 };
      users.push(u); put("users", users); put("session", { id: u.id, name: u.name, login: u.login, admin: u.admin }); go("#/profile");
    };
  };
  VIEWS.profile = function () {
    var u = user(); if (!u) return go("#/login");
    var full = get("users", []).filter(function (x) { return x.id === u.id; })[0] || {};
    var list = attempts().filter(function (a) { return a.user === u.id; });
    var best = list.slice().sort(function (a, b) { return b.net - a.net; })[0];
    html(head("मेरी प्रोफ़ाइल", "") + '<div class="grid two"><div class="card pad profile"><span class="av big">' + esc(u.name.charAt(0).toUpperCase()) + "</span><h2>" + esc(u.name) + '</h2><p class="muted">' + esc(u.login) + "</p><p>लक्ष्य परीक्षा: <b>" + esc((exam(full.exam) || {}).name || "—") + "</b></p>" + (u.admin ? '<p><span class="badge">Admin</span> <a href="#/admin">Admin Panel →</a></p>' : "") + '<button class="btn btn-g" id="out">Logout</button></div>' +
      '<div class="card pad"><h2>मेरी प्रगति</h2><div class="grid kpis"><div class="kpi"><span>टेस्ट</span><b>' + list.length + '</b></div><div class="kpi"><span>Best</span><b>' + (best ? best.net.toFixed(1) : "—") + '</b></div><div class="kpi"><span>पाठ पूरे</span><b>' + Object.keys(get("lessons", {})).length + '</b></div></div><a class="btn btn-p" href="#/history">सभी नतीजे</a></div></div>');
    document.getElementById("out").onclick = function () { put("session", null); go("#/"); };
  };

  /* ----- info pages ----- */
  VIEWS.notices = function () {
    html(head("Notice Board", "साइट के नए टेस्ट, पाठ और अपडेट।") + '<div class="card pad"><ul class="notice-list full">' +
      notices().map(function (n) { return '<li><span class="badge">' + esc(n.tag) + "</span>" + esc(n.t) + "<time>" + fmtDate(n.d) + "</time></li>"; }).join("") + "</ul></div>");
  };
  VIEWS.about = function () {
    html(head("हमारे बारे में", "Job Alert Typing सरकारी नौकरी की तैयारी करने वालों के लिए टाइपिंग अभ्यास का प्लेटफ़ॉर्म है।") +
      '<div class="grid two"><div class="card pad"><h2>हमारा उद्देश्य</h2><p>Job Alert का मकसद है कि हर अभ्यर्थी को परीक्षा जैसा टाइपिंग अभ्यास आसानी से मिले। गाँव हो या शहर, मोबाइल हो या कंप्यूटर, अभ्यास का तरीका वही रहे जो परीक्षा हॉल में होता है।</p><p>यहाँ हिंदी कृतिदेव, मंगल और English तीनों लेआउट हैं, ताकि अलग-अलग भर्तियों की तैयारी एक ही जगह हो सके।</p></div>' +
      '<div class="card pad"><h2>क्या मिलता है</h2><ul class="ticks"><li>' + tests().length + '+ टाइपिंग टेस्ट</li><li>कीबोर्ड पाठ, होम रो से वाक्य तक</li><li>Daily Live Typing</li><li>विस्तृत रिज़ल्ट और गलतियों की सूची</li><li>Leaderboard और प्रगति</li><li>Telegram चैनल पर नई भर्तियों की सूचना</li></ul></div></div>');
  };
  VIEWS.faq = function () {
    html(head("अक्सर पूछे जाने वाले सवाल", "") + '<div class="faq">' + FAQ.map(function (f, i) { return '<details class="card"' + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") + "</div>");
  };
  VIEWS.contact = function () {
    html(head("संपर्क करें", "सवाल, सुझाव या कोई समस्या हो तो लिखें।") + '<div class="grid two"><div class="card pad"><form id="f" class="form"><label class="field"><span>नाम</span><input name="name" required></label><label class="field"><span>मोबाइल या ईमेल</span><input name="from" required></label><label class="field"><span>संदेश</span><textarea name="msg" rows="5" required></textarea></label><button class="btn btn-p">भेजें</button><p class="ok" id="ok"></p></form></div>' +
      '<div class="card pad"><h2>Job Alert</h2><p>Telegram चैनल पर नई भर्तियों, एडमिट कार्ड और रिज़ल्ट की सूचना मिलती है।</p><p class="muted small">संपर्क की जानकारी चैनल के मालिक की ओर से यहाँ जोड़ी जाएगी।</p></div></div>' + demoNote("डेमो: संदेश इसी ब्राउज़र में सेव होता है और Admin Panel में दिखता है। असली साइट में यह ईमेल या सर्वर पर जाएगा।"));
    document.getElementById("f").onsubmit = function (ev) {
      ev.preventDefault(); var fd = new FormData(this), m = get("messages", []);
      m.unshift({ name: fd.get("name"), from: fd.get("from"), msg: fd.get("msg"), at: new Date().toISOString() }); put("messages", m.slice(0, 50));
      this.reset(); document.getElementById("ok").textContent = "धन्यवाद, आपका संदेश मिल गया।";
    };
  };
  VIEWS.plans = function () {
    html(head("Plans", "शुरुआत मुफ़्त। ज़्यादा टेस्ट और सुविधाओं के लिए Premium।") +
      '<div class="grid plans"><div class="card pad plan"><h2>Free</h2><b class="price">₹0</b><ul class="ticks"><li>हर परीक्षा के चुनिंदा टेस्ट</li><li>Daily Live Typing</li><li>कीबोर्ड पाठ</li><li>बेसिक रिज़ल्ट</li></ul><a class="btn btn-g" href="#/register">Register करें</a></div>' +
      '<div class="card pad plan hot"><span class="badge">लोकप्रिय</span><h2>Premium</h2><b class="price">₹—</b><ul class="ticks"><li>सभी टेस्ट, सभी लेआउट</li><li>हर हफ़्ते नए पैसेज</li><li>पूरा गलती विश्लेषण और PDF</li><li>Leaderboard में रैंक</li></ul><button class="btn btn-p" disabled>जल्द आ रहा है</button></div></div>' +
      demoNote("डेमो: कीमत और पेमेंट (UPI/Razorpay) चैनल के मालिक के साथ तय करके जोड़े जाएँगे। अभी कोई पेमेंट नहीं होता।"));
  };

  /* ----- admin (demo) ----- */
  VIEWS.admin = function (tab) {
    var u = user();
    if (!u || !u.admin) {
      html(head("Admin Panel", "") + '<div class="card pad"><p>Admin Panel सिर्फ़ admin खाते के लिए है। इस डेमो में <b>सबसे पहले register होने वाला खाता admin बनता है</b>।</p><a class="btn btn-p" href="#/' + (u ? "profile" : "register") + '">' + (u ? "प्रोफ़ाइल" : "Register करें") + "</a></div>" + demoNote());
      return;
    }
    tab = tab || "dash";
    var tabs = [["dash", "Dashboard"], ["passages", "पैसेज / टेस्ट"], ["notices", "Notices"], ["users", "Students"], ["results", "Results"], ["messages", "संदेश"]];
    var body = "", at = attempts(), us = get("users", []);
    if (tab === "dash") body = '<div class="grid kpis"><div class="card kpi"><span>Students</span><b>' + us.length + '</b></div><div class="card kpi"><span>टेस्ट दिए गए</span><b>' + at.length + '</b></div><div class="card kpi"><span>कुल टेस्ट</span><b>' + tests().length + '</b></div><div class="card kpi"><span>पैसेज</span><b>' + passages().length + '</b></div><div class="card kpi"><span>Notices</span><b>' + notices().length + '</b></div><div class="card kpi"><span>संदेश</span><b>' + get("messages", []).length + "</b></div></div>" + '<div class="card pad"><h2>हाल के टेस्ट</h2>' + historyTable(at.slice(0, 8)) + "</div>";
    if (tab === "passages") body = '<div class="grid two"><div class="card pad"><h2>नया पैसेज जोड़ें</h2><form id="pf" class="form"><label class="field"><span>शीर्षक</span><input name="title" required></label><label class="field"><span>भाषा</span><select name="lang"><option value="hi">हिंदी (यूनिकोड, कृतिदेव और मंगल दोनों में टेस्ट बनेंगे)</option><option value="en">English</option></select></label><label class="field"><span>परीक्षाएँ</span><select name="exams" multiple size="5">' + EXAMS.map(function (e) { return '<option value="' + e.id + '" selected>' + esc(e.name) + "</option>"; }).join("") + '</select></label><label class="field"><span>समय (मिनट)</span><select name="min"><option value="">परीक्षा के अनुसार</option><option>5</option><option>10</option><option>15</option><option>20</option></select></label><label class="field"><span>पैसेज (बड़ा रखें, 20 मिनट के टेस्ट के लिए 1000+ शब्द)</span><textarea name="text" rows="8" required></textarea></label><p class="muted small" id="wc">0 शब्द</p><button class="btn btn-p">पैसेज जोड़ें</button></form></div>' +
      '<div class="card table-wrap"><div class="card-h"><h2>सभी पैसेज</h2></div><table class="table"><thead><tr><th>शीर्षक</th><th>भाषा</th><th>शब्द</th><th></th></tr></thead><tbody>' + passages().map(function (p) { return "<tr><td>" + esc(p.title) + "</td><td>" + (p.lang === "hi" ? "हिंदी" : "English") + "</td><td>" + p.text.split(/\s+/).length + "</td><td>" + (p.custom ? '<button class="btn btn-g sm" data-del="' + p.id + '">हटाएँ</button>' : '<span class="muted small">built-in</span>') + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
    if (tab === "notices") body = '<div class="grid two"><div class="card pad"><h2>नया Notice</h2><form id="nf" class="form"><label class="field"><span>टैग</span><input name="tag" value="नया" maxlength="12"></label><label class="field"><span>Notice</span><textarea name="t" rows="3" required></textarea></label><button class="btn btn-p">जोड़ें</button></form></div><div class="card pad"><h2>सभी Notices</h2><ul class="notice-list full">' + notices().map(function (n) { return '<li><span class="badge">' + esc(n.tag) + "</span>" + esc(n.t) + "<time>" + fmtDate(n.d) + "</time></li>"; }).join("") + "</ul></div></div>";
    if (tab === "users") body = '<div class="card table-wrap"><table class="table"><thead><tr><th>नाम</th><th>Login</th><th>परीक्षा</th><th>टेस्ट</th><th>Best</th><th>जुड़े</th></tr></thead><tbody>' + (us.length ? us.map(function (x) { var l = at.filter(function (a) { return a.user === x.id; }); var b = l.sort(function (a, c) { return c.net - a.net; })[0]; return "<tr><td>" + esc(x.name) + (x.admin ? ' <span class="badge">Admin</span>' : "") + "</td><td>" + esc(x.login) + "</td><td>" + esc((exam(x.exam) || {}).name || "") + "</td><td>" + l.length + "</td><td>" + (b ? b.net.toFixed(1) : "—") + "</td><td>" + fmtDate(x.at) + "</td></tr>"; }).join("") : '<tr><td colspan="6">कोई student नहीं।</td></tr>') + "</tbody></table></div>";
    if (tab === "results") body = historyTable(at);
    if (tab === "messages") body = '<div class="card pad"><ul class="notice-list full">' + (get("messages", []).map(function (m) { return "<li><b>" + esc(m.name) + "</b> (" + esc(m.from) + "): " + esc(m.msg) + "<time>" + fmtDate(m.at) + "</time></li>"; }).join("") || "<li>कोई संदेश नहीं।</li>") + "</ul></div>";
    html(head("Admin Panel", "पैसेज, टेस्ट, notices और students यहीं से संभालें।") + '<div class="tabs">' + tabs.map(function (x) { return '<a href="#/admin/' + x[0] + '" class="' + (x[0] === tab ? "on" : "") + '">' + x[1] + "</a>"; }).join("") + "</div>" + body + demoNote("डेमो: Admin Panel में किए बदलाव इसी ब्राउज़र में सेव होते हैं। असली साइट में यह सर्वर पर सेव होंगे और सभी students को दिखेंगे."));
    var pf = document.getElementById("pf");
    if (pf) {
      pf.text.addEventListener("input", function () { document.getElementById("wc").textContent = this.value.trim().split(/\s+/).filter(Boolean).length + " शब्द"; });
      pf.onsubmit = function (ev) {
        ev.preventDefault(); var fd = new FormData(pf), ps = get("passages", []);
        ps.push({ id: "c-" + uid(), custom: true, title: String(fd.get("title")).trim(), lang: fd.get("lang"), text: String(fd.get("text")).replace(/\s+/g, " ").trim(), exams: fd.getAll("exams"), min: fd.get("min") ? +fd.get("min") : null });
        put("passages", ps); route();
      };
      on("[data-del]", "click", function () { var id = this.getAttribute("data-del"); put("passages", get("passages", []).filter(function (p) { return p.id !== id; })); route(); });
    }
    var nf = document.getElementById("nf");
    if (nf) nf.onsubmit = function (ev) { ev.preventDefault(); var fd = new FormData(nf), n = get("notices", []); n.unshift({ d: new Date().toISOString().slice(0, 10), t: String(fd.get("t")).trim(), tag: String(fd.get("tag")).trim() || "नया" }); put("notices", n); route(); };
  };

  VIEWS.notfound = function () { html(head("पेज नहीं मिला", "") + '<a class="btn btn-p" href="#/">Home</a>'); };

  /* ---------------- init ---------------- */
  window.JASite = {
    init: function (opts) {
      T = opts || {}; NS = "ja_" + (T.ns || "site");
      $app = document.getElementById("app");
      var y = document.getElementById("yr"); if (y) y.textContent = new Date().getFullYear();
      var mb = document.getElementById("menuBtn"); if (mb) mb.onclick = function () { document.body.classList.toggle("menu-open"); };
      var tk = document.getElementById("ticker"); if (tk) tk.innerHTML = notices().slice(0, 5).map(function (n) { return "<span>★ " + esc(n.t) + "</span>"; }).join("");
      window.addEventListener("hashchange", route); route();
    },
    EXAMS: EXAMS, tests: tests
  };
})();
