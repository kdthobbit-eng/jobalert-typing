/* JobAlertTyping — premium exam-prep portal (demo). One hash-routed app shared by three designs.
   Data lives in this browser (localStorage) because the demo runs on GitHub Pages. */
(function () {
  "use strict";
  var JA = window.JA, esc = JA.esc;
  var C = {}, NS = "ja", $app, current = null;

  /* ================= icons ================= */
  var ICONS = {
    yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor"/>',
    wa: '<path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4.1A8 8 0 1 1 20 11.6z"/><path d="M9 8.6c.2 2.9 3 5.6 6 6l1-1.2-1.7-.9-.8.8c-1-.4-2-1.4-2.4-2.4l.8-.8-.9-1.7z"/>',
    phone: '<path d="M5 3.5h3.2l1.6 4.2-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4.2 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    book: '<path d="M2 5h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    chart: '<path d="M3 3v18h18M7 15l4-4 3 3 5-6"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-6 6-6 9-1-1-2-2-2-4-1 2-1 4-1 7 0 4 3 7 7 7z"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
  };
  function ic(n, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || "") + "</svg>"; }

  /* ================= data ================= */
  var LAYOUT = { kruti: "कृतिदेव", inscript: "मंगल", en: "English" };
  var LAYOUT_FULL = { kruti: "हिंदी कृतिदेव (Remington)", inscript: "हिंदी मंगल (Inscript)", en: "English" };
  var LAYOUT_SUB = { kruti: "Remington Gail · Krutidev 010", inscript: "Unicode · Inscript कीबोर्ड", en: "QWERTY · SSC / DEO पैटर्न" };
  var EXAMS = [
    { id: "upsssc", name: "UPSSSC कनिष्ठ सहायक", en: "Junior Assistant", icon: "clip", layouts: ["kruti", "inscript", "en"], min: 10, target: { hi: 25, en: 30 }, about: "उत्तर प्रदेश की लिपिकीय भर्तियों जैसा टाइपिंग टेस्ट, हिंदी कृतिदेव, मंगल और English में।" },
    { id: "highcourt", name: "High Court / Civil Court", en: "Court Clerk & Assistant", icon: "scale", layouts: ["kruti", "inscript", "en"], min: 10, target: { hi: 25, en: 30 }, about: "कोर्ट क्लर्क, सहायक और कनिष्ठ लिपिक पदों के लिए न्यायालय से जुड़े विषयों पर पैसेज।" },
    { id: "ssc", name: "SSC CHSL / CGL (DEST)", en: "SSC Skill Test", icon: "keyboard", layouts: ["en", "inscript"], min: 15, target: { hi: 30, en: 35 }, about: "SSC स्किल टेस्ट जैसा अभ्यास, English और हिंदी यूनिकोड (मंगल) में।" },
    { id: "cpct", name: "CPCT अभ्यास", en: "CPCT Practice", icon: "grid", layouts: ["en", "inscript"], min: 15, target: { hi: 20, en: 30 }, about: "कंप्यूटर दक्षता प्रमाणन जैसी टाइपिंग का अभ्यास, English और मंगल में।" },
    { id: "police", name: "UP Police लिपिक / ASI", en: "Police Clerk Typing", icon: "shield", layouts: ["kruti", "en"], min: 10, target: { hi: 25, en: 30 }, about: "पुलिस विभाग की लिपिकीय भर्तियों जैसा टाइपिंग अभ्यास।" },
    { id: "deo", name: "Data Entry Operator", en: "DEO Speed Test", icon: "chart", layouts: ["en", "inscript"], min: 15, target: { hi: 25, en: 35 }, about: "डेटा एंट्री ऑपरेटर पदों के लिए तेज़ और शुद्ध टाइपिंग।" },
    { id: "endurance", name: "20 मिनट Endurance", en: "Long Passage Test", icon: "clock", layouts: ["kruti", "inscript", "en"], min: 20, target: { hi: 30, en: 35 }, about: "लंबा टेस्ट, बड़ा पैसेज। तेज़ टाइपिस्ट भी 20 मिनट में पूरा पैसेज नहीं कर पाता।" },
    { id: "practice", hidden: true, name: "फ्री प्रैक्टिस", en: "Free Practice", icon: "zap", layouts: ["kruti", "inscript", "en"], min: 10, target: { hi: 25, en: 30 }, about: "अपनी पसंद के समय वाला अभ्यास।" }
  ];
  var FAQ = [
    ["क्या टाइपिंग टेस्ट मोबाइल पर चलेगा?", "हाँ, पूरी साइट मोबाइल पर खुलती है। English टेस्ट और मॉक टेस्ट मोबाइल पर दिए जा सकते हैं। हिंदी कृतिदेव और मंगल का असली अभ्यास कंप्यूटर कीबोर्ड पर बेहतर रहता है।"],
    ["कृतिदेव मोड कैसे काम करता है?", "सामान्य English कीबोर्ड पर Remington (कृतिदेव) लेआउट से टाइप करें। स्क्रीन पर अपने आप यूनिकोड हिंदी बनती है, कोई फ़ॉन्ट इंस्टॉल नहीं करना पड़ता।"],
    ["मंगल (Inscript) के लिए हिंदी कीबोर्ड चाहिए?", "नहीं। Inscript लेआउट साइट में पहले से है। आपके कंप्यूटर में हिंदी कीबोर्ड चालू है तो वह भी चलेगा।"],
    ["Gross और Net speed कैसे निकलती है?", "5 keystroke = 1 शब्द। Gross speed = (कुल keystroke ÷ 5) ÷ मिनट। Net speed = Gross − (गलतियाँ ÷ मिनट)।"],
    ["पूरी और आधी गलती में क्या फ़र्क है?", "गलत शब्द, छूटा शब्द या अतिरिक्त शब्द पूरी गलती है। विराम चिह्न या capital letter की गलती आधी गलती है।"],
    ["All India Rank कैसे बनती है?", "असली साइट में रैंक उस टेस्ट को देने वाले सभी छात्रों के नतीजों से बनेगी। इस डेमो में रैंक नमूना डेटा पर गिनी जाती है, ताकि दिख सके कि रिज़ल्ट पेज पर वह कैसी दिखेगी।"],
    ["मॉक टेस्ट में नेगेटिव मार्किंग है?", "हर मॉक के निर्देश में अंक लिखे हैं। इन डेमो मॉक में सही उत्तर पर +1 और गलत पर −0.25 है।"],
    ["क्या Backspace बंद किया जा सकता है?", "हाँ। हर टेस्ट से पहले Backspace चालू या बंद करने का विकल्प है, क्योंकि कुछ परीक्षाओं में यह बंद रहता है।"]
  ];
  var BASE_NOTICES = [
    { d: "2026-12-22", t: "नया डिज़ाइन: टाइपिंग ज़ोन, मॉक टेस्ट, All India Rank और स्टूडेंट डैशबोर्ड एक ही जगह।", tag: "नया" },
    { d: "2026-12-22", t: "4 मॉक टेस्ट जोड़े गए: सामान्य ज्ञान, कंप्यूटर, हिंदी व्याकरण, English + Reasoning।", tag: "मॉक" },
    { d: "2026-12-21", t: "20 मिनट Endurance टेस्ट, बड़े पैसेज के साथ।", tag: "टाइपिंग" },
    { d: "2026-12-20", t: "कृतिदेव, मंगल और English के लिए कीबोर्ड पाठ (टाइपिंग सीखें)।", tag: "सीखें" },
    { d: "2026-12-19", t: "Daily Live Typing: हर दिन एक नया पैसेज, सबके लिए एक ही टेस्ट।", tag: "Live" }
  ];
  var SAMPLE_NAMES = ["अंकित", "पूजा", "राहुल", "सना", "विकास", "नेहा", "आकाश", "प्रिया", "रोहित", "काजल"];
  var JOBS = [
    { id: "j1", t: "कनिष्ठ सहायक (टाइपिंग वाली भर्ती)", org: "राज्य अधीनस्थ सेवा चयन आयोग", cat: "राज्य", q: "12वीं + हिंदी टाइपिंग", st: "आवेदन जारी", exam: "upsssc" },
    { id: "j2", t: "कोर्ट क्लर्क / कनिष्ठ लिपिक", org: "ज़िला न्यायालय", cat: "कोर्ट", q: "स्नातक + टाइपिंग टेस्ट", st: "जल्द आएगी", exam: "highcourt" },
    { id: "j3", t: "Data Entry Operator", org: "केंद्रीय विभाग", cat: "केंद्र", q: "12वीं + DEO स्पीड टेस्ट", st: "आवेदन जारी", exam: "deo" },
    { id: "j4", t: "पुलिस लिपिक / ASI (लिपिक)", org: "पुलिस भर्ती बोर्ड", cat: "पुलिस", q: "12वीं + टाइपिंग टेस्ट", st: "एडमिट कार्ड", exam: "police" },
    { id: "j5", t: "LDC / JSA स्किल टेस्ट", org: "कर्मचारी चयन आयोग", cat: "केंद्र", q: "12वीं + DEST", st: "रिज़ल्ट", exam: "ssc" },
    { id: "j6", t: "कंप्यूटर ऑपरेटर", org: "राज्य विभाग", cat: "राज्य", q: "CPCT / कंप्यूटर ज्ञान", st: "जल्द आएगी", exam: "cpct" }
  ];
  var COURSES = [
    { id: "c1", t: "टाइपिंग मास्टर कोर्स", sub: "कृतिदेव + मंगल + English", price: 199, mrp: 499, icon: "keyboard", hot: true, f: ["सभी परीक्षाओं के टाइपिंग टेस्ट", "हर हफ़्ते नए लंबे पैसेज", "गलतियों का पूरा विश्लेषण और PDF", "All India Rank और Leaderboard"] },
    { id: "c2", t: "कोर्ट क्लर्क टाइपिंग पैक", sub: "High Court / Civil Court", price: 149, mrp: 349, icon: "scale", f: ["न्यायालय विषयों पर पैसेज", "10 और 20 मिनट के टेस्ट", "हिंदी और English दोनों", "डेली लाइव टेस्ट"] },
    { id: "c3", t: "मॉक टेस्ट सीरीज़", sub: "GK, कंप्यूटर, हिंदी, Reasoning", price: 99, mrp: 299, icon: "clip", f: ["परीक्षा जैसा मॉक इंटरफ़ेस", "हर मॉक पर All India Rank", "प्रश्न-वार समीक्षा", "नेगेटिव मार्किंग के साथ स्कोर"] },
    { id: "c4", t: "कम्प्लीट कॉम्बो", sub: "टाइपिंग + मॉक + जॉब अलर्ट", price: 299, mrp: 799, icon: "award", f: ["ऊपर के तीनों पैक", "प्राथमिकता से नए टेस्ट", "Telegram पर स्पेशल अपडेट", "प्रगति रिपोर्ट"] }
  ];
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
      ["छोटे वाक्य", "Yejl kr Eldce iexbax csx ymlr uw> /u mur uw> bu Yr i/e>"]
    ]
  };

  /* ================= storage ================= */
  function get(k, d) { try { var v = localStorage.getItem(NS + "_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(NS + "_" + k, JSON.stringify(v)); } catch (e) {} }
  function user() { return get("session", null); }
  function uid() { return Math.random().toString(36).slice(2, 9); }
  async function sha(s) {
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
          if (p.exams && p.exams.length && p.exams.indexOf(ex.id) < 0) return;
          n++;
          out.push({ id: ex.id + "~" + p.id + "~" + lay, exam: ex.id, pid: p.id, layout: lay, min: p.min || ex.min, title: "Test " + n + ": " + p.title, words: p.text.split(/\s+/).length, custom: !!p.custom, hidden: !!ex.hidden });
        });
      });
    });
    return out;
  }
  function visibleTests() { return tests().filter(function (t) { return !t.hidden; }); }
  function test(id) { return tests().filter(function (t) { return t.id === id; })[0]; }
  function exam(id) { return EXAMS.filter(function (e) { return e.id === id; })[0]; }
  function shownExams() { return EXAMS.filter(function (e) { return !e.hidden; }); }
  function notices() { return get("notices", []).concat(BASE_NOTICES); }
  function jobs() { return get("jobs", []).concat(JOBS.map(function (j) { j.sample = true; return j; })); }
  function attempts() { return get("attempts", []); }
  function mockAttempts() { return get("mockAttempts", []); }
  function mocks() {
    var extra = get("mockExtra", {});
    return (window.JA_MOCKS || []).map(function (m) {
      return Object.assign({}, m, { qs: m.qs.concat(extra[m.id] || []) });
    }).concat(get("mocks", []).map(function (m) { m.custom = true; return m; }));
  }
  function mock(id) { return mocks().filter(function (m) { return m.id === id; })[0]; }
  function dayIndex() { var d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return iso; } }
  function n2(x) { return (Math.round(x * 10) / 10).toFixed(1); }
  function f2(x) { return String(Math.round(x * 100) / 100); }
  function inr(n) { return n.toLocaleString("en-IN"); }

  /* demo All India Rank: normal model over a sample pool (clearly labelled as demo) */
  var POOL = 25000;
  function phi(z) { var t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }
  function demoRank(score, mean, sd) {
    var p = phi((score - mean) / sd), rank = Math.max(1, Math.round(POOL * (1 - p)) + 1);
    return { rank: Math.min(rank, POOL), pct: Math.min(99.99, Math.max(0.01, p * 100)) };
  }
  function typingRank(a) { return demoRank(a.net, langOf(a.layout) === "en" ? 31 : 25, 8.5); }
  function mockRank(a) { return demoRank(a.score / a.max * 100, 52, 17); }

  /* ================= router + shell ================= */
  var GROUP = { exams: "typing", exam: "typing", test: "typing", result: "typing", daily: "typing", learn: "typing", lesson: "typing", custom: "typing", practice: "typing", typing: "typing", mocks: "mocks", mock: "mocks", mockresult: "mocks", jobs: "jobs", job: "jobs", notices: "jobs", courses: "courses", leaderboard: "leaderboard", dashboard: "dashboard", history: "dashboard", login: "dashboard", register: "dashboard", home: "home" };
  function go(h) { location.hash = h; }
  function route() {
    if (current && current.destroy) current.destroy();
    current = null;
    var h = (location.hash || "#/").replace(/^#\/?/, ""), parts = h.split("/").map(decodeURIComponent), name = parts[0] || "home";
    if (C.simple && /^(mocks|mock|mockresult)$/.test(name)) { location.replace(MOCK_URL); return; }
    var view = VIEWS[name] || VIEWS.notfound;
    document.body.setAttribute("data-page", name);
    document.body.classList.remove("menu-open", "testing");
    $app.innerHTML = "";
    current = view.apply(null, parts.slice(1)) || null;
    var g = C.simple ? (SGROUP[name] || name) : (GROUP[name] || name);
    [].forEach.call(document.querySelectorAll("[data-nav]"), function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === g); });
    updateUserBox();
    if (C.simple) mockLinks();
    window.scrollTo(0, 0);
  }
  var MOCK_URL = "https://jobalert678.blogspot.com/";
  function mockLinks() {
    [].forEach.call(document.querySelectorAll('a[href="#/mocks"], a[href^="#/mock/"], a[href^="#/mockresult/"]'), function (a) { a.href = MOCK_URL; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("data-nav"); });
    [].forEach.call(document.querySelectorAll('a[href="#/leaderboard/mock"]'), function (a) { a.remove(); });
  }
  function html(s, full) { $app.innerHTML = full ? s : '<div class="wrap page">' + s + "</div>"; }
  function on(sel, ev, fn) { [].forEach.call($app.querySelectorAll(sel), function (el) { el.addEventListener(ev, fn); }); }
  function $(id) { return document.getElementById(id); }
  function head(title, sub, crumbs, side) {
    return '<div class="page-head">' + (crumbs ? '<div class="crumbs">' + crumbs + "</div>" : "") + '<div class="ph-row"><div><h1>' + title + "</h1>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>" + (side || "") + "</div></div>";
  }
  function demoNote(t) { return '<div class="demo-note">' + ic("sparkle") + "<span>" + (t || "डेमो: यह जानकारी सिर्फ़ इसी ब्राउज़र में सेव होती है। असली वेबसाइट में सर्वर और डेटाबेस जुड़ेंगे।") + "</span></div>"; }
  function toast(t) {
    var el = document.createElement("div"); el.className = "toast"; el.innerHTML = ic("check") + "<span>" + t + "</span>";
    document.body.appendChild(el); setTimeout(function () { el.classList.add("show"); }, 20);
    setTimeout(function () { el.classList.remove("show"); setTimeout(function () { el.remove(); }, 400); }, 2600);
  }
  function modal(title, body, okText, onOk) {
    var el = document.createElement("div"); el.className = "modal-wrap";
    el.innerHTML = '<div class="modal"><h3>' + title + "</h3><div>" + body + '</div><div class="m-act"><button class="btn btn-g" data-x>वापस जाएँ</button><button class="btn btn-p" data-ok>' + okText + "</button></div></div>";
    document.body.appendChild(el);
    el.querySelector("[data-x]").onclick = function () { el.remove(); };
    el.querySelector("[data-ok]").onclick = function () { el.remove(); onOk(); };
  }
  function updateUserBox() {
    var u = user(), el = $("userBox");
    document.body.classList.toggle("guest", !u);
    if (!el) return;
    el.innerHTML = u ? '<a href="#/dashboard" class="ubtn user"><span class="av">' + esc(u.name.charAt(0).toUpperCase()) + "</span><span class=\"un\">" + esc(u.name.split(" ")[0]) + "</span></a>"
      : '<a href="#/login" class="ubtn ghost">Login</a><a href="#/register" class="ubtn solid">फ्री रजिस्टर</a>';
    var d = $("drawerUser");
    if (d) d.innerHTML = u ? '<div class="du"><span class="av">' + esc(u.name.charAt(0)) + "</span><div><b>" + esc(u.name) + "</b><small>" + (u.admin ? "Admin" : "Student") + '</small></div></div><button class="btn btn-g sm" id="dOut">' + ic("logout") + " Logout</button>"
      : '<a class="btn btn-p" href="#/login">Login / Register</a>';
    var o = $("dOut"); if (o) o.onclick = function () { put("session", null); toast("आप logout हो गए"); go("#/"); };
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(NS + "_theme", t); } catch (e) {}
    var b = $("themeBtn"); if (b) b.innerHTML = ic(t === "dark" ? "sun" : "moon");
  }

  function shell() {
    var nav = [["home", "होम", "#/"], ["typing", "टाइपिंग", "#/typing"], ["mocks", "मॉक टेस्ट", "#/mocks"], ["jobs", "जॉब अलर्ट", "#/jobs"], ["leaderboard", "रैंक", "#/leaderboard"], ["courses", "कोर्स", "#/courses"]];
    var b = C.brand || {};
    var navHtml = nav.map(function (n) { return '<a href="' + n[2] + '" data-nav="' + n[0] + '">' + n[1] + "</a>"; }).join("");
    var drawerLinks = [["home", "home", "होम", "#/"], ["typing", "keyboard", "टाइपिंग टेस्ट", "#/typing"], ["mocks", "clip", "मॉक टेस्ट", "#/mocks"], ["jobs", "brief", "जॉब अलर्ट", "#/jobs"], ["leaderboard", "trophy", "Leaderboard / रैंक", "#/leaderboard"], ["courses", "award", "कोर्स और प्लान", "#/courses"], ["dashboard", "user", "मेरा डैशबोर्ड", "#/dashboard"], ["learn", "book", "टाइपिंग सीखें", "#/learn"], ["daily", "zap", "Daily Live", "#/daily"], ["faq", "file", "FAQ", "#/faq"], ["contact", "mail", "संपर्क", "#/contact"], ["admin", "gear", "Admin Panel", "#/admin"]];
    document.body.innerHTML =
      (C.topbar ? '<div class="topbar"><div class="wrap tb-in"><span>' + ic("bell") + " " + C.topbar + '</span><a href="#/jobs">सभी अपडेट ' + ic("arrow") + "</a></div></div>" : "") +
      '<header class="hdr"><div class="wrap hdr-in">' +
      '<button class="iconbtn" id="menuBtn" aria-label="मेनू">' + ic("menu") + "</button>" +
      '<a class="logo" href="#/"><img src="../assets/logo-mark.png" alt="Job Alert"><span><b>' + (b.name || "Job Alert") + "</b><small>" + (b.tag || "Typing · Mock · Exams") + "</small></span></a>" +
      '<nav class="nav">' + navHtml + "</nav>" +
      '<div class="hdr-act"><button class="iconbtn" id="themeBtn" aria-label="थीम बदलें"></button><div id="userBox"></div></div></div></header>' +
      '<aside class="drawer" id="drawer"><div class="dr-head"><a class="logo" href="#/"><img src="../assets/logo-mark.png" alt=""><span><b>' + (b.name || "Job Alert") + "</b><small>" + (b.tag || "") + '</small></span></a><button class="iconbtn" id="drClose" aria-label="बंद करें">' + ic("x") + '</button></div><div id="drawerUser" class="dr-user"></div><nav>' +
      drawerLinks.map(function (l) { return '<a href="' + l[3] + '" data-nav="' + l[0] + '">' + ic(l[1]) + "<span>" + l[2] + "</span>" + ic("chev", "ch") + "</a>"; }).join("") + '</nav></aside><div class="scrim" id="scrim"></div>' +
      '<main id="app"></main>' +
      '<section class="tg-band"><div class="wrap tg-in"><div><h3>' + ic("send") + " Telegram पर सबसे पहले अपडेट</h3><p>नई भर्ती, एडमिट कार्ड, रिज़ल्ट और रोज़ का टाइपिंग पैसेज, सीधे चैनल पर।</p></div><a class=\"btn btn-light\" href=\"#/contact\">चैनल से जुड़ें " + ic("arrow") + "</a></div></section>" +
      '<footer class="ftr"><div class="wrap ftr-grid"><div class="f-brand"><a class="logo" href="#/"><img src="../assets/logo-mark.png" alt=""><span><b>' + (b.name || "Job Alert") + "</b><small>" + (b.tag || "") + "</small></span></a><p>सरकारी नौकरी की तैयारी के लिए टाइपिंग टेस्ट, मॉक टेस्ट और जॉब अलर्ट, एक ही जगह।</p></div>" +
      '<div><h4>टाइपिंग</h4><a href="#/typing">टाइपिंग ज़ोन</a><a href="#/exams">परीक्षा-वार टेस्ट</a><a href="#/daily">Daily Live</a><a href="#/learn">टाइपिंग सीखें</a><a href="#/custom">अपना पैसेज</a></div>' +
      '<div><h4>तैयारी</h4><a href="#/mocks">मॉक टेस्ट</a><a href="#/leaderboard">Leaderboard</a><a href="#/jobs">जॉब अलर्ट</a><a href="#/courses">कोर्स और प्लान</a><a href="#/dashboard">डैशबोर्ड</a></div>' +
      '<div><h4>मदद</h4><a href="#/about">हमारे बारे में</a><a href="#/faq">FAQ</a><a href="#/contact">संपर्क</a><a href="#/admin">Admin</a><a href="../">तीनों डिज़ाइन</a></div></div>' +
      '<div class="wrap ftr-bot"><span>© ' + new Date().getFullYear() + " " + (b.name || "Job Alert") + " · डेमो वेबसाइट</span><span>Made for सरकारी परीक्षा अभ्यर्थी</span></div></footer>" +
      '<nav class="bnav">' + [["home", "home", "होम", "#/"], ["typing", "keyboard", "टाइपिंग", "#/typing"], ["mocks", "clip", "मॉक", "#/mocks"], ["jobs", "brief", "जॉब", "#/jobs"], ["dashboard", "user", "प्रोफ़ाइल", "#/dashboard"]].map(function (l) { return '<a href="' + l[3] + '" data-nav="' + l[0] + '">' + ic(l[1]) + "<span>" + l[2] + "</span></a>"; }).join("") + "</nav>";
    $app = $("app");
    function close() { document.body.classList.remove("menu-open"); }
    $("menuBtn").onclick = function () { document.body.classList.add("menu-open"); };
    $("drClose").onclick = close; $("scrim").onclick = close;
    $("themeBtn").onclick = function () { setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"); };
    var saved = null; try { saved = localStorage.getItem(NS + "_theme"); } catch (e) {}
    setTheme(saved || C.theme || "light");
    window.addEventListener("scroll", function () { document.body.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });
  }

  /* ================= shared fragments ================= */
  function examCard(e, ts) {
    var c = ts.filter(function (t) { return t.exam === e.id; }).length;
    return '<a class="card exam-card" href="#/exam/' + e.id + '"><span class="ec-ic">' + ic(e.icon) + '</span><div class="ec-tx"><b>' + esc(e.name) + "</b><small>" + esc(e.en) + '</small></div><div class="ec-meta"><span>' + ic("layers") + c + " टेस्ट</span><span>" + ic("clock") + e.min + ' मिनट</span></div><div class="ec-tags">' + e.layouts.map(function (l) { return '<i class="lt lt-' + l + '">' + LAYOUT[l] + "</i>"; }).join("") + '</div><span class="ec-go">' + ic("arrow") + "</span></a>";
  }
  function mockCard(m) {
    var u1 = user(), done = mockAttempts().filter(function (a) { return a.mock === m.id && (u1 ? a.user === u1.id : !a.user); }).sort(function (a, b) { return b.score - a.score; })[0];
    return '<a class="card mock-card" href="#/mock/' + m.id + '"><div class="mc-top"><span class="ec-ic">' + ic("clip") + '</span><span class="pill">' + esc(m.tag || "मॉक") + "</span></div><b>" + esc(m.title) + "</b><small>" + esc(m.en || "") + '</small><div class="mc-meta"><span>' + ic("file") + m.qs.length + " प्रश्न</span><span>" + ic("clock") + m.min + " मिनट</span><span>" + ic("target") + (m.qs.length * m.plus) + " अंक</span></div>" +
      (done ? '<div class="mc-best">आपका best: <b>' + f2(done.score) + "/" + done.max + "</b> · AIR " + inr(mockRank(done).rank) + "*</div>" : '<div class="mc-free">' + ic("play") + " मुफ़्त · अभी दें</div>") + "</a>";
  }
  function historyTable(list) {
    if (!list.length) return '<div class="empty">' + ic("keyboard") + '<p>अभी कोई टाइपिंग टेस्ट नहीं दिया।</p><a class="btn btn-p sm" href="#/typing">पहला टेस्ट दें</a></div>';
    return '<div class="card table-wrap"><table class="table"><thead><tr><th>तारीख</th><th>टेस्ट</th><th>लेआउट</th><th>Net</th><th>Accuracy</th><th>AIR*</th><th></th></tr></thead><tbody>' +
      list.map(function (a) { return "<tr><td>" + fmtDate(a.at) + "</td><td>" + esc(a.title) + '</td><td><i class="lt lt-' + a.layout + '">' + LAYOUT[a.layout] + "</i></td><td><b>" + n2(a.net) + "</b></td><td>" + n2(a.acc) + "%</td><td>" + inr(typingRank(a).rank) + '</td><td><a class="lnk" href="#/result/' + a.id + '">देखें ' + ic("chev") + "</a></td></tr>"; }).join("") + "</tbody></table></div>";
  }
  function mockTable(list) {
    if (!list.length) return '<div class="empty">' + ic("clip") + '<p>अभी कोई मॉक टेस्ट नहीं दिया।</p><a class="btn btn-p sm" href="#/mocks">मॉक टेस्ट दें</a></div>';
    return '<div class="card table-wrap"><table class="table"><thead><tr><th>तारीख</th><th>मॉक</th><th>स्कोर</th><th>सही / गलत</th><th>AIR*</th><th></th></tr></thead><tbody>' +
      list.map(function (a) { return "<tr><td>" + fmtDate(a.at) + "</td><td>" + esc(a.title) + "</td><td><b>" + f2(a.score) + "</b>/" + a.max + "</td><td>" + a.right + " / " + a.wrong + "</td><td>" + inr(mockRank(a).rank) + '</td><td><a class="lnk" href="#/mockresult/' + a.id + '">देखें ' + ic("chev") + "</a></td></tr>"; }).join("") + "</tbody></table></div>";
  }
  function spark(vals, labels) {
    vals = vals.filter(function (v) { return v != null; });
    if (vals.length < 2) return '<div class="empty sm"><p>ग्राफ़ के लिए कम से कम 2 टेस्ट दें।</p></div>';
    var mx = Math.max.apply(null, vals) * 1.15 || 1;
    var pts = vals.map(function (v, i) { return [(i / (vals.length - 1)) * 590 + 5, 112 - (v / mx) * 100]; });
    var d = "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
    return '<svg class="spark" viewBox="0 0 600 120" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--brand)" stop-opacity=".35"/><stop offset="1" stop-color="var(--brand)" stop-opacity="0"/></linearGradient></defs><path d="' + d + ' L595 120 L5 120Z" fill="url(#sg)"/><path class="sl" d="' + d + '" vector-effect="non-scaling-stroke"/></svg>' + (labels ? '<div class="spark-x"><span>' + labels[0] + "</span><span>" + labels[1] + "</span></div>" : "");
  }
  function rankCard(r, note) {
    return '<div class="card rank-card"><div class="rk-top">' + ic("trophy") + '<span>All India Rank</span><i class="pill">डेमो</i></div><b class="rk-num">#' + inr(r.rank) + '</b><div class="rk-pct"><div class="bar"><i style="width:' + r.pct.toFixed(1) + '%"></i></div><span>' + r.pct.toFixed(1) + " percentile · " + inr(POOL) + " में से</span></div><small>" + (note || "*यह रैंक नमूना डेटा पर गिनी गई है। असली साइट में सभी छात्रों के असली नतीजों से रैंक बनेगी।") + "</small></div>";
  }
  function layoutTabs(active, base, full) {
    return '<div class="seg">' + ["kruti", "inscript", "en"].map(function (l) { return '<a href="' + base + l + '" class="' + (l === active ? "on" : "") + '">' + (full ? LAYOUT_FULL[l] : LAYOUT[l]) + "</a>"; }).join("") + "</div>";
  }

  /* ================= views ================= */
  var VIEWS = {};

  /* ---------- home ---------- */
  VIEWS.home = function () {
    if (C.simple) return sHome();
    var ts = visibleTests(), ms = mocks(), daily = dailyTest(), hero = C.hero || {};
    var qCount = ms.reduce(function (s, m) { return s + m.qs.length; }, 0);
    var nt = notices().slice(0, 5).map(function (n) { return '<li><span class="badge">' + esc(n.tag) + "</span><p>" + esc(n.t) + "</p><time>" + fmtDate(n.d) + "</time></li>"; }).join("");
    var js = jobs().slice(0, 4).map(jobRow).join("");
    var heroText = '<div class="hero-tx"><span class="eyebrow"><i class="dot"></i>' + (hero.eyebrow || "आज का Live पैसेज तैयार है") + "</span>" +
      "<h1>" + (hero.title || "सरकारी नौकरी की <em>टाइपिंग और मॉक</em>, एक ही जगह") + "</h1>" +
      "<p>" + (hero.sub || "कृतिदेव, मंगल और English में परीक्षा जैसे टाइपिंग टेस्ट, नेगेटिव मार्किंग वाले मॉक टेस्ट, All India Rank और रोज़ का जॉब अलर्ट।") + "</p>" +
      '<div class="cta"><a class="btn btn-p lg" href="#/typing">' + ic("keyboard") + ' टाइपिंग टेस्ट दें</a><a class="btn btn-g lg" href="#/mocks">' + ic("clip") + " मॉक टेस्ट दें</a></div>" +
      '<ul class="trust"><li>' + ic("check") + "कृतिदेव · मंगल · English</li><li>" + ic("check") + "All India Rank</li><li>" + ic("check") + "मोबाइल पर भी</li></ul></div>";
    var preview = '<div class="hero-vis"><div class="tp card"><div class="tp-head"><div><b>UPSSSC कनिष्ठ सहायक · हिंदी</b><small>कृतिदेव (Remington) · Test 3</small></div><span class="tp-timer" id="tpT">10:00</span></div>' +
      '<div class="tp-body lang-hi" id="tpB"></div><div class="tp-input"><span id="tpI"></span><i class="caret"></i></div>' +
      '<div class="tp-stats"><div><span>Speed</span><b id="tpS">0</b><small>WPM</small></div><div><span>Accuracy</span><b id="tpA">100</b><small>%</small></div><div><span>गलती</span><b id="tpE">0</b><small>शब्द</small></div></div></div>' +
      '<div class="float f1 card">' + ic("trophy") + '<div><small>All India Rank</small><b>#128</b></div></div><div class="float f2 card">' + ic("zap") + "<div><small>Net speed</small><b>34.6 WPM</b></div></div></div>";
    html(
      '<section class="hero hero--' + (hero.style || "split") + '"><div class="hero-bg"></div><div class="wrap hero-in">' + heroText + preview + "</div></section>" +
      '<section class="wrap quick">' + [["keyboard", "टाइपिंग टेस्ट", "परीक्षा-वार टेस्ट", "#/typing"], ["clip", "मॉक टेस्ट", qCount + " प्रश्न · रैंक", "#/mocks"], ["zap", "Daily Live", "आज का पैसेज", "#/daily"], ["book", "टाइपिंग सीखें", "18 कीबोर्ड पाठ", "#/learn"], ["brief", "जॉब अलर्ट", "नई भर्तियाँ", "#/jobs"], ["trophy", "Leaderboard", "टॉप टाइपिस्ट", "#/leaderboard"]].map(function (q) {
        return '<a class="card q-tile" href="' + q[3] + '"><span class="q-ic">' + ic(q[0]) + "</span><b>" + q[1] + "</b><small>" + q[2] + "</small></a>";
      }).join("") + "</section>" +
      '<section class="wrap stats-band"><div><b data-count="' + ts.length + '">' + ts.length + "</b><span>टाइपिंग टेस्ट</span></div><div><b>" + ms.length + "</b><span>मॉक टेस्ट</span></div><div><b>" + qCount + "</b><span>मॉक प्रश्न</span></div><div><b>" + shownExams().length + "</b><span>परीक्षाएँ</span></div><div><b>3</b><span>कीबोर्ड लेआउट</span></div><div><b>₹0</b><span>शुरुआत</span></div></section>" +
      '<section class="wrap sec"><div class="sec-head"><div><span class="kicker">टाइपिंग ज़ोन</span><h2>अपनी परीक्षा चुनें, उसी जैसा टेस्ट दें</h2></div><a class="lnk" href="#/typing">पूरा टाइपिंग ज़ोन ' + ic("arrow") + '</a></div><div class="grid g4">' + shownExams().map(function (e) { return examCard(e, ts); }).join("") +
      '<a class="card exam-card cta-card" href="#/custom"><span class="ec-ic">' + ic("pen") + '</span><div class="ec-tx"><b>अपना पैसेज</b><small>कोई भी पैसेज पेस्ट करें</small></div><span class="ec-go">' + ic("arrow") + "</span></a></div></section>" +
      '<section class="wrap sec"><div class="live-band card"><div class="lb-l"><span class="live-tag"><i class="dot"></i> LIVE</span><h3>Daily Live Typing</h3><p>' + esc(daily ? passage(daily.pid).title : "") + " · " + (daily ? LAYOUT_FULL[daily.layout] + " · " + daily.min + " मिनट" : "") + '</p></div><div class="lb-r"><div class="lb-k"><b>' + (daily ? daily.words : 0) + '</b><span>शब्द</span></div><div class="lb-k"><b>' + (daily ? daily.min : 0) + '</b><span>मिनट</span></div><a class="btn btn-p" href="#/daily">आज का टेस्ट दें ' + ic("arrow") + "</a></div></div></section>" +
      '<section class="wrap sec"><div class="sec-head"><div><span class="kicker">मॉक टेस्ट</span><h2>परीक्षा जैसा इंटरफ़ेस, हर मॉक पर रैंक</h2></div><a class="lnk" href="#/mocks">सभी मॉक ' + ic("arrow") + '</a></div><div class="grid g4">' + ms.slice(0, 4).map(mockCard).join("") + "</div></section>" +
      '<section class="wrap sec feat"><div class="feat-tx"><span class="kicker">रिज़ल्ट</span><h2>रिज़ल्ट जो सच में बताए कि सुधार कहाँ करना है</h2><ul class="ticks lg"><li>' + ic("check") + "<span><b>Gross, Net speed और Accuracy</b> परीक्षा वाले नियम से</span></li><li>" + ic("check") + "<span><b>पूरी और आधी गलती</b> अलग-अलग, शब्द-दर-शब्द रंग से</span></li><li>" + ic("check") + "<span><b>All India Rank और percentile</b> हर टेस्ट पर</span></li><li>" + ic("check") + "<span><b>Speed ग्राफ़ और PDF</b> प्रिंट या शेयर के लिए</span></li></ul><a class=\"btn btn-p\" href=\"#/typing\">टेस्ट देकर देखें " + ic("arrow") + "</a></div>" +
      '<div class="feat-vis"><div class="card rv-card"><div class="rv-row"><div class="rv-big"><span>Net speed</span><b>34.6</b><small>WPM · लक्ष्य 25 पूरा</small></div><div class="rv-rank">' + ic("trophy") + '<small>AIR</small><b>#128</b></div></div><div class="rv-k"><div><span>Gross</span><b>37.2</b></div><div><span>Accuracy</span><b>96.8%</b></div><div><span>पूरी गलती</span><b>3</b></div><div><span>आधी गलती</span><b>2</b></div></div><div class="rv-diff lang-hi"><span class="d-ok">सरकार ने</span> <span class="d-sub"><s>ग्रामीण</s> <b>ग्रमीण</b></span> <span class="d-ok">क्षेत्रों में</span> <span class="d-del">नई</span> <span class="d-ok">योजना शुरू की है</span><span class="d-half"><s>।</s> <b>,</b></span></div></div></div></section>' +
      '<section class="wrap sec two-col"><div class="card pad"><div class="sec-head sm"><h2>' + ic("brief") + ' जॉब अलर्ट</h2><a class="lnk" href="#/jobs">सभी ' + ic("arrow") + '</a></div><div class="job-list">' + js + "</div></div>" +
      '<div class="card pad"><div class="sec-head sm"><h2>' + ic("bell") + ' Notice Board</h2><a class="lnk" href="#/notices">सभी ' + ic("arrow") + '</a></div><ul class="notice-list">' + nt + "</ul></div></section>" +
      '<section class="wrap sec"><div class="sec-head center"><div><span class="kicker">कोर्स और प्लान</span><h2>मुफ़्त से शुरू करें, ज़रूरत हो तो अपग्रेड करें</h2></div></div><div class="grid g3 plans">' + planCards() + "</div>" + demoNote("डेमो: कीमतें सिर्फ़ दिखाने के लिए हैं। असली कीमत और पेमेंट (UPI / Razorpay) चैनल वाले तय करेंगे।") + "</section>" +
      '<section class="wrap sec faq-sec"><div class="sec-head center"><div><span class="kicker">FAQ</span><h2>छात्र जो सवाल पूछते हैं</h2></div></div><div class="faq">' + FAQ.slice(0, 5).map(function (f, i) { return '<details class="card"' + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + ic("plus") + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") + "</div></section>", true);
    return heroAnim();
  };
  function heroAnim() {
    var text = "डिजिटल भारत के इस दौर में अधिकतर सरकारी सेवाएँ अब मोबाइल पर उपलब्ध हैं और कोई भी नागरिक घर बैठे आवेदन कर सकता है। ग्राम पंचायत से लेकर ज़िला कार्यालय तक हर दफ़्तर का काम अब कंप्यूटर पर होता है।";
    var b = $("tpB"), inp = $("tpI"); if (!b) return null;
    var words = text.split(" "), i = 0, ch = 0, sec = 600, typed = "", errs = 0, timer, clock;
    b.innerHTML = words.map(function (w, k) { return '<span data-k="' + k + '">' + w + "</span>"; }).join(" ");
    var spans = b.querySelectorAll("span");
    function step() {
      if (i >= words.length) { i = 0; ch = 0; typed = ""; errs = 0; [].forEach.call(spans, function (s) { s.className = ""; }); }
      var w = words[i]; spans[i].className = "cur";
      ch++; typed = words.slice(Math.max(0, i - 3), i).join(" ") + (i > 0 ? " " : "") + w.slice(0, ch);
      inp.textContent = typed;
      if (ch >= w.length) { spans[i].className = (i === 6 || i === 17) ? "bad" : "ok"; if (i === 6 || i === 17) errs++; i++; ch = 0; }
      var el = (600 - sec) || 1, wpm = Math.min(36, 18 + i * 0.9);
      $("tpS").textContent = Math.round(wpm); $("tpE").textContent = errs; $("tpA").textContent = i ? (100 - errs * 100 / Math.max(i, 1) / 3).toFixed(1) : "100";
    }
    timer = setInterval(step, 110);
    clock = setInterval(function () { sec = sec > 1 ? sec - 1 : 600; var t = $("tpT"); if (t) t.textContent = JA.fmtTime(sec); }, 1000);
    return { destroy: function () { clearInterval(timer); clearInterval(clock); } };
  }
  function planCards() {
    return '<div class="card plan"><span class="pl-name">Free</span><b class="price">₹0</b><small>हमेशा मुफ़्त</small><ul class="ticks">' + ["हर परीक्षा के चुनिंदा टेस्ट", "Daily Live Typing", "18 कीबोर्ड पाठ", "1 मॉक टेस्ट रोज़"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + '</ul><a class="btn btn-g" href="#/register">फ्री रजिस्टर</a></div>' +
      '<div class="card plan hot"><span class="ribbon">सबसे लोकप्रिय</span><span class="pl-name">Premium</span><b class="price">₹199<small>/3 महीने</small></b><small>टाइपिंग + मॉक</small><ul class="ticks">' + ["सभी टाइपिंग टेस्ट, सभी लेआउट", "सभी मॉक टेस्ट और रैंक", "गलतियों का PDF विश्लेषण", "हर हफ़्ते नए पैसेज"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + '</ul><a class="btn btn-p" href="#/courses">प्लान देखें</a></div>' +
      '<div class="card plan"><span class="pl-name">Pro Combo</span><b class="price">₹299<small>/6 महीने</small></b><small>सब कुछ</small><ul class="ticks">' + ["Premium की सारी सुविधाएँ", "कोर्ट क्लर्क स्पेशल पैक", "Telegram पर स्पेशल अपडेट", "प्रगति रिपोर्ट"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + '</ul><a class="btn btn-g" href="#/courses">प्लान देखें</a></div>';
  }
  function jobRow(j) {
    return '<a class="job-row" href="#/job/' + j.id + '"><span class="jr-ic">' + ic("brief") + '</span><div><b>' + esc(j.t) + "</b><small>" + esc(j.org) + " · " + esc(j.q) + '</small></div><span class="st st-' + (j.st === "आवेदन जारी" ? "on" : j.st === "जल्द आएगी" ? "soon" : "info") + '">' + esc(j.st) + "</span>" + (j.sample ? '<i class="smp">नमूना</i>' : "") + "</a>";
  }

  /* ---------- typing hub ---------- */
  VIEWS.typing = function (lay) {
    lay = lay || get("lay", "kruti"); put("lay", lay);
    var ts = visibleTests(), daily = dailyTest();
    var exams = shownExams().filter(function (e) { return e.layouts.indexOf(lay) >= 0; });
    html('<div class="hub-hero card"><div><span class="kicker">टाइपिंग ज़ोन</span><h1>परीक्षा जैसी टाइपिंग स्क्रीन, परीक्षा से पहले</h1><p>' + ts.length + "+ टेस्ट · " + shownExams().length + " परीक्षाएँ · 2 से 20 मिनट · शब्द-दर-शब्द रिज़ल्ट और All India Rank</p></div>" +
      '<div class="hub-lay">' + ["kruti", "inscript", "en"].map(function (l) { return '<a href="#/typing/' + l + '" class="lay-card' + (l === lay ? " on" : "") + '"><b>' + (l === "en" ? "Aa" : l === "kruti" ? "क" : "अ") + "</b><span>" + LAYOUT[l] + "</span><small>" + LAYOUT_SUB[l] + "</small></a>"; }).join("") + "</div></div>" +
      '<div class="sec"><div class="sec-head"><div><span class="kicker">' + LAYOUT_FULL[lay] + '</span><h2>परीक्षा-वार टेस्ट</h2></div><a class="lnk" href="#/exams">सभी परीक्षाएँ ' + ic("arrow") + '</a></div><div class="grid g4">' + exams.map(function (e) { return examCard(e, ts); }).join("") + "</div></div>" +
      '<div class="sec"><div class="sec-head"><div><span class="kicker">फ्री प्रैक्टिस</span><h2>समय के अनुसार अभ्यास</h2></div></div><div class="dur-row">' + [2, 5, 10, 15, 20].map(function (m) { return '<a class="card dur" href="#/practice/' + lay + "/" + m + '"><b>' + m + "</b><span>मिनट</span><small>" + LAYOUT[lay] + "</small></a>"; }).join("") + "</div></div>" +
      '<div class="grid g3 sec">' +
      '<a class="card tool" href="#/daily"><span class="q-ic hot">' + ic("zap") + "</span><b>Daily Live Typing</b><p>" + esc(daily ? passage(daily.pid).title : "") + '</p><span class="lnk">आज का टेस्ट ' + ic("arrow") + "</span></a>" +
      '<a class="card tool" href="#/learn/' + lay + '"><span class="q-ic">' + ic("book") + "</span><b>टाइपिंग सीखें</b><p>होम रो से वाक्य तक, स्क्रीन पर कीबोर्ड के साथ।</p><span class=\"lnk\">पाठ शुरू करें " + ic("arrow") + "</span></a>" +
      '<a class="card tool" href="#/custom"><span class="q-ic">' + ic("pen") + "</span><b>अपना पैसेज</b><p>कोई भी पैसेज पेस्ट करके उसी पर टेस्ट दें।</p><span class=\"lnk\">पैसेज डालें " + ic("arrow") + "</span></a></div>" +
      '<div class="card pad rules"><h2>' + ic("shield") + ' जाँच के नियम</h2><div class="grid g4"><div><b>5 keystrokes</b><span>= 1 शब्द</span></div><div><b>पूरी गलती</b><span>गलत / छूटा / अतिरिक्त शब्द</span></div><div><b>आधी गलती</b><span>विराम चिह्न / capital</span></div><div><b>Net speed</b><span>Gross − गलतियाँ ÷ मिनट</span></div></div></div>');
  };
  VIEWS.practice = function (lay, min) {
    var list = tests().filter(function (t) { return t.exam === "practice" && t.layout === lay; });
    if (!list.length) return VIEWS.notfound();
    var t = list[Math.floor(Math.random() * list.length)];
    location.replace("#/test/" + encodeURIComponent(t.id) + "/m" + (+min || 10));
  };

  VIEWS.exams = function () {
    if (C.simple) return sExams(arguments[0]);
    var ts = visibleTests();
    html(head("सभी परीक्षाएँ", "अपनी परीक्षा चुनें। हर परीक्षा में हिंदी और English के अलग टेस्ट हैं।", '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / परीक्षाएँ') +
      '<div class="grid g3">' + shownExams().map(function (e) { return examCard(e, ts); }).join("") + "</div>");
  };

  VIEWS.exam = function (id) {
    var e = exam(id); if (!e) return VIEWS.notfound();
    var ts = tests().filter(function (t) { return t.exam === id; }), done = attempts();
    function rows(f) {
      return ts.filter(function (t) { return f === "all" || t.layout === f; }).map(function (t) {
        var best = done.filter(function (a) { return a.test === t.id; }).sort(function (a, b) { return b.net - a.net; })[0];
        return '<div class="card t-row"><div class="tr-l"><span class="tr-n">' + ic("file") + "</span><div><b>" + esc(t.title) + (t.custom ? ' <span class="badge">नया</span>' : "") + "</b><small>" + LAYOUT_FULL[t.layout] + " · " + t.min + " मिनट · " + t.words + " शब्द</small></div></div><div class=\"tr-r\">" + (best ? '<span class="best">Best ' + n2(best.net) + " WPM</span>" : "") + '<a class="btn btn-p sm" href="#/test/' + encodeURIComponent(t.id) + '">' + (best ? "फिर दें" : "शुरू करें") + "</a></div></div>";
      }).join("");
    }
    html(head(esc(e.name), esc(e.about), '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / ' + esc(e.name)) +
      '<div class="kv-band card"><div><span>समय</span><b>' + e.min + ' मिनट</b></div><div><span>लक्ष्य (हिंदी)</span><b>' + e.target.hi + ' WPM</b></div><div><span>लक्ष्य (English)</span><b>' + e.target.en + ' WPM</b></div><div><span>कुल टेस्ट</span><b>' + ts.length + "</b></div></div>" +
      '<div class="seg" id="tabs"><button data-f="all" class="on">सभी</button>' + e.layouts.map(function (l) { return '<button data-f="' + l + '">' + LAYOUT[l] + "</button>"; }).join("") + "</div>" +
      '<div class="t-list" id="rows">' + rows("all") + '</div><p class="muted small">लक्ष्य speed अभ्यास के लिए है। आधिकारिक मानक परीक्षा की अधिसूचना में देखें।</p>');
    on("#tabs button", "click", function () {
      var f = this.getAttribute("data-f");
      [].forEach.call($app.querySelectorAll("#tabs button"), function (b) { b.classList.toggle("on", b.getAttribute("data-f") === f); });
      $("rows").innerHTML = rows(f);
    });
  };

  function dailyTest() {
    var ts = tests().filter(function (t) { return t.exam === "upsssc" || t.exam === "highcourt"; });
    return ts.length ? ts[dayIndex() % ts.length] : null;
  }
  VIEWS.daily = function () {
    var t = dailyTest(); if (!t) return VIEWS.notfound();
    var p = passage(t.pid), at = attempts().filter(function (a) { return a.daily === new Date().toDateString(); });
    var board = at.map(function (a) { return [a.name, a.net, a.acc, false]; }).concat(SAMPLE_NAMES.slice(0, 6).map(function (n, i) { return ["नमूना: " + n, 39 - i * 2.3, 97 - i * 0.6, true]; })).sort(function (a, b) { return b[1] - a[1]; });
    html(head("Daily Live Typing", "आज का पैसेज सबके लिए एक जैसा है। टेस्ट दें और आज की रैंक देखें।", '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / Daily Live') +
      '<div class="grid g2-1"><div class="card pad daily"><span class="live-tag"><i class="dot"></i> LIVE · ' + new Date().toLocaleDateString("hi-IN", { day: "numeric", month: "long" }) + "</span><h2>" + esc(p.title) + '</h2><div class="chips"><span>' + LAYOUT_FULL[t.layout] + "</span><span>" + t.min + " मिनट</span><span>" + t.words + ' शब्द</span></div><p class="preview lang-' + langOf(t.layout) + '">' + esc(p.text.slice(0, 300)) + '…</p><a class="btn btn-p lg" href="#/test/' + encodeURIComponent(t.id) + '/daily">' + ic("play") + " आज का टेस्ट शुरू करें</a></div>" +
      '<div class="card pad"><h2>' + ic("trophy") + ' आज की रैंक</h2><ol class="mini-board">' + board.slice(0, 8).map(function (r, i) { return '<li class="' + (r[3] ? "sample" : "me") + '"><span class="rank r' + (i + 1) + '">' + (i + 1) + "</span><b>" + esc(r[0]) + "</b><em>" + n2(r[1]) + " WPM</em></li>"; }).join("") + "</ol>" + demoNote('"नमूना" वाली पंक्तियाँ सिर्फ़ दिखाने के लिए हैं।') + "</div></div>" +
      (at.length ? '<div class="sec"><h2>आज के आपके प्रयास</h2>' + historyTable(at) + "</div>" : ""));
  };

  VIEWS.custom = function () {
    var c = get("customDraft", { text: "", layout: "en", min: 5 });
    html(head("अपना पैसेज", "कोई भी पैसेज पेस्ट करें (हिंदी यूनिकोड या English) और उसी पर टेस्ट दें।", '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / अपना पैसेज') +
      '<div class="grid g2-1"><div class="card pad"><form id="cf" class="form"><label class="field"><span>पैसेज</span><textarea name="text" rows="10" required placeholder="यहाँ पैसेज पेस्ट करें…">' + esc(c.text) + '</textarea></label><p class="muted small" id="wc">0 शब्द</p>' +
      '<div class="row2"><label class="field"><span>लेआउट</span><select name="layout">' + ["kruti", "inscript", "en"].map(function (l) { return '<option value="' + l + '"' + (c.layout === l ? " selected" : "") + ">" + LAYOUT_FULL[l] + "</option>"; }).join("") + '</select></label><label class="field"><span>समय</span><select name="min">' + [2, 5, 10, 15, 20].map(function (m) { return '<option value="' + m + '"' + (c.min === m ? " selected" : "") + ">" + m + " मिनट</option>"; }).join("") + '</select></label></div><button class="btn btn-p lg">' + ic("play") + ' टेस्ट शुरू करें</button><p class="err" id="err"></p></form></div>' +
      '<div class="card pad"><h2>सुझाव</h2><ul class="ticks"><li>' + ic("check") + "हिंदी पैसेज यूनिकोड में डालें; कृतिदेव या मंगल, जिस लेआउट से टाइप करना है वह चुनें।</li><li>" + ic("check") + "20 मिनट के टेस्ट के लिए 1000+ शब्द का पैसेज रखें।</li><li>" + ic("check") + "रिज़ल्ट वैसा ही मिलेगा जैसा परीक्षा-वार टेस्ट में।</li></ul></div></div>");
    var f = $("cf");
    function wc() { $("wc").textContent = f.text.value.trim().split(/\s+/).filter(Boolean).length + " शब्द"; }
    f.text.addEventListener("input", wc); wc();
    f.onsubmit = function (ev) {
      ev.preventDefault();
      var text = f.text.value.replace(/\s+/g, " ").trim(), lay = f.layout.value, min = +f.min.value;
      if (text.split(" ").length < 10) { $("err").textContent = "कम से कम 10 शब्द का पैसेज डालें।"; return; }
      if (langOf(lay) === "hi" && !/[\u0900-\u097F]/.test(text)) { $("err").textContent = "हिंदी लेआउट के लिए पैसेज हिंदी (यूनिकोड) में होना चाहिए।"; return; }
      put("customDraft", { text: text, layout: lay, min: min });
      var t = { id: "custom", exam: "practice", pid: null, layout: lay, min: min, title: "अपना पैसेज", words: text.split(" ").length };
      current = runTest(t, { text: text }, { min: min, bs: true, hl: true }, false);
    };
  };

  /* ---------- typing test ---------- */
  VIEWS.test = function (id, flag) {
    var t = test(id); if (!t) return VIEWS.notfound();
    var e = exam(t.exam), p = passage(t.pid), u = user(), prefs = get("prefs", { bs: true, hl: true });
    var preset = flag && flag.charAt(0) === "m" ? +flag.slice(1) : t.min;
    html(head("टेस्ट निर्देश", "", '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / ' + (e.hidden ? "फ्री प्रैक्टिस" : '<a href="#/exam/' + e.id + '">' + esc(e.name) + "</a>")) +
      '<div class="grid g2 pre"><div class="card pad"><span class="kicker">' + esc(e.name) + "</span><h2>" + esc(t.title) + '</h2><div class="kv"><span>लेआउट</span><b>' + LAYOUT_FULL[t.layout] + "</b><span>शब्द</span><b>" + t.words + "</b><span>अभ्यर्थी</span><b>" + esc(u ? u.name : "Guest") + "</b></div>" +
      '<div class="field"><span>समय</span><div class="seg" id="durSeg">' + [2, 5, 10, 15, 20].map(function (m) { return '<button type="button" data-m="' + m + '" class="' + (m === preset ? "on" : "") + '">' + m + " मि.</button>"; }).join("") + "</div></div>" +
      '<label class="switch"><input type="checkbox" id="bs"' + (prefs.bs ? " checked" : "") + '><i></i><span>Backspace चालू</span></label><label class="switch"><input type="checkbox" id="hl"' + (prefs.hl ? " checked" : "") + "><i></i><span>टाइप करते समय सही/गलत रंग</span></label>" +
      (u ? "" : '<p class="muted small">' + ic("lock") + ' Login करेंगे तो नतीजा आपके नाम से सेव होगा और Leaderboard में आएगा। <a href="#/login">Login</a></p>') +
      '<button class="btn btn-p lg block" id="go">' + ic("play") + " टेस्ट शुरू करें</button></div>" +
      '<div class="card pad"><h2>निर्देश</h2><ol class="ins"><li>पहला अक्षर टाइप करते ही समय शुरू होगा।</li><li>ऊपर का पैसेज नीचे के बॉक्स में हूबहू टाइप करें।</li><li>Copy, paste, arrow keys और mouse से cursor हटाना बंद है।</li>' +
      (t.layout === "kruti" ? "<li>सामान्य English कीबोर्ड पर कृतिदेव (Remington) लेआउट से टाइप करें। स्क्रीन पर यूनिकोड हिंदी बनेगी।</li>" : t.layout === "inscript" ? "<li>Inscript लेआउट साइट में है। कंप्यूटर का हिंदी कीबोर्ड भी चलेगा।</li>" : "<li>English में capital letters और विराम चिह्न भी जाँचे जाते हैं।</li>") +
      '<li>समय पूरा होते ही टेस्ट अपने आप जमा होगा।</li></ol><div class="rule"><b>Scoring</b>5 keystrokes = 1 शब्द · गलत/छूटा/अतिरिक्त = पूरी गलती · विराम चिह्न/capital = आधी गलती · Net = Gross − (गलतियाँ ÷ मिनट)</div></div></div>');
    var dur = preset;
    on("#durSeg button", "click", function () { dur = +this.getAttribute("data-m"); [].forEach.call($app.querySelectorAll("#durSeg button"), function (b) { b.classList.toggle("on", +b.getAttribute("data-m") === dur); }); });
    $("go").onclick = function () {
      var cfg = { min: dur, bs: $("bs").checked, hl: $("hl").checked };
      put("prefs", { bs: cfg.bs, hl: cfg.hl });
      current = runTest(t, p, cfg, flag === "daily");
    };
  };

  function runTest(t, p, cfg, isDaily) {
    var e = exam(t.exam), u = user(), samples = [], last = 0, words = p.text.split(/\s+/).length;
    document.body.classList.add("testing");
    html('<div class="test-shell lang-' + langOf(t.layout) + '">' +
      '<div class="t-head"><div class="th-l"><span class="live-tag"><i class="dot"></i> TEST</span><div><b>' + esc(t.title) + "</b><small>" + esc(e ? e.name : "") + " · " + LAYOUT_FULL[t.layout] + '</small></div></div><div class="t-timer" id="timer">' + JA.fmtTime(cfg.min * 60) + "</div></div>" +
      '<div class="t-body"><aside class="t-side"><div class="ts-u"><span class="av">' + esc((u ? u.name : "G").charAt(0)) + "</span><div><small>अभ्यर्थी</small><b>" + esc(u ? u.name : "Guest") + '</b></div></div><div><span>Speed</span><b id="sp">0 <small>WPM</small></b></div><div><span>टाइप शब्द</span><b id="wd">0</b></div><div><span>गलत (live)</span><b id="wr">0</b></div><div><span>कुल शब्द</span><b>' + words + '</b></div><div class="prog"><i id="pg"></i></div></aside>' +
      '<div class="t-main"><div class="passage" id="passage"></div><textarea id="ta" aria-label="Typing area" placeholder="यहाँ टाइप करना शुरू करें…"></textarea>' +
      '<div class="t-bar"><span id="hint">' + ic("clock") + ' पहला अक्षर दबाते ही समय शुरू होगा।</span><button class="btn btn-g" id="quit">छोड़ें</button><button class="btn btn-p" id="sub">Submit</button></div></div></div>' +
      (C.keyboard ? '<div class="kb" id="kb"></div>' : "") + "</div>");
    var kb = C.keyboard ? keyboard($("kb"), t.layout) : null;
    var upd, eng = new JA.Engine({
      passage: p.text, mode: t.layout, minutes: cfg.min, backspace: cfg.bs,
      onKey: kb ? kb.onKey : null,
      onStart: function () { $("hint").innerHTML = ic("zap") + (cfg.bs ? " टेस्ट चल रहा है।" : " टेस्ट चल रहा है। Backspace बंद है।"); },
      onTick: function (left, l) {
        $("timer").textContent = JA.fmtTime(left);
        $("timer").classList.toggle("low", left <= 60);
        $("sp").innerHTML = Math.round(l.gross) + " <small>WPM</small>";
        $("pg").style.width = (100 * (1 - left / (cfg.min * 60))) + "%";
        if (l.elapsed - last >= 5) { last = l.elapsed; samples.push([Math.round(l.elapsed), Math.round(l.gross * 10) / 10]); }
      },
      onUpdate: function (l) { upd(l, cfg.hl); $("wd").textContent = l.typedWords; $("wr").textContent = cfg.hl ? l.wrongLive : "—"; },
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
    upd = JA.renderPassage($("passage"), eng);
    eng.attach($("ta")); upd(eng.live(), cfg.hl);
    $("sub").onclick = function () { eng.finish("submit"); };
    $("quit").onclick = function () { eng.destroy(); go(t.id === "custom" ? "#/custom" : e && !e.hidden ? "#/exam/" + t.exam : "#/typing"); };
    setTimeout(function () { $("ta").focus(); }, 60);
    return { destroy: function () { eng.destroy(); } };
  }

  /* ---------- typing result ---------- */
  VIEWS.result = function (id) {
    var a = attempts().filter(function (x) { return x.id === id; })[0]; if (!a) return VIEWS.notfound();
    var e = exam(a.exam), tgt = e ? e.target[langOf(a.layout)] : 25, pass = a.net >= tgt, r = typingRank(a);
    var TY = { sub: "गलत शब्द", half: "आधी गलती", del: "छूटा शब्द", ins: "अतिरिक्त शब्द" };
    var ml = JA.mistakeList(a.ops, 80);
    var again = a.test === "custom" ? "#/custom" : "#/test/" + encodeURIComponent(a.test) + (a.exam === "practice" ? "/m" + a.min : "");
    html(head("टेस्ट रिज़ल्ट", esc(a.title) + " · " + LAYOUT_FULL[a.layout] + " · " + fmtDate(a.at), '<a href="#/">होम</a> / <a href="#/dashboard">डैशबोर्ड</a> / रिज़ल्ट', '<div class="ph-act"><a class="btn btn-p" href="' + again + '">' + ic("refresh") + ' फिर से दें</a><button class="btn btn-g" onclick="window.print()">' + ic("printer") + " PDF</button></div>") +
      '<div class="res-grid"><div class="card res-main ' + (pass ? "pass" : "fail") + '"><span>Net speed</span><b>' + n2(a.net) + "</b><small>WPM</small><em>" + (pass ? ic("check") + " लक्ष्य " + tgt + " WPM पूरा" : "लक्ष्य " + tgt + " WPM से " + (tgt - a.net).toFixed(1) + " कम") + "</em></div>" +
      rankCard(r) +
      '<div class="kpis"><div class="card kpi"><span>Gross speed</span><b>' + n2(a.gross) + '</b></div><div class="card kpi"><span>Accuracy</span><b>' + n2(a.acc) + '%</b></div><div class="card kpi"><span>समय</span><b>' + JA.fmtTime(a.elapsed) + '</b></div><div class="card kpi"><span>पूरी गलती</span><b>' + a.full + '</b></div><div class="card kpi"><span>आधी गलती</span><b>' + a.half + '</b></div><div class="card kpi"><span>Error %</span><b>' + n2(a.errPct) + "</b></div></div></div>" +
      '<div class="grid g2 top"><div class="card pad"><h2>पूरा विवरण</h2><table class="table kvt"><tr><th>अभ्यर्थी</th><td>' + esc(a.name) + "</td></tr><tr><th>परीक्षा</th><td>" + esc(e ? e.name : "") + "</td></tr><tr><th>कुल keystrokes</th><td>" + a.ks + "</td></tr><tr><th>टाइप शब्द</th><td>" + a.words + "</td></tr><tr><th>सही शब्द</th><td>" + a.correct + "</td></tr><tr><th>गलत / छूटे / अतिरिक्त</th><td>" + a.wrong + " / " + a.omitted + " / " + a.extra + "</td></tr><tr><th>Backspace</th><td>" + a.bsp + " बार</td></tr><tr><th>जमा हुआ</th><td>" + (a.reason === "time" ? "समय पूरा होने पर" : "Submit से") + "</td></tr></table></div>" +
      '<div class="card pad"><h2>Speed ग्राफ़</h2>' + spark((a.samples || []).filter(function (s) { return s[0] > 0; }).map(function (s) { return s[1]; }), ["0:00", JA.fmtTime(a.elapsed)]) + "</div></div>" +
      '<div class="card"><div class="card-h"><h2>शब्द-दर-शब्द जाँच</h2><div class="legend"><i class="l-sub"></i>गलत <i class="l-half"></i>आधी <i class="l-del"></i>छूटा <i class="l-ins"></i>अतिरिक्त</div></div><div class="diff lang-' + langOf(a.layout) + '">' + (a.ops.length ? JA.renderDiff(a.ops) : "<em>कुछ टाइप नहीं हुआ।</em>") + "</div></div>" +
      '<div class="card table-wrap"><div class="card-h"><h2>गलतियों की सूची</h2></div><table class="table lang-' + langOf(a.layout) + '"><thead><tr><th>#</th><th>होना था</th><th>टाइप हुआ</th><th>प्रकार</th></tr></thead><tbody>' +
      (ml.length ? ml.map(function (m, i) { return "<tr><td>" + (i + 1) + "</td><td>" + esc(m.expected) + "</td><td>" + esc(m.typed) + "</td><td>" + TY[m.type] + "</td></tr>"; }).join("") : '<tr><td colspan="4">कोई गलती नहीं 🎉</td></tr>') + "</tbody></table></div>");
  };

  /* ---------- mock tests ---------- */
  VIEWS.mocks = function () {
    var ms = mocks(), u0 = user(), at = mockAttempts().filter(function (x) { return u0 ? x.user === u0.id : !x.user; });
    html('<div class="hub-hero card mk"><div><span class="kicker">मॉक टेस्ट</span><h1>असली परीक्षा जैसा मॉक, हर टेस्ट पर All India Rank</h1><p>टाइमर, प्रश्न पैलेट, Mark for Review, नेगेटिव मार्किंग और प्रश्न-वार समीक्षा।</p></div><div class="hub-stats"><div><b>' + ms.length + "</b><span>मॉक</span></div><div><b>" + ms.reduce(function (s, m) { return s + m.qs.length; }, 0) + "</b><span>प्रश्न</span></div><div><b>" + at.length + "</b><span>आपके प्रयास</span></div></div></div>" +
      '<div class="grid g4 sec">' + ms.map(mockCard).join("") + "</div>" +
      (at.length ? '<div class="sec"><div class="sec-head"><h2>आपके पिछले मॉक</h2></div>' + mockTable(at.slice(0, 5)) + "</div>" : ""));
  };
  VIEWS.mock = function (id) {
    var m = mock(id); if (!m) return VIEWS.notfound();
    var u = user();
    html(head(esc(m.title), esc(m.en || ""), '<a href="#/">होम</a> / <a href="#/mocks">मॉक टेस्ट</a> / ' + esc(m.title)) +
      '<div class="grid g2 pre"><div class="card pad"><span class="kicker">निर्देश</span><h2>टेस्ट शुरू करने से पहले पढ़ें</h2><div class="kv-band in"><div><span>प्रश्न</span><b>' + m.qs.length + "</b></div><div><span>समय</span><b>" + m.min + " मिनट</b></div><div><span>सही उत्तर</span><b>+" + m.plus + "</b></div><div><span>गलत उत्तर</span><b>−" + m.minus + "</b></div></div>" +
      '<ol class="ins"><li>टाइमर ऊपर दाईं ओर चलेगा। समय पूरा होते ही टेस्ट अपने आप जमा होगा।</li><li>किसी भी प्रश्न पर पैलेट से सीधे जा सकते हैं।</li><li>"Mark for Review" से प्रश्न बाद में देखने के लिए रखें।</li><li>बिना उत्तर वाले प्रश्न पर कोई अंक नहीं कटेगा।</li></ol>' +
      '<div class="legend-pal"><span><i class="p-ans"></i>उत्तर दिया</span><span><i class="p-na"></i>उत्तर नहीं दिया</span><span><i class="p-mk"></i>Review के लिए</span><span><i class="p-nv"></i>नहीं देखा</span></div>' +
      (u ? "" : '<p class="muted small">' + ic("lock") + ' Login करेंगे तो स्कोर आपके नाम से Leaderboard में आएगा। <a href="#/login">Login</a></p>') +
      '<button class="btn btn-p lg block" id="go">' + ic("play") + ' मॉक शुरू करें</button></div><div class="card pad"><h2>इस मॉक के विषय</h2><p class="muted">' + esc(m.tag || "") + '</p><ul class="ticks">' + m.qs.slice(0, 5).map(function (q) { return "<li>" + ic("check") + esc(q[0].length > 70 ? q[0].slice(0, 70) + "…" : q[0]) + "</li>"; }).join("") + "</ul><p class=\"muted small\">और " + Math.max(0, m.qs.length - 5) + " प्रश्न…</p></div></div>");
    $("go").onclick = function () { current = runMock(m); };
  };
  function runMock(m) {
    var u = user(), n = m.qs.length, ans = new Array(n).fill(null), mark = new Array(n).fill(false), seen = new Array(n).fill(false), cur = 0, left = m.min * 60, t0 = Date.now(), done = false;
    document.body.classList.add("testing");
    html('<div class="mock-shell"><div class="t-head"><div class="th-l"><span class="live-tag"><i class="dot"></i> MOCK</span><div><b>' + esc(m.title) + "</b><small>" + esc(u ? u.name : "Guest") + " · " + n + ' प्रश्न</small></div></div><div class="t-timer" id="mt">' + JA.fmtTime(left) + "</div></div>" +
      '<div class="mock-body"><div class="card q-area"><div class="q-top"><span id="qn"></span><span class="muted small">+' + m.plus + " / −" + m.minus + '</span></div><div class="q-text" id="qt"></div><div class="opts" id="qo"></div>' +
      '<div class="q-bar"><button class="btn btn-g" id="prev">' + ic("chev", "flip") + ' पिछला</button><button class="btn btn-g" id="clr">उत्तर हटाएँ</button><button class="btn btn-g mk-btn" id="mrk">Mark for Review</button><button class="btn btn-p" id="nxt">Save & Next ' + ic("chev") + "</button></div></div>" +
      '<aside class="card pal"><div class="pal-h"><b>प्रश्न पैलेट</b><small id="pc"></small></div><div class="pal-grid" id="pg"></div><div class="legend-pal sm"><span><i class="p-ans"></i>उत्तर</span><span><i class="p-na"></i>नहीं</span><span><i class="p-mk"></i>Review</span><span><i class="p-nv"></i>नहीं देखा</span></div><button class="btn btn-p block" id="msub">टेस्ट जमा करें</button></aside></div></div>');
    function draw() {
      seen[cur] = true;
      var q = m.qs[cur];
      $("qn").textContent = "प्रश्न " + (cur + 1) + " / " + n;
      $("qt").textContent = q[0];
      $("qo").innerHTML = q[1].map(function (o, i) { return '<button class="opt' + (ans[cur] === i ? " on" : "") + '" data-i="' + i + '"><i>' + "ABCD"[i] + "</i><span>" + esc(o) + "</span></button>"; }).join("");
      [].forEach.call($("qo").querySelectorAll(".opt"), function (b) { b.onclick = function () { ans[cur] = +this.getAttribute("data-i"); draw(); }; });
      $("pg").innerHTML = m.qs.map(function (_, i) { var c = mark[i] ? "p-mk" : ans[i] != null ? "p-ans" : seen[i] ? "p-na" : "p-nv"; return '<button class="' + c + (i === cur ? " cur" : "") + '" data-i="' + i + '">' + (i + 1) + "</button>"; }).join("");
      [].forEach.call($("pg").querySelectorAll("button"), function (b) { b.onclick = function () { cur = +this.getAttribute("data-i"); draw(); }; });
      $("pc").textContent = ans.filter(function (x) { return x != null; }).length + "/" + n + " हल";
      $("mrk").classList.toggle("on", mark[cur]);
    }
    $("prev").onclick = function () { if (cur > 0) { cur--; draw(); } };
    $("nxt").onclick = function () { if (cur < n - 1) { cur++; draw(); } else draw(); };
    $("clr").onclick = function () { ans[cur] = null; draw(); };
    $("mrk").onclick = function () { mark[cur] = !mark[cur]; if (cur < n - 1 && mark[cur]) cur++; draw(); };
    $("msub").onclick = function () {
      var a = ans.filter(function (x) { return x != null; }).length;
      modal("टेस्ट जमा करें?", "<p>आपने <b>" + a + "</b> प्रश्न हल किए हैं, <b>" + (n - a) + "</b> बाकी हैं। जमा करने के बाद उत्तर नहीं बदल सकते।</p>", "जमा करें", finish);
    };
    function finish() {
      if (done) return; done = true; clearInterval(tm);
      var right = 0, wrong = 0;
      ans.forEach(function (x, i) { if (x == null) return; if (x === m.qs[i][2]) right++; else wrong++; });
      var score = Math.max(0, right * m.plus - wrong * m.minus);
      var at = { id: uid(), at: new Date().toISOString(), mock: m.id, title: m.title, user: u ? u.id : null, name: u ? u.name : "Guest", ans: ans, right: right, wrong: wrong, skip: n - right - wrong, score: +score.toFixed(2), max: n * m.plus, secs: Math.round((Date.now() - t0) / 1000) };
      var all = mockAttempts(); all.unshift(at); put("mockAttempts", all.slice(0, 60));
      go("#/mockresult/" + at.id);
    }
    var tm = setInterval(function () { left--; var el = $("mt"); if (el) { el.textContent = JA.fmtTime(Math.max(0, left)); el.classList.toggle("low", left <= 60); } if (left <= 0) finish(); }, 1000);
    draw();
    return { destroy: function () { clearInterval(tm); } };
  }
  VIEWS.mockresult = function (id) {
    var a = mockAttempts().filter(function (x) { return x.id === id; })[0]; if (!a) return VIEWS.notfound();
    var m = mock(a.mock), r = mockRank(a), att = a.right + a.wrong;
    html(head("मॉक रिज़ल्ट", esc(a.title) + " · " + fmtDate(a.at), '<a href="#/">होम</a> / <a href="#/mocks">मॉक टेस्ट</a> / रिज़ल्ट', '<div class="ph-act"><a class="btn btn-p" href="#/mock/' + a.mock + '">' + ic("refresh") + ' फिर से दें</a><button class="btn btn-g" onclick="window.print()">' + ic("printer") + " PDF</button></div>") +
      '<div class="res-grid"><div class="card res-main pass"><span>आपका स्कोर</span><b>' + f2(a.score) + "</b><small>/ " + a.max + " अंक</small><em>" + ic("clock") + " " + JA.fmtTime(a.secs) + " में</em></div>" + rankCard(r) +
      '<div class="kpis"><div class="card kpi ok"><span>सही</span><b>' + a.right + '</b></div><div class="card kpi bad"><span>गलत</span><b>' + a.wrong + '</b></div><div class="card kpi"><span>छोड़े</span><b>' + a.skip + '</b></div><div class="card kpi"><span>Accuracy</span><b>' + (att ? Math.round(a.right * 100 / att) : 0) + '%</b></div><div class="card kpi"><span>नेगेटिव</span><b>−' + f2(a.wrong * (m ? m.minus : 0)) + '</b></div><div class="card kpi"><span>प्रयास</span><b>' + att + "/" + (att + a.skip) + "</b></div></div></div>" +
      (m ? '<div class="card"><div class="card-h"><h2>प्रश्न-वार समीक्षा</h2><div class="legend"><i class="l-ok"></i>सही <i class="l-sub"></i>गलत <i class="l-skip"></i>छोड़ा</div></div><div class="review">' + m.qs.map(function (q, i) {
        var y = a.ans[i], st = y == null ? "skip" : y === q[2] ? "ok" : "bad";
        return '<div class="rq rq-' + st + '"><div class="rq-h"><span>Q' + (i + 1) + "</span><b>" + esc(q[0]) + '</b></div><div class="rq-o">' + q[1].map(function (o, k) { return '<span class="' + (k === q[2] ? "c" : k === y ? "w" : "") + '"><i>' + "ABCD"[k] + "</i>" + esc(o) + "</span>"; }).join("") + "</div></div>";
      }).join("") + "</div></div>" : ""));
  };

  /* ---------- leaderboard ---------- */
  VIEWS.leaderboard = function (kind) {
    kind = kind || "kruti";
    var list;
    if (kind === "mock") {
      var best = {}; mockAttempts().forEach(function (a) { if (!a.user) return; var p = a.score / a.max * 100; if (!best[a.user] || best[a.user][1] < p) best[a.user] = [a.name, p, a.right]; });
      list = Object.keys(best).map(function (k) { return [best[k][0], best[k][1], best[k][2] + " सही", false]; }).concat(SAMPLE_NAMES.map(function (nm, i) { return ["नमूना: " + nm, 92 - i * 4.5, (18 - i) + " सही", true]; }));
    } else {
      var bt = {}; attempts().filter(function (a) { return a.layout === kind && a.user; }).forEach(function (a) { if (!bt[a.user] || bt[a.user].net < a.net) bt[a.user] = a; });
      list = Object.keys(bt).map(function (k) { var a = bt[k]; return [a.name, a.net, n2(a.acc) + "%", false]; }).concat(SAMPLE_NAMES.map(function (nm, i) { return ["नमूना: " + nm, (kind === "en" ? 47 : 41) - i * 1.9, (97.6 - i * 0.5).toFixed(1) + "%", true]; }));
    }
    list.sort(function (a, b) { return b[1] - a[1]; });
    var unit = kind === "mock" ? "%" : " WPM";
    var tabs = [["kruti", "कृतिदेव"], ["inscript", "मंगल"], ["en", "English"], ["mock", "मॉक टेस्ट"]];
    var top = list.slice(0, 3);
    html(head("Leaderboard", "हर लेआउट और मॉक में सबसे अच्छे नतीजे। अपना नाम लाने के लिए Login करके टेस्ट दें।", '<a href="#/">होम</a> / Leaderboard') +
      '<div class="seg">' + tabs.map(function (x) { return '<a href="#/leaderboard/' + x[0] + '" class="' + (x[0] === kind ? "on" : "") + '">' + x[1] + "</a>"; }).join("") + "</div>" +
      '<div class="podium">' + [1, 0, 2].map(function (i) { var r = top[i]; if (!r) return ""; return '<div class="pod p' + (i + 1) + '"><span class="av">' + esc(r[0].replace("नमूना: ", "").charAt(0)) + '</span><b>' + esc(r[0]) + "</b><em>" + n2(r[1]) + unit + '</em><div class="pod-bar"><span>' + (i + 1) + "</span></div></div>"; }).join("") + "</div>" +
      '<div class="card table-wrap"><table class="table board"><thead><tr><th>रैंक</th><th>नाम</th><th>' + (kind === "mock" ? "स्कोर %" : "Net speed") + "</th><th>" + (kind === "mock" ? "सही" : "Accuracy") + "</th></tr></thead><tbody>" +
      list.map(function (r, i) { return '<tr class="' + (r[3] ? "sample" : "me") + '"><td><span class="rank r' + (i + 1) + '">' + (i + 1) + "</span></td><td>" + esc(r[0]) + (r[3] ? "" : ' <span class="badge">आप</span>') + "</td><td><b>" + n2(r[1]) + "</b>" + unit + "</td><td>" + r[2] + "</td></tr>"; }).join("") +
      "</tbody></table></div>" + demoNote('"नमूना" वाली पंक्तियाँ सिर्फ़ दिखाने के लिए हैं। असली साइट में सभी छात्रों के नतीजे सर्वर से आएँगे।'));
  };

  /* ---------- learn ---------- */
  VIEWS.learn = function (lay) {
    lay = lay || "kruti";
    var done = get("lessons", {});
    html(head("टाइपिंग सीखें", "होम रो से शुरू करके पूरे कीबोर्ड तक। हर पाठ छोटा है और स्क्रीन पर कीबोर्ड दिखता है।", '<a href="#/">होम</a> / <a href="#/typing">टाइपिंग</a> / सीखें') +
      layoutTabs(lay, "#/learn/", true) +
      '<div class="grid g3 lessons">' + LESSONS[lay].map(function (ls, i) {
        var d = done[lay + i];
        return '<a class="card lesson" href="#/lesson/' + lay + "/" + i + '"><span class="num">' + (i + 1) + "</span><div><b>" + esc(ls[0]) + '</b><small class="lang-' + langOf(lay) + '">' + esc(target(lay, ls[1]).slice(0, 46)) + "…</small></div>" + (d ? '<span class="badge ok">' + ic("check") + d.toFixed(0) + " WPM</span>" : '<span class="badge">शुरू करें</span>') + "</a>";
      }).join("") + "</div>" +
      '<div class="card pad tips"><h2>' + ic("target") + ' उँगलियों की सही जगह</h2><p>बाएँ हाथ की उँगलियाँ <b>A S D F</b> पर और दाएँ हाथ की <b>J K L ;</b> पर रखें। F और J पर उभरे निशान से बिना देखे जगह मिल जाती है। अंगूठा Space पर रहे। हर key दबाने के बाद उँगली वापस होम रो पर लाएँ।</p></div>');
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
    var kb = keyboard($("kb"), lay), upd;
    var eng = new JA.Engine({ passage: text, mode: lay, minutes: 5, backspace: true, onKey: kb.onKey,
      onTick: function (left, l) { $("sp").textContent = Math.round(l.gross); },
      onUpdate: function (l) { upd(l, true); $("wr").textContent = l.wrongLive; if (l.current >= eng.pWords.length) eng.finish("done"); },
      onFinish: function (r) {
        var d = get("lessons", {}); d[lay + n] = Math.max(d[lay + n] || 0, r.net); put("lessons", d);
        $app.querySelector(".t-bar").innerHTML = "<span>" + ic("check") + " पाठ पूरा · Net " + r.net.toFixed(1) + " WPM · Accuracy " + r.accuracy.toFixed(0) + '%</span><a class="btn btn-g" href="#/lesson/' + lay + "/" + n + '">दोबारा</a>' + (LESSONS[lay][+n + 1] ? '<a class="btn btn-p" href="#/lesson/' + lay + "/" + (+n + 1) + '">अगला पाठ</a>' : '<a class="btn btn-p" href="#/typing">टेस्ट दें</a>');
      } });
    upd = JA.renderPassage($("passage"), eng); eng.attach($("ta")); upd(eng.live(), true);
    $("sub").onclick = function () { eng.finish("submit"); };
    setTimeout(function () { $("ta").focus(); }, 60);
    return { destroy: function () { eng.destroy(); } };
  };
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

  /* ---------- dashboard ---------- */
  VIEWS.dashboard = VIEWS.history = function () {
    var u = user();
    if (!u) return VIEWS.login("dashboard");
    var list = attempts().filter(function (a) { return a.user === u.id; }), ml = mockAttempts().filter(function (a) { return a.user === u.id; });
    var best = list.slice().sort(function (a, b) { return b.net - a.net; })[0], bestM = ml.slice().sort(function (a, b) { return b.score / b.max - a.score / a.max; })[0];
    var avg = list.length ? list.reduce(function (s, a) { return s + a.net; }, 0) / list.length : 0;
    var lessons = get("lessons", {}), today = new Date().toDateString();
    var tToday = list.some(function (a) { return new Date(a.at).toDateString() === today; }), mToday = ml.some(function (a) { return new Date(a.at).toDateString() === today; });
    var days = {}; list.concat(ml).forEach(function (a) { days[new Date(a.at).toDateString()] = 1; });
    var streak = 0, d = new Date(); if (!days[d.toDateString()]) d.setDate(d.getDate() - 1); while (days[d.toDateString()]) { streak++; d.setDate(d.getDate() - 1); }
    var trend = list.slice(0, 10).reverse().map(function (a) { return a.net; });
    var goalPct = ((tToday ? 1 : 0) + (mToday ? 1 : 0)) * 50;
    html('<div class="dash-hero card"><div class="dh-l"><span class="av big">' + esc(u.name.charAt(0)) + '</span><div><small>नमस्ते,</small><h1>' + esc(u.name) + "</h1><p>" + (u.admin ? '<span class="badge">Admin</span> <a class="lnk" href="#/admin">Admin Panel ' + ic("arrow") + "</a>" : (u.id === "demo-student" ? "डेमो खाता: दिखाने के लिए कुछ नमूना नतीजे पहले से भरे हैं।" : "आज का अभ्यास पूरा करें और अपनी रैंक सुधारें।")) + '</p></div></div><div class="dh-goal"><div class="ring" style="--p:' + goalPct + '"><b>' + goalPct + '%</b></div><div><b>आज का लक्ष्य</b><span class="' + (tToday ? "ok" : "") + '">' + ic("check") + " 1 टाइपिंग टेस्ट</span><span class=\"" + (mToday ? "ok" : "") + '">' + ic("check") + ' 1 मॉक टेस्ट</span></div></div><button class="btn btn-g sm" id="out">' + ic("logout") + " Logout</button></div>" +
      '<div class="grid g6 kpis"><div class="card kpi"><span>टाइपिंग टेस्ट</span><b>' + list.length + '</b></div><div class="card kpi"><span>Best net speed</span><b>' + (best ? n2(best.net) : "—") + '</b></div><div class="card kpi"><span>औसत speed</span><b>' + (list.length ? n2(avg) : "—") + '</b></div><div class="card kpi"><span>मॉक दिए</span><b>' + ml.length + '</b></div><div class="card kpi"><span>Best AIR*</span><b>' + (best ? "#" + inr(typingRank(best).rank) : "—") + '</b></div><div class="card kpi"><span>' + ic("flame") + ' Streak</span><b>' + streak + " दिन</b></div></div>" +
      '<div class="grid g2-1"><div class="card pad"><div class="sec-head sm"><h2>Net speed प्रगति</h2><span class="muted small">पिछले ' + trend.length + " टेस्ट</span></div>" + spark(trend, ["पहला", "नया"]) + '</div><div class="card pad"><h2>पाठ प्रगति</h2>' + ["kruti", "inscript", "en"].map(function (l) { var c = LESSONS[l].filter(function (_, i) { return lessons[l + i]; }).length; return '<div class="prog-row"><span>' + LAYOUT[l] + "</span><div class=\"bar\"><i style=\"width:" + (c / LESSONS[l].length * 100) + '%"></i></div><b>' + c + "/" + LESSONS[l].length + "</b></div>"; }).join("") + '<a class="btn btn-g sm" href="#/learn">पाठ जारी रखें</a></div></div>' +
      '<div class="grid g3 sec"><a class="card tool" href="#/daily"><span class="q-ic hot">' + ic("zap") + '</span><b>Daily Live</b><p>आज का पैसेज, आज की रैंक।</p></a><a class="card tool" href="#/mocks"><span class="q-ic">' + ic("clip") + "</span><b>मॉक टेस्ट</b><p>" + (bestM ? "आपका best: " + f2(bestM.score) + "/" + bestM.max : "पहला मॉक दें") + '</p></a><a class="card tool" href="#/leaderboard"><span class="q-ic">' + ic("trophy") + "</span><b>Leaderboard</b><p>देखें आप कहाँ हैं।</p></a></div>" +
      '<div class="sec"><div class="sec-head"><h2>मेरे टाइपिंग नतीजे</h2></div>' + historyTable(list.slice(0, 10)) + '</div>' + (C.simple ? "" : '<div class="sec"><div class="sec-head"><h2>मेरे मॉक नतीजे</h2></div>' + mockTable(ml.slice(0, 10)) + "</div>"));
    $("out").onclick = function () { put("session", null); toast("आप logout हो गए"); go("#/"); };
  };

  /* ---------- jobs ---------- */
  VIEWS.jobs = function (cat) {
    cat = cat || "सभी";
    var cats = ["सभी", "राज्य", "केंद्र", "कोर्ट", "पुलिस"];
    var list = jobs().filter(function (j) { return cat === "सभी" || j.cat === cat; });
    html(head("जॉब अलर्ट", "नई भर्तियाँ, एडमिट कार्ड और रिज़ल्ट। हर भर्ती के साथ उसकी टाइपिंग तैयारी का लिंक।", '<a href="#/">होम</a> / जॉब अलर्ट') +
      '<div class="seg">' + cats.map(function (c) { return '<a href="#/jobs/' + encodeURIComponent(c) + '" class="' + (c === cat ? "on" : "") + '">' + c + "</a>"; }).join("") + "</div>" +
      '<div class="grid g2-1"><div class="job-list big">' + (list.map(jobRow).join("") || '<div class="empty"><p>इस श्रेणी में अभी कोई सूचना नहीं।</p></div>') + '</div><div class="card pad"><h2>' + ic("bell") + ' Notice Board</h2><ul class="notice-list">' + notices().slice(0, 6).map(function (n) { return '<li><span class="badge">' + esc(n.tag) + "</span><p>" + esc(n.t) + "</p><time>" + fmtDate(n.d) + "</time></li>"; }).join("") + "</ul></div></div>" +
      demoNote('"नमूना" वाली भर्तियाँ सिर्फ़ डिज़ाइन दिखाने के लिए हैं, ये असली सूचनाएँ नहीं हैं। असली साइट पर चैनल वाले Admin Panel से भर्तियाँ डालेंगे।'));
  };
  VIEWS.job = function (id) {
    var j = jobs().filter(function (x) { return x.id === id; })[0]; if (!j) return VIEWS.notfound();
    var e = exam(j.exam);
    html(head(esc(j.t), esc(j.org), '<a href="#/">होम</a> / <a href="#/jobs">जॉब अलर्ट</a> / ' + esc(j.t)) +
      (j.sample ? '<div class="demo-note warn">' + ic("sparkle") + "<span>यह नमूना सूचना है, असली भर्ती नहीं। असली साइट पर विज्ञापन की तारीखें और लिंक चैनल वाले डालेंगे।</span></div>" : "") +
      '<div class="grid g2-1"><div class="card pad"><table class="table kvt"><tr><th>पद</th><td>' + esc(j.t) + "</td></tr><tr><th>विभाग</th><td>" + esc(j.org) + "</td></tr><tr><th>श्रेणी</th><td>" + esc(j.cat) + "</td></tr><tr><th>योग्यता</th><td>" + esc(j.q) + "</td></tr><tr><th>स्थिति</th><td>" + esc(j.st) + "</td></tr><tr><th>आवेदन की तारीखें</th><td>" + esc(j.dates || "आधिकारिक विज्ञापन के अनुसार") + "</td></tr></table></div>" +
      '<div class="card pad prep"><h2>' + ic("target") + " इस भर्ती की तैयारी</h2>" + (e ? "<p>" + esc(e.about) + '</p><a class="btn btn-p block" href="#/exam/' + e.id + '">' + ic("keyboard") + " टाइपिंग टेस्ट दें</a>" : "") + '<a class="btn btn-g block" href="#/mocks">' + ic("clip") + " मॉक टेस्ट दें</a></div></div>");
  };
  VIEWS.notices = function () {
    html(head("Notice Board", "साइट के नए टेस्ट, पाठ और अपडेट।", '<a href="#/">होम</a> / Notices') + '<div class="card pad"><ul class="notice-list full">' +
      notices().map(function (n) { return '<li><span class="badge">' + esc(n.tag) + "</span><p>" + esc(n.t) + "</p><time>" + fmtDate(n.d) + "</time></li>"; }).join("") + "</ul></div>");
  };

  /* ---------- courses ---------- */
  VIEWS.courses = function () {
    var en = get("enrolled", []);
    html(head("कोर्स और प्लान", "अपनी परीक्षा के हिसाब से पैक चुनें। शुरुआत हमेशा मुफ़्त।", '<a href="#/">होम</a> / कोर्स') +
      '<div class="grid g4 courses">' + COURSES.map(function (c) {
        var has = en.indexOf(c.id) >= 0;
        return '<div class="card course' + (c.hot ? " hot" : "") + '">' + (c.hot ? '<span class="ribbon">बेस्टसेलर</span>' : "") + '<span class="ec-ic">' + ic(c.icon) + "</span><b>" + esc(c.t) + "</b><small>" + esc(c.sub) + '</small><ul class="ticks">' + c.f.map(function (x) { return "<li>" + ic("check") + esc(x) + "</li>"; }).join("") + '</ul><div class="c-price"><b>₹' + c.price + "</b><s>₹" + c.mrp + "</s><em>" + Math.round(100 - c.price * 100 / c.mrp) + '% छूट</em></div><button class="btn ' + (has ? "btn-g" : "btn-p") + ' block" data-c="' + c.id + '">' + (has ? ic("check") + " जुड़ गए" : "अभी जुड़ें") + "</button></div>";
      }).join("") + "</div>" +
      '<div class="sec"><div class="sec-head center"><div><span class="kicker">प्लान</span><h2>सब्सक्रिप्शन</h2></div></div><div class="grid g3 plans">' + planCards() + "</div></div>" +
      demoNote("डेमो: कीमतें सिर्फ़ दिखाने के लिए हैं और अभी कोई पेमेंट नहीं होता। असली कीमत और पेमेंट (UPI / Razorpay) चैनल वाले तय करेंगे।"));
    on("[data-c]", "click", function () {
      if (!user()) { toast("पहले Login करें"); go("#/login"); return; }
      var id = this.getAttribute("data-c"), e2 = get("enrolled", []);
      if (e2.indexOf(id) < 0) { e2.push(id); put("enrolled", e2); }
      toast("डेमो: कोर्स जुड़ गया (पेमेंट नहीं जोड़ा गया)"); route();
    });
  };

  /* ---------- account ---------- */
  function seedDemo() {
    if (get("seeded")) return; put("seeded", 1);
    var at = attempts(), uidS = "demo-student", nm = "डेमो छात्र", day = 864e5;
    [[6, "upsssc~hi-2~kruti", 10, 230, 4], [5, "upsssc~en-1~en", 10, 300, 3], [4, "highcourt~hi-1~kruti", 10, 262, 3], [3, "ssc~en-2~en", 15, 510, 4], [2, "upsssc~hi-3~inscript", 10, 248, 2], [1, "highcourt~hi-2~kruti", 10, 296, 2]].forEach(function (s, i) {
      var t = test(s[1]); if (!t) return;
      var w = passage(t.pid).text.split(/\s+/).slice(0, s[3]), errs = [9, 37, 71, 118, 164, 203].slice(0, s[4]);
      var ops = w.map(function (x, j) { return errs.indexOf(j) >= 0 ? ["sub", x, x.length > 2 ? x.slice(0, -1) : x + "a"] : ["ok", x]; });
      var ks = w.join(" ").length, gross = ks / 5 / s[2], net = gross - errs.length / s[2], when = new Date(Date.now() - s[0] * day - 3600e3 * (i + 2));
      var smp = []; for (var k = 1; k <= 10; k++) smp.push([k * s[2] * 6, +(gross * (0.86 + 0.14 * Math.min(1, k / 4)) + (k % 3) * 0.6).toFixed(1)]);
      at.unshift({ id: "seed" + i, at: when.toISOString(), test: t.id, exam: t.exam, layout: t.layout, title: t.title, user: uidS, name: nm, min: s[2], net: +net.toFixed(2), gross: +gross.toFixed(2), acc: +((w.length - errs.length) * 100 / w.length).toFixed(2), full: errs.length, half: 0, wrong: errs.length, omitted: 0, extra: 0, words: w.length, correct: w.length - errs.length, ks: ks, bsp: 6 + i * 3, elapsed: s[2] * 60, errPct: +(errs.length * 100 / w.length).toFixed(2), reason: "time", ops: ops, samples: smp, daily: null, sample: true });
    });
    put("attempts", at.slice(0, 60));
    var ma = mockAttempts();
    [["gk-up", 3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 16, 17], [11, 15, 18]], ["computer", 1, [0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 18], [8, 17]]].forEach(function (s, i) {
      var m = mock(s[0]); if (!m) return;
      var ans = m.qs.map(function (q, k) { return s[2].indexOf(k) >= 0 ? q[2] : s[3].indexOf(k) >= 0 ? (q[2] + 1) % 4 : null; });
      var right = s[2].length, wrong = s[3].length;
      ma.unshift({ id: "seedm" + i, at: new Date(Date.now() - s[1] * day).toISOString(), mock: m.id, title: m.title, user: uidS, name: nm, ans: ans, right: right, wrong: wrong, skip: m.qs.length - right - wrong, score: right * m.plus - wrong * m.minus, max: m.qs.length * m.plus, secs: 60 * (m.min - 3 - i), sample: true });
    });
    put("mockAttempts", ma.slice(0, 60));
  }
  function demoLogin(admin) {
    seedDemo();
    var users = get("users", []), id = admin ? "demo-admin" : "demo-student";
    if (!users.some(function (x) { return x.id === id; })) { users.push({ id: id, name: admin ? "डेमो एडमिन" : "डेमो छात्र", login: id, exam: "upsssc", at: new Date().toISOString(), admin: admin, demo: true }); put("users", users); }
    put("session", { id: id, name: admin ? "डेमो एडमिन" : "डेमो छात्र", login: id, admin: admin });
  }
  function authShell(title, sub, form, next) {
    return '<div class="auth"><div class="auth-side"><a class="logo" href="#/"><img src="../assets/logo-mark.png" alt=""><span><b>' + ((C.brand || {}).name || "Job Alert") + '</b></span></a><h2>तैयारी का पूरा हिसाब, एक खाते में</h2><ul class="ticks">' + ["हर टेस्ट का नतीजा आपके नाम से सेव", "All India Rank और Leaderboard", "डैशबोर्ड पर प्रगति और streak", "मॉक टेस्ट का पूरा विश्लेषण"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + "</ul></div>" +
      '<div class="auth-main card"><h1>' + title + "</h1><p class=\"muted\">" + sub + '</p><div class="demo-btns"><button class="btn btn-p lg block" id="dS">' + ic("user") + ' डेमो छात्र के रूप में प्रवेश</button><button class="btn btn-g lg block" id="dA">' + ic("gear") + ' डेमो एडमिन के रूप में प्रवेश</button><small class="muted">डेमो खाते बिना पासवर्ड के हैं, ताकि आप तुरंत सब देख सकें।</small></div><div class="or"><span>या अपने खाते से</span></div>' + form + "</div></div>" + demoNote();
  }
  function bindDemo(next) {
    $("dS").onclick = function () { demoLogin(false); toast("डेमो छात्र के रूप में प्रवेश"); go(next || "#/dashboard"); };
    $("dA").onclick = function () { demoLogin(true); toast("डेमो एडमिन के रूप में प्रवेश"); go("#/admin"); };
  }
  VIEWS.login = function (from) {
    if (user()) return go("#/dashboard");
    html(authShell("Login", from === "dashboard" ? "डैशबोर्ड देखने के लिए login करें।" : "अपने खाते में login करें।",
      '<form id="f" class="form"><label class="field"><span>मोबाइल नंबर या ईमेल</span><input name="id" required autocomplete="username"></label><label class="field"><span>पासवर्ड</span><input name="pw" type="password" required autocomplete="current-password"></label><button class="btn btn-p block">Login</button><p class="err" id="err"></p><p class="muted small">नया खाता? <a href="#/register">Register करें</a></p></form>'));
    bindDemo(from === "dashboard" ? "#/dashboard" : null);
    $("f").onsubmit = async function (ev) {
      ev.preventDefault();
      var fd = new FormData(this), id = String(fd.get("id")).trim().toLowerCase(), h = await sha(String(fd.get("pw")));
      var u = get("users", []).filter(function (x) { return x.login === id && x.pw === h; })[0];
      if (!u) { $("err").textContent = "मोबाइल/ईमेल या पासवर्ड सही नहीं है।"; return; }
      put("session", { id: u.id, name: u.name, login: u.login, admin: !!u.admin }); go("#/dashboard");
    };
  };
  VIEWS.register = function () {
    if (user()) return go("#/dashboard");
    html(authShell("फ्री रजिस्टर", "मुफ़्त खाता बनाएँ। नतीजे आपके नाम से सेव होंगे और Leaderboard में दिखेंगे।",
      '<form id="f" class="form"><label class="field"><span>पूरा नाम</span><input name="name" required maxlength="40"></label><label class="field"><span>मोबाइल नंबर या ईमेल</span><input name="id" required maxlength="60"></label><label class="field"><span>लक्ष्य परीक्षा</span><select name="exam">' + shownExams().map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + "</option>"; }).join("") + '</select></label><label class="field"><span>पासवर्ड (कम से कम 6 अक्षर)</span><input name="pw" type="password" minlength="6" required autocomplete="new-password"></label><button class="btn btn-p block">खाता बनाएँ</button><p class="err" id="err"></p><p class="muted small">पहले से खाता है? <a href="#/login">Login</a></p></form>'));
    bindDemo();
    $("f").onsubmit = async function (ev) {
      ev.preventDefault();
      var fd = new FormData(this), id = String(fd.get("id")).trim().toLowerCase(), users = get("users", []);
      if (users.some(function (x) { return x.login === id; })) { $("err").textContent = "यह मोबाइल/ईमेल पहले से रजिस्टर है।"; return; }
      var u = { id: uid(), name: String(fd.get("name")).trim(), login: id, exam: fd.get("exam"), pw: await sha(String(fd.get("pw"))), at: new Date().toISOString(), admin: false };
      users.push(u); put("users", users); put("session", { id: u.id, name: u.name, login: u.login, admin: false }); go("#/dashboard");
    };
  };
  VIEWS.profile = function () { go("#/dashboard"); };

  /* ---------- info ---------- */
  VIEWS.about = function () {
    html(head("हमारे बारे में", "सरकारी नौकरी की तैयारी करने वालों के लिए टाइपिंग, मॉक टेस्ट और जॉब अलर्ट का प्लेटफ़ॉर्म।", '<a href="#/">होम</a> / About') +
      '<div class="grid g2"><div class="card pad"><h2>हमारा उद्देश्य</h2><p>हर अभ्यर्थी को परीक्षा जैसा अभ्यास आसानी से मिले। गाँव हो या शहर, मोबाइल हो या कंप्यूटर, अभ्यास का तरीका वही रहे जो परीक्षा हॉल में होता है।</p><p>Telegram चैनल पर भर्तियों की सूचना और इस वेबसाइट पर उसी भर्ती की तैयारी, दोनों साथ-साथ।</p></div>' +
      '<div class="card pad"><h2>क्या मिलता है</h2><ul class="ticks">' + [visibleTests().length + "+ टाइपिंग टेस्ट, 3 लेआउट", mocks().length + " मॉक टेस्ट, नेगेटिव मार्किंग के साथ", "All India Rank और Leaderboard", "कीबोर्ड पाठ और Daily Live", "स्टूडेंट डैशबोर्ड", "जॉब अलर्ट और Notice Board"].map(function (x) { return "<li>" + ic("check") + x + "</li>"; }).join("") + "</ul></div></div>");
  };
  VIEWS.faq = function () {
    html(head("अक्सर पूछे जाने वाले सवाल", "", '<a href="#/">होम</a> / FAQ') + '<div class="faq">' + FAQ.map(function (f, i) { return '<details class="card"' + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + ic("plus") + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") + "</div>");
  };
  VIEWS.contact = function () {
    html(head("संपर्क करें", "सवाल, सुझाव या कोई समस्या हो तो लिखें।", '<a href="#/">होम</a> / संपर्क') + '<div class="grid g2"><div class="card pad"><form id="f" class="form"><label class="field"><span>नाम</span><input name="name" required></label><label class="field"><span>मोबाइल या ईमेल</span><input name="from" required></label><label class="field"><span>संदेश</span><textarea name="msg" rows="5" required></textarea></label><button class="btn btn-p">' + ic("send") + ' भेजें</button><p class="ok" id="ok"></p></form></div>' +
      '<div class="card pad ct-links"><h2>' + ic("send") + " Job Alert से जुड़ें</h2><p>नई भर्तियों, एडमिट कार्ड, रिज़ल्ट और नोट्स की सूचना इन चैनलों पर मिलती है।</p><div class=\"jl-list\">" + JA_LINKS.map(jaLink).join("") + "</div></div></div>" + demoNote("डेमो: संदेश इसी ब्राउज़र में सेव होता है और Admin Panel में दिखता है।"));
    $("f").onsubmit = function (ev) {
      ev.preventDefault(); var fd = new FormData(this), m = get("messages", []);
      m.unshift({ name: fd.get("name"), from: fd.get("from"), msg: fd.get("msg"), at: new Date().toISOString() }); put("messages", m.slice(0, 50));
      this.reset(); $("ok").textContent = "धन्यवाद, आपका संदेश मिल गया।"; toast("संदेश भेजा गया");
    };
  };
  VIEWS.plans = function () { go("#/courses"); };

  /* ---------- admin ---------- */
  VIEWS.admin = function (tab) {
    var u = user();
    if (!u || !u.admin) {
      html(head("Admin Panel", "पैसेज, मॉक, जॉब अलर्ट, notices और students यहीं से संभालें।") + '<div class="card pad lock-box">' + ic("lock") + '<h2>सिर्फ़ Admin के लिए</h2><p>डेमो देखने के लिए नीचे का बटन दबाएँ।</p><button class="btn btn-p lg" id="dA">' + ic("gear") + " डेमो एडमिन के रूप में प्रवेश</button></div>");
      $("dA").onclick = function () { demoLogin(true); toast("डेमो एडमिन के रूप में प्रवेश"); route(); };
      return;
    }
    tab = tab || "dash";
    var tabs = [["dash", "grid", "Dashboard"], ["passages", "file", "पैसेज / टेस्ट"], ["mocks", "clip", "मॉक टेस्ट"], ["jobs", "brief", "जॉब अलर्ट"], ["notices", "bell", "Notices"], ["users", "users", "Students"], ["results", "chart", "Results"], ["messages", "mail", "संदेश"]];
    var body = "", at = attempts(), mat = mockAttempts(), us = get("users", []);
    if (tab === "dash") {
      var days = []; for (var i = 6; i >= 0; i--) { var dd = new Date(); dd.setDate(dd.getDate() - i); var ds = dd.toDateString(); days.push([dd.toLocaleDateString("hi-IN", { weekday: "short" }), at.filter(function (a) { return new Date(a.at).toDateString() === ds; }).length + mat.filter(function (a) { return new Date(a.at).toDateString() === ds; }).length]); }
      var mx = Math.max.apply(null, days.map(function (x) { return x[1]; })) || 1;
      body = '<div class="grid g4 kpis"><div class="card kpi"><span>Students</span><b>' + us.length + '</b></div><div class="card kpi"><span>टाइपिंग प्रयास</span><b>' + at.length + '</b></div><div class="card kpi"><span>मॉक प्रयास</span><b>' + mat.length + '</b></div><div class="card kpi"><span>कुल टेस्ट</span><b>' + visibleTests().length + "</b></div></div>" +
        '<div class="grid g2-1"><div class="card pad"><h2>पिछले 7 दिन की गतिविधि</h2><div class="bars">' + days.map(function (x) { return '<div><i style="height:' + (x[1] / mx * 100) + '%"><em>' + x[1] + "</em></i><span>" + x[0] + "</span></div>"; }).join("") + '</div></div><div class="card pad"><h2>सामग्री</h2><table class="table kvt"><tr><th>पैसेज</th><td>' + passages().length + "</td></tr><tr><th>मॉक / प्रश्न</th><td>" + mocks().length + " / " + mocks().reduce(function (s, m) { return s + m.qs.length; }, 0) + "</td></tr><tr><th>जॉब अलर्ट</th><td>" + jobs().length + "</td></tr><tr><th>Notices</th><td>" + notices().length + "</td></tr><tr><th>संदेश</th><td>" + get("messages", []).length + "</td></tr></table></div></div>" +
        '<div class="sec"><h2>हाल के टाइपिंग टेस्ट</h2>' + historyTable(at.slice(0, 6)) + "</div>";
    }
    if (tab === "passages") body = '<div class="grid g2"><div class="card pad"><h2>नया पैसेज जोड़ें</h2><form id="pf" class="form"><label class="field"><span>शीर्षक</span><input name="title" required></label><label class="field"><span>भाषा</span><select name="lang"><option value="hi">हिंदी (यूनिकोड; कृतिदेव और मंगल दोनों में टेस्ट बनेंगे)</option><option value="en">English</option></select></label><label class="field"><span>परीक्षाएँ</span><select name="exams" multiple size="5">' + shownExams().map(function (e) { return '<option value="' + e.id + '" selected>' + esc(e.name) + "</option>"; }).join("") + '</select></label><label class="field"><span>समय (मिनट)</span><select name="min"><option value="">परीक्षा के अनुसार</option><option>5</option><option>10</option><option>15</option><option>20</option></select></label><label class="field"><span>पैसेज (बड़ा रखें, 20 मिनट के टेस्ट के लिए 1000+ शब्द)</span><textarea name="text" rows="8" required></textarea></label><p class="muted small" id="wc">0 शब्द</p><button class="btn btn-p">' + ic("plus") + ' पैसेज जोड़ें</button></form></div>' +
      '<div class="card table-wrap"><div class="card-h"><h2>सभी पैसेज</h2></div><table class="table"><thead><tr><th>शीर्षक</th><th>भाषा</th><th>शब्द</th><th></th></tr></thead><tbody>' + passages().map(function (p) { return "<tr><td>" + esc(p.title) + "</td><td>" + (p.lang === "hi" ? "हिंदी" : "English") + "</td><td>" + p.text.split(/\s+/).length + "</td><td>" + (p.custom ? '<button class="btn btn-g sm" data-del="' + p.id + '">हटाएँ</button>' : '<span class="muted small">built-in</span>') + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
    if (tab === "mocks") body = '<div class="grid g2"><div class="card pad"><h2>प्रश्न जोड़ें</h2><form id="qf" class="form"><label class="field"><span>मॉक</span><select name="mock">' + mocks().map(function (m) { return '<option value="' + m.id + '">' + esc(m.title) + " (" + m.qs.length + ")</option>"; }).join("") + '<option value="__new">+ नया मॉक बनाएँ</option></select></label><label class="field" id="nm" hidden><span>नए मॉक का नाम</span><input name="title" maxlength="60"></label><label class="field"><span>प्रश्न</span><textarea name="q" rows="3" required></textarea></label><div class="row2"><label class="field"><span>विकल्प A</span><input name="o0" required></label><label class="field"><span>विकल्प B</span><input name="o1" required></label><label class="field"><span>विकल्प C</span><input name="o2" required></label><label class="field"><span>विकल्प D</span><input name="o3" required></label></div><label class="field"><span>सही उत्तर</span><select name="a"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select></label><button class="btn btn-p">' + ic("plus") + ' प्रश्न जोड़ें</button></form></div>' +
      '<div class="card table-wrap"><div class="card-h"><h2>सभी मॉक</h2></div><table class="table"><thead><tr><th>मॉक</th><th>प्रश्न</th><th>समय</th><th>प्रयास</th></tr></thead><tbody>' + mocks().map(function (m) { return "<tr><td>" + esc(m.title) + (m.custom ? ' <span class="badge">नया</span>' : "") + "</td><td>" + m.qs.length + "</td><td>" + m.min + " मि.</td><td>" + mat.filter(function (a) { return a.mock === m.id; }).length + "</td></tr>"; }).join("") + "</tbody></table></div></div>";
    if (tab === "jobs") body = '<div class="grid g2"><div class="card pad"><h2>नई भर्ती / सूचना</h2><form id="jf" class="form"><label class="field"><span>पद का नाम</span><input name="t" required maxlength="80"></label><label class="field"><span>विभाग</span><input name="org" required maxlength="80"></label><div class="row2"><label class="field"><span>श्रेणी</span><select name="cat"><option>राज्य</option><option>केंद्र</option><option>कोर्ट</option><option>पुलिस</option></select></label><label class="field"><span>स्थिति</span><select name="st"><option>आवेदन जारी</option><option>जल्द आएगी</option><option>एडमिट कार्ड</option><option>रिज़ल्ट</option></select></label></div><label class="field"><span>योग्यता</span><input name="q" maxlength="80"></label><label class="field"><span>आवेदन की तारीखें</span><input name="dates" maxlength="80"></label><label class="field"><span>टाइपिंग तैयारी</span><select name="exam">' + shownExams().map(function (e) { return '<option value="' + e.id + '">' + esc(e.name) + "</option>"; }).join("") + '</select></label><button class="btn btn-p">' + ic("plus") + ' जोड़ें</button></form></div><div class="card pad"><h2>सभी सूचनाएँ</h2><div class="job-list">' + jobs().map(jobRow).join("") + "</div></div></div>";
    if (tab === "notices") body = '<div class="grid g2"><div class="card pad"><h2>नया Notice</h2><form id="nf" class="form"><label class="field"><span>टैग</span><input name="tag" value="नया" maxlength="12"></label><label class="field"><span>Notice</span><textarea name="t" rows="3" required></textarea></label><button class="btn btn-p">' + ic("plus") + ' जोड़ें</button></form></div><div class="card pad"><h2>सभी Notices</h2><ul class="notice-list full">' + notices().map(function (n) { return '<li><span class="badge">' + esc(n.tag) + "</span><p>" + esc(n.t) + "</p><time>" + fmtDate(n.d) + "</time></li>"; }).join("") + "</ul></div></div>";
    if (tab === "users") body = '<div class="card table-wrap"><table class="table"><thead><tr><th>नाम</th><th>Login</th><th>परीक्षा</th><th>टाइपिंग</th><th>मॉक</th><th>Best</th><th>जुड़े</th></tr></thead><tbody>' + (us.length ? us.map(function (x) { var l = at.filter(function (a) { return a.user === x.id; }); var b = l.slice().sort(function (a, c) { return c.net - a.net; })[0]; return "<tr><td>" + esc(x.name) + (x.admin ? ' <span class="badge">Admin</span>' : "") + "</td><td>" + esc(x.login) + "</td><td>" + esc((exam(x.exam) || {}).name || "") + "</td><td>" + l.length + "</td><td>" + mat.filter(function (a) { return a.user === x.id; }).length + "</td><td>" + (b ? n2(b.net) : "—") + "</td><td>" + fmtDate(x.at) + "</td></tr>"; }).join("") : '<tr><td colspan="7">कोई student नहीं।</td></tr>') + "</tbody></table></div>";
    if (tab === "results") body = '<h2>टाइपिंग</h2>' + historyTable(at) + '<h2 class="mt">मॉक</h2>' + mockTable(mat);
    if (tab === "messages") body = '<div class="card pad"><ul class="notice-list full">' + (get("messages", []).map(function (m) { return "<li><span class=\"badge\">" + esc(m.name) + "</span><p>" + esc(m.msg) + " <span class=\"muted small\">(" + esc(m.from) + ")</span></p><time>" + fmtDate(m.at) + "</time></li>"; }).join("") || "<li><p>कोई संदेश नहीं।</p></li>") + "</ul></div>";
    html('<div class="admin"><aside class="ad-side card"><div class="ad-u"><span class="av">' + esc(u.name.charAt(0)) + "</span><div><b>" + esc(u.name) + "</b><small>Admin</small></div></div>" + tabs.map(function (x) { return '<a href="#/admin/' + x[0] + '" class="' + (x[0] === tab ? "on" : "") + '">' + ic(x[1]) + "<span>" + x[2] + "</span></a>"; }).join("") + '</aside><div class="ad-main">' + head("Admin Panel", (tabs.filter(function (x) { return x[0] === tab; })[0] || [])[2]) + body + demoNote("डेमो: Admin Panel में किए बदलाव इसी ब्राउज़र में सेव होते हैं। असली साइट में ये सर्वर पर सेव होंगे और सभी students को दिखेंगे।") + "</div></div>");
    var pf = $("pf");
    if (pf) {
      pf.text.addEventListener("input", function () { $("wc").textContent = this.value.trim().split(/\s+/).filter(Boolean).length + " शब्द"; });
      pf.onsubmit = function (ev) {
        ev.preventDefault(); var fd = new FormData(pf), ps = get("passages", []);
        ps.push({ id: "c-" + uid(), custom: true, title: String(fd.get("title")).trim(), lang: fd.get("lang"), text: String(fd.get("text")).replace(/\s+/g, " ").trim(), exams: fd.getAll("exams"), min: fd.get("min") ? +fd.get("min") : null });
        put("passages", ps); toast("पैसेज जोड़ा गया, टेस्ट बन गए"); route();
      };
      on("[data-del]", "click", function () { var id = this.getAttribute("data-del"); put("passages", get("passages", []).filter(function (p) { return p.id !== id; })); route(); });
    }
    var qf = $("qf");
    if (qf) {
      qf.mock.onchange = function () { $("nm").hidden = this.value !== "__new"; };
      qf.onsubmit = function (ev) {
        ev.preventDefault(); var fd = new FormData(qf), q = [String(fd.get("q")).trim(), [0, 1, 2, 3].map(function (i) { return String(fd.get("o" + i)).trim(); }), +fd.get("a")], mid = fd.get("mock");
        if (mid === "__new") { var ms = get("mocks", []); ms.push({ id: "m-" + uid(), title: String(fd.get("title") || "नया मॉक").trim() || "नया मॉक", en: "Custom mock", min: 10, plus: 1, minus: 0.25, tag: "नया", qs: [q] }); put("mocks", ms); }
        else if ((get("mocks", []).filter(function (m) { return m.id === mid; })[0])) { var ms2 = get("mocks", []); ms2.forEach(function (m) { if (m.id === mid) m.qs.push(q); }); put("mocks", ms2); }
        else { var ex = get("mockExtra", {}); (ex[mid] = ex[mid] || []).push(q); put("mockExtra", ex); }
        toast("प्रश्न जोड़ा गया"); route();
      };
    }
    var jf = $("jf");
    if (jf) jf.onsubmit = function (ev) { ev.preventDefault(); var fd = new FormData(jf), js = get("jobs", []); js.unshift({ id: "u-" + uid(), t: String(fd.get("t")).trim(), org: String(fd.get("org")).trim(), cat: fd.get("cat"), st: fd.get("st"), q: String(fd.get("q")).trim(), dates: String(fd.get("dates")).trim(), exam: fd.get("exam") }); put("jobs", js); toast("सूचना जोड़ी गई"); route(); };
    var nf = $("nf");
    if (nf) nf.onsubmit = function (ev) { ev.preventDefault(); var fd = new FormData(nf), n = get("notices", []); n.unshift({ d: new Date().toISOString().slice(0, 10), t: String(fd.get("t")).trim(), tag: String(fd.get("tag")).trim() || "नया" }); put("notices", n); toast("Notice जोड़ा गया"); route(); };
  };


  /* ================= simple (blue) layout ================= */
  var SGROUP = { study: "study", home: "home", exams: "exams", aayog: "exams", exam: "exams", test: "exams", result: "results", results: "results", daily: "daily", courses: "courses", plans: "courses", login: "login", register: "login" };
  var SAMPLE_RESULTS = [["राहुल वर्मा", "upsssc", "kruti", 31.4, 29.2], ["प्रिया सिंह", "highcourt", "en", 38.2, 36.5], ["अमित यादव", "ssc", "en", 41.0, 38.6], ["नेहा गुप्ता", "upsssc", "inscript", 27.9, 25.1], ["सौरभ मिश्रा", "police", "kruti", 33.5, 31.8], ["काजल पाल", "deo", "en", 44.6, 42.9], ["विकास कुमार", "endurance", "kruti", 29.3, 26.4], ["अंकिता शुक्ला", "cpct", "inscript", 26.2, 24.7], ["रोहित तिवारी", "highcourt", "kruti", 30.8, 28.0], ["पूजा मौर्य", "upsssc", "en", 36.1, 34.4]];
  function keysFor(t) { var e = exam(t.exam); return t.min * (e ? e.target[langOf(t.layout)] : 25) * 5; }
  function pickTests(n) {
    var seen = {}, out = [];
    visibleTests().forEach(function (t) { var k = t.exam + t.layout; if (!seen[k]) { seen[k] = 1; out.push(t); } });
    return n ? out.slice(0, n) : out;
  }
  function resultRows() {
    var real = attempts().filter(function (a) { return a.exam !== "practice" && !a.sample; }).map(function (a) { var e = exam(a.exam); return { name: a.name, exam: (e ? e.name : "") + " · " + LAYOUT[a.layout], g: a.gross, n: a.net, id: a.id, ex: a.exam }; });
    var smp = SAMPLE_RESULTS.map(function (r) { var e = exam(r[1]); return { name: r[0], exam: e.name + " · " + LAYOUT[r[2]], g: r[3], n: r[4], sample: true, ex: r[1] }; });
    return real.concat(smp);
  }
  function resultTable(rows, page, per) {
    var start = page * per, list = rows.slice(start, start + per), pages = Math.max(1, Math.ceil(rows.length / per));
    return '<div class="rt"><table class="table"><thead><tr><th>क्र.</th><th>नाम</th><th>परीक्षा</th><th>Gross</th><th>Net</th></tr></thead><tbody>' +
      list.map(function (r, i) { return "<tr" + (r.sample ? ' class="sample"' : "") + "><td>" + (start + i + 1) + "</td><td>" + esc(r.name) + (r.sample ? ' <i class="smp-t">नमूना</i>' : "") + "</td><td>" + (r.id ? '<a href="#/result/' + r.id + '">' + esc(r.exam) + "</a>" : esc(r.exam)) + "</td><td>" + n2(r.g) + "</td><td><b>" + n2(r.n) + "</b></td></tr>"; }).join("") +
      '</tbody></table><div class="rt-pg"><button class="btn btn-g sm" data-pg="' + (page - 1) + '"' + (page <= 0 ? " disabled" : "") + '>पिछला</button><button class="btn btn-g sm" data-pg="' + (page + 1) + '"' + (page >= pages - 1 ? " disabled" : "") + ">अगला</button><span>पेज " + (page + 1) + " / " + pages + "</span></div></div>";
  }
  function bindTable(el, rows, per) {
    function draw(p) { el.innerHTML = resultTable(rows, p, per); [].forEach.call(el.querySelectorAll("[data-pg]"), function (b) { b.onclick = function () { draw(+this.getAttribute("data-pg")); }; }); }
    draw(0);
  }
  function mascot(cls, wave) {
    return '<svg class="mascot ' + (cls || "") + '" viewBox="0 0 160 170" aria-hidden="true">' +
      '<ellipse cx="80" cy="160" rx="46" ry="7" fill="#1f2b4d" opacity=".08"/>' +
      '<path d="M52 140c0 10-4 14-12 14M108 140c0 10 4 14 12 14" stroke="#3b6fd6" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      (wave ? '<path d="M30 92c-12-8-16-22-10-34" stroke="#3b6fd6" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="20" cy="56" r="8" fill="#ffd7c4" stroke="#3b6fd6" stroke-width="4"/>'
            : '<path d="M30 96c-10 4-14 14-12 22" stroke="#3b6fd6" stroke-width="7" stroke-linecap="round" fill="none"/>') +
      '<path d="M130 96c10 4 14 14 12 22" stroke="#3b6fd6" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<rect x="26" y="40" width="108" height="104" rx="30" fill="#7fb6ff"/>' +
      '<rect x="30" y="34" width="100" height="92" rx="28" fill="#cfe6ff" stroke="#3b6fd6" stroke-width="4"/>' +
      '<path d="M50 30c4-12 14-18 26-18" stroke="#3b6fd6" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="80" cy="12" r="6" fill="#ffe28a" stroke="#3b6fd6" stroke-width="3"/>' +
      '<circle cx="62" cy="76" r="8" fill="#1f2b4d"/><circle cx="98" cy="76" r="8" fill="#1f2b4d"/><circle cx="65" cy="73" r="2.6" fill="#fff"/><circle cx="101" cy="73" r="2.6" fill="#fff"/>' +
      '<ellipse cx="50" cy="92" rx="8" ry="5" fill="#ffb59a" opacity=".75"/><ellipse cx="110" cy="92" rx="8" ry="5" fill="#ffb59a" opacity=".75"/>' +
      '<path d="M70 92c5 7 15 7 20 0" stroke="#1f2b4d" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<text x="80" y="116" text-anchor="middle" font-family="Baloo 2,sans-serif" font-size="15" font-weight="800" fill="#3b6fd6">क A</text></svg>';
  }
  var KEYCAPS = '<div class="s-keys" aria-hidden="true"><span class="k1">क</span><span class="k2">A</span><span class="k3">म</span><span class="k4">⌫</span></div>';
  var TINTS = ["sky", "peach", "mint", "butter"];
  function testCard(t, i) {
    var e = exam(t.exam);
    return '<div class="xc t-' + TINTS[(i || 0) % 4] + '"><div class="xc-top"><i class="lt lt-' + t.layout + '">' + LAYOUT[t.layout] + '</i><small>' + esc(e ? e.en : "") + '</small></div><b>' + esc(e ? e.name : t.title) + '</b><p>' + esc(t.title.replace(/^Test \d+: /, "")) + '</p><div class="xc-k"><span>⌨ ' + inr(keysFor(t)) + ' keys</span><span>⏱ ' + t.min + ' मिनट</span></div><a class="xc-go" href="#/test/' + encodeURIComponent(t.id) + '">शुरू करें ' + ic("arrow") + "</a></div>";
  }
  function brandMark(b) { var n = b.name || "JobAlertTyping"; var m = n.match(/^(JobAlert)(Typing)$/); return m ? '<span class="wm"><b>JobAlert</b><em>Typing</em></span>' : '<span class="wm"><b>' + esc(n) + "</b></span>"; }

  var JA_LINKS = [
    ["yt", "YouTube", "@jobalert67", "https://www.youtube.com/@jobalert67", "rose"],
    ["send", "Telegram चैनल", "@JobAlert678", "https://t.me/JobAlert678", "sky"],
    ["send", "Study चैनल", "@jobalertstudy", "https://t.me/jobalertstudy", "lav"],
    ["wa", "WhatsApp चैनल", "Job Alert", "https://whatsapp.com/channel/0029VamXh9i6buMGfrBHeJ2z", "mint"],
    ["phone", "मोबाइल", "7880777471", "tel:+917880777471", "butter"],
    ["mail", "ईमेल", "jobalert316@gmail.com", "mailto:jobalert316@gmail.com", "peach"]
  ];
  function jaLink(l) { var ext = /^https/.test(l[3]); return '<a class="jl t-' + l[4] + '" href="' + l[3] + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + '><span class="jl-ic jl-' + l[0] + '">' + ic(l[0]) + '</span><span class="jl-t"><b>' + esc(l[1]) + "</b><small>" + esc(l[2]) + "</small></span>" + ic("chev") + "</a>"; }
  function joinBlock() { return '<section class="wrap s-sec s-join"><div class="s-head2"><div><h2>🔔 Job Alert से जुड़ें</h2><p>नई भर्ती, नोट्स और टाइपिंग की सूचना सबसे पहले पाने के लिए।</p></div></div><div class="jl-grid">' + JA_LINKS.map(jaLink).join("") + "</div></section>"; }
  function socialRow() { return '<div class="s-social">' + JA_LINKS.map(function (l) { var ext = /^https/.test(l[3]); return '<a class="so jl-' + l[0] + '" href="' + l[3] + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ' aria-label="' + esc(l[1]) + '" title="' + esc(l[1] + " · " + l[2]) + '">' + ic(l[0]) + "</a>"; }).join("") + "</div>"; }
  function sShell() {
    var b = C.brand || {};
    var nav = [["home", "होम", "#/"], ["exams", "Exam Select", "#/exams"], ["daily", "<i class=\"dot\"></i> Live Typing", "#/daily"], ["study", "Study Material", "#/study"], ["mocks", "मॉक टेस्ट", "#/mocks"], ["leaderboard", "Leaderboard", "#/leaderboard"], ["courses", "Pricing", "#/courses"]];
    var more = [["books", "book", "किताबें (Job Alert)", "#/books"], ["mocks", "clip", "मॉक टेस्ट", "#/mocks"], ["learn", "book", "टाइपिंग सीखें", "#/learn"], ["leaderboard", "trophy", "Leaderboard", "#/leaderboard"], ["jobs", "brief", "जॉब अलर्ट", "#/jobs"], ["dashboard", "user", "मेरा डैशबोर्ड", "#/dashboard"], ["custom", "pen", "अपना पैसेज", "#/custom"], ["faq", "file", "FAQ", "#/faq"], ["contact", "send", "Job Alert से जुड़ें / संपर्क", "#/contact"], ["admin", "gear", "Admin Panel", "#/admin"]];
    var logo = '<a class="logo" href="#/"><img src="../assets/logo-mark.png" alt="JobAlertTyping">' + brandMark(b) + "</a>";
    document.body.innerHTML =
      '<header class="hdr s-hdr"><div class="wrap hdr-in"><button class="iconbtn" id="menuBtn" aria-label="मेनू">' + ic("menu") + "</button>" + logo + '<nav class="nav">' + nav.map(function (n) { return '<a href="' + n[2] + '" data-nav="' + n[0] + '">' + n[1] + "</a>"; }).join("") + '</nav><div class="hdr-act"><a class="rbtn rb-res" href="#/results" aria-label="मेरे रिज़ल्ट" title="मेरे रिज़ल्ट">' + ic("chart") + '<span>मेरे रिज़ल्ट</span></a><div id="userBox"></div></div></div></header>' +
      '<aside class="drawer" id="drawer"><div class="dr-head">' + logo + '<button class="iconbtn" id="drClose" aria-label="बंद करें">' + ic("x") + '</button></div><div id="drawerUser" class="dr-user"></div><nav>' +
      [["home", "home", "होम", "#/"], ["exams", "keyboard", "Exam Select", "#/exams"], ["daily", "zap", "Live Typing", "#/daily"], ["study", "book", "Study Material", "#/study"], ["results", "chart", "मेरे रिज़ल्ट", "#/results"], ["courses", "award", "Pricing", "#/courses"]].concat(more).map(function (l) { return '<a href="' + l[3] + '" data-nav="' + l[0] + '">' + ic(l[1]) + "<span>" + l[2] + "</span>" + ic("chev", "ch") + "</a>"; }).join("") + '</nav></aside><div class="scrim" id="scrim"></div>' +
      '<main id="app"></main>' +
      '<footer class="s-ftr"><svg class="s-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v30H0z"/></svg><div class="s-ftr-body"><div class="wrap s-ftr-in"><div class="s-fbrand">' + mascot("sm") + "<div>" + brandMark(b) + '<p>सरकारी परीक्षाओं की हिंदी और English टाइपिंग, रोज़ थोड़ा-थोड़ा।</p>' + socialRow() + '<p class="s-fct"><a href="tel:+917880777471">' + ic("phone") + ' 7880777471</a><a href="mailto:jobalert316@gmail.com">' + ic("mail") + ' jobalert316@gmail.com</a></p></div></div><div><h4>टाइपिंग</h4><a href="#/exams">Exam Select</a><a href="#/study">Study Material</a><a href="#/results">मेरे रिज़ल्ट</a><a href="#/daily">Live Typing</a><a href="#/learn">टाइपिंग सीखें</a></div><div><h4>और</h4><a href="#/books">किताबें</a><a href="#/mocks">मॉक टेस्ट</a><a href="#/leaderboard">Leaderboard</a><a href="#/jobs">जॉब अलर्ट</a><a href="#/courses">Pricing</a></div><div><h4>मदद</h4><a href="#/about">हमारे बारे में</a><a href="#/faq">FAQ</a><a href="#/contact">संपर्क</a><a href="#/admin">Admin</a></div></div><div class="wrap s-ftr-bot">© ' + new Date().getFullYear() + " " + esc(b.name || "JobAlertTyping") + " · डेमो वेबसाइट</div></div></footer>" +
      '<nav class="bnav">' + [["home", "home", "Home", "#/"], ["exams", "grid", "Exam Select", "#/exams"], ["study", "book", "Study Material", "#/study"], ["mocks", "clip", "Mock Test", "#/mocks"], ["dashboard", "user", "Profile", "#/dashboard"]].map(function (l) { return '<a href="' + l[3] + '" data-nav="' + l[0] + '">' + ic(l[1]) + "<span>" + l[2] + "</span></a>"; }).join("") + "</nav>" + '<a class="side-res" href="#/results" data-nav="results">' + ic("chart") + "<span>मेरे रिज़ल्ट</span></a>";
    $app = $("app");
    function close() { document.body.classList.remove("menu-open"); }
    $("menuBtn").onclick = function () { document.body.classList.add("menu-open"); };
    $("drClose").onclick = close; $("scrim").onclick = close;
    document.documentElement.setAttribute("data-theme", "light");
    ["result", "mockresult"].forEach(function (k) {
      var orig = VIEWS[k]; if (!orig) return;
      VIEWS[k] = function () { var r = orig.apply(null, arguments); var m = $app.querySelector(".res-main"); if (m && !m.querySelector(".mascot")) m.insertAdjacentHTML("beforeend", mascot("res", true)); return r; };
    });
  }


  var AAYOG = [
    { id: "upsssc", short: "UPSSSC", name: "उ.प्र. अधीनस्थ सेवा चयन आयोग", ini: "UP", tint: "sky", posts: [["upsssc", "कनिष्ठ सहायक / लिपिक"], ["deo", "कंप्यूटर व डेटा एंट्री ऑपरेटर"]] },
    { id: "court", short: "High Court", name: "हाई कोर्ट व सिविल कोर्ट", ini: "HC", tint: "peach", posts: [["highcourt", "RO/ARO, कनिष्ठ लिपिक, कोर्ट क्लर्क"]] },
    { id: "ssc", short: "SSC", name: "कर्मचारी चयन आयोग", ini: "SSC", tint: "mint", posts: [["ssc", "CHSL / CGL स्किल टेस्ट (DEST)"], ["deo", "CHSL DEO स्पीड टेस्ट"]] },
    { id: "police", short: "UP Police", name: "पुलिस भर्ती एवं प्रोन्नति बोर्ड", ini: "UPP", tint: "butter", posts: [["police", "लिपिक / ASI (लिपिक)"]] },
    { id: "cpct", short: "CPCT", name: "कंप्यूटर दक्षता प्रमाणन टेस्ट", ini: "CP", tint: "lav", posts: [["cpct", "CPCT टाइपिंग"]] },
    { id: "long", short: "Long Passage", name: "20 मिनट के बड़े पैसेज वाले टेस्ट", ini: "20", tint: "rose", posts: [["endurance", "लंबा पैसेज टेस्ट"]] }
  ];
  function aayog(id) { return AAYOG.filter(function (a) { return a.id === id; })[0]; }
  function aTests(a) { var ids = a.posts.map(function (p) { return p[0]; }); return visibleTests().filter(function (t) { return ids.indexOf(t.exam) >= 0; }); }
  function aCard(a) {
    var ts = aTests(a), lays = {}; ts.forEach(function (t) { lays[t.layout] = 1; });
    return '<a class="xc ac t-' + a.tint + '" href="#/aayog/' + a.id + '"><div class="xc-top"><span class="ac-ini">' + a.ini + '</span><small>' + a.posts.length + " परीक्षा" + (a.posts.length > 1 ? "एँ" : "") + '</small></div><b>' + esc(a.short) + '</b><p>' + esc(a.name) + '</p><div class="xc-k"><span>📄 ' + ts.length + ' टेस्ट</span>' + ["kruti", "inscript", "en"].filter(function (l) { return lays[l]; }).map(function (l) { return "<span>" + LAYOUT[l] + "</span>"; }).join("") + '</div><span class="xc-go">खोलें ' + ic("arrow") + "</span></a>";
  }
  function aGrid(skip) { return '<div class="agrid">' + AAYOG.filter(function (a) { return a.id !== skip; }).map(aCard).join("") + "</div>"; }

  function sHome() {
    var daily = dailyTest(), n = visibleTests().length, b = C.brand || {};
    var steps = [["aqua", "grid", "Exam Select करें", "UPSSSC, हाई कोर्ट, SSC, पुलिस, जो भी आपका हो।"], ["blush", "pen", "आराम से टाइप करें", "उसी परीक्षा का समय, नियम और लंबा पैसेज।"], ["lime", "chart", "सबमिट करते ही रिज़ल्ट", "Gross, Net, पूरी-आधी गलती और रैंक।"]];
    var feats = [["butter", "हिंदी कृतिदेव", "Remington लेआउट"], ["sky", "हिंदी मंगल", "Inscript लेआउट"], ["peach", "English", "capital, विराम चिह्न तक जाँच"], ["mint", "रोज़ Live", "सबके लिए एक पैसेज"]];
    var dp = daily ? passage(daily.pid) : null;
    var live = daily ? '<section class="wrap s-live-wrap"><a class="s-live" href="#/daily"><span class="lv-pill"><i class="dot"></i> LIVE</span><span class="lv-txt"><b>आज का Live Typing पैसेज</b><small>' + esc(dp ? dp.title : daily.title) + " · " + LAYOUT[daily.layout] + " · " + daily.min + ' मिनट · सबके लिए एक ही पैसेज</small></span><span class="lv-go">अभी टाइप करें ' + ic("arrow") + "</span></a></section>" : "";
    var srch = '<form class="s-search" id="hsf" role="search"><span class="ss-ic">' + ic("search") + '</span><input id="hsq" placeholder="टेस्ट खोजें, जैसे UPSSSC, कोर्ट, SSC, मंगल" aria-label="टेस्ट खोजें"><button class="btn s-main">खोजें</button></form>';
    html(live + '<section class="s-hero"><div class="wrap s-hero-in"><div class="s-hero-txt"><span class="s-hi">👋 नमस्ते! मैं Keyu हूँ, आपका टाइपिंग साथी</span><h1>टाइपिंग की पक्की तैयारी, <span class="hl">असली परीक्षा</span> जैसी</h1><p>' + esc(b.name || "JobAlertTyping") + ' पर हिंदी (कृतिदेव, मंगल) और English के ' + n + ' परीक्षा-आधारित टेस्ट हैं। अपना आयोग चुनिए, टाइप कीजिए और सबमिट करते ही रिज़ल्ट देखिए।</p>' +
      '<div class="s-cta"><a class="btn s-main lg" href="#/exams">टेस्ट शुरू करें ' + ic("arrow") + '</a><a class="btn s-soft lg" href="#/practice/en/2">2 मिनट का डेमो</a></div>' + srch +
      '<div class="s-chips"><a href="#/exams/kruti" class="c-butter">कृतिदेव</a><a href="#/exams/inscript" class="c-mint">मंगल</a><a href="#/exams/en" class="c-peach">English</a></div></div>' +
      '<div class="s-hero-art"><div class="s-blob"></div>' + KEYCAPS + mascot("big", true) + '<div class="s-bubble">चलो, आज 10 मिनट!</div></div></div>' +
      '<div class="wrap s-stats"><div><b>' + n + '</b><span>टाइपिंग टेस्ट</span></div><div><b>' + AAYOG.length + '</b><span>Exam</span></div><div><b>20</b><span>मिनट तक के लंबे पैसेज</span></div><div><b>रोज़</b><span>नया Live पैसेज</span></div></div></section>' +
      '<section class="wrap s-sec"><div class="s-head2"><div><h2>Exam Select करें</h2><p>हर कार्ड में उस आयोग की सारी परीक्षाएँ और टेस्ट हैं।</p></div><a class="s-more" href="#/exams">सभी ' + n + ' टेस्ट ' + ic("arrow") + "</a></div>" + aGrid() + "</section>" +
      '<section class="wrap s-sec"><div class="s-steps">' + steps.map(function (s, i) { return '<div class="s-step t-' + s[0] + '"><i>' + (i + 1) + "</i>" + ic(s[1]) + "<b>" + s[2] + "</b><p>" + s[3] + "</p></div>"; }).join("") + "</div></section>" +
      '<section class="wrap s-sec"><div class="s-board card"><div class="s-board-h"><div><h2>🏁 स्पीड बोर्ड</h2><p>छात्रों के हाल के टेस्ट: Gross और Net speed।</p></div><a class="btn s-soft" href="#/leaderboard">पूरा Leaderboard ' + ic("arrow") + '</a></div><div id="rtHome"></div></div></section>' +
      '<section class="wrap s-sec"><div class="s-feats">' + feats.map(function (f) { return '<div class="s-feat t-' + f[0] + '"><b>' + f[1] + "</b><span>" + f[2] + "</span></div>"; }).join("") + "</div></section>" +
      '<section class="wrap s-sec"><div class="s-tiles"><a class="s-tile t-peach" href="#/leaderboard">' + ic("trophy") + '<b>Leaderboard</b><p>टॉप टाइपिस्ट और All India Rank</p></a><a class="s-tile t-mint" href="#/mocks">' + ic("clip") + '<b>मॉक टेस्ट</b><p>Job Alert की फ़्री टेस्ट सीरीज़</p></a><a class="s-tile t-butter" href="#/learn">' + ic("book") + "<b>टाइपिंग सीखें</b><p>होम रो से वाक्य तक, स्क्रीन कीबोर्ड के साथ</p></a></div></section>" + bookStrip() + joinBlock(), true);
    bindTable($("rtHome"), resultRows(), 5);
    runStrip($("bmq"));
    $("hsf").onsubmit = function (ev) { ev.preventDefault(); var q = $("hsq").value.trim(); location.hash = "#/exams/" + encodeURIComponent(q || ""); };
  }
  function sExams(pre) {
    var all = visibleTests();
    function hay(t) { var ex = exam(t.exam), ay = AAYOG.filter(function (a) { return a.posts.some(function (p) { return p[0] === t.exam; }); }); return (ex.name + " " + ex.en + " " + t.title + " " + LAYOUT[t.layout] + " " + (LAYOUT_FULL[t.layout] || "") + " " + ({ kruti: "kruti krutidev remington hindi हिंदी", inscript: "mangal inscript unicode hindi हिंदी", en: "english अंग्रेज़ी" })[t.layout] + " " + ay.map(function (a) { return a.short + " " + a.name + " " + a.posts.map(function (p) { return p[1]; }).join(" "); }).join(" ")).toLowerCase(); }
    html('<div class="s-pagehead">' + mascot("tiny") + '<h1>Exam Select करें</h1><p>ऊपर टेस्ट खोजिए, या अपनी परीक्षा का कार्ड खोलिए।</p></div>' +
      '<div class="s-filter card s-filter-top"><span class="ss-ic">' + ic("search") + '</span><input id="q" placeholder="टेस्ट खोजें, जैसे UPSSSC, कोर्ट, SSC, मंगल, Banking" aria-label="टेस्ट खोजें"><select id="fl"><option value="">सभी भाषा / लेआउट</option><option value="kruti">हिंदी कृतिदेव</option><option value="inscript">हिंदी मंगल</option><option value="en">English</option></select></div><p class="muted small" id="cnt"></p><div class="xgrid" id="xg"></div>' +
      '<h2 class="s-h3" id="ayh">Exam Select</h2>' + aGrid());
    function draw() {
      var q = $("q").value.trim().toLowerCase(), l = $("fl").value;
      if (!q && !l) { $("cnt").textContent = ""; $("xg").innerHTML = ""; return; }
      var words = q.split(/\s+/).filter(Boolean);
      var list = all.filter(function (t) { var h = hay(t).split(/[\s\/·:(),.-]+/); return (!l || t.layout === l) && words.every(function (w) { return h.some(function (x) { return x.indexOf(w) === 0; }); }); });
      $("cnt").textContent = list.length + " टेस्ट मिले";
      $("xg").innerHTML = list.map(testCard).join("") || '<div class="empty">कोई टेस्ट नहीं मिला। दूसरा शब्द लिखकर देखिए।</div>';
    }
    ["q", "fl"].forEach(function (id) { $(id).addEventListener("input", draw); });
    if (pre && /^(kruti|inscript|en)$/.test(pre)) $("fl").value = pre; else if (pre) $("q").value = pre;
    draw();
  }
  VIEWS.aayog = function (id) {
    var a = aayog(id); if (!a) return sExams();
    var lay = "";
    function body() {
      return a.posts.map(function (p, i) {
        var e = exam(p[0]), ts = visibleTests().filter(function (t) { return t.exam === p[0] && (!lay || t.layout === lay); });
        return '<section class="ay-post"><div class="ay-ph"><span class="ay-num">' + (i + 1) + '</span><div><b>' + esc(p[1]) + "</b><small>" + esc(e.name) + " · लक्ष्य हिंदी " + e.target.hi + " / English " + e.target.en + " WPM · " + e.min + ' मिनट</small></div><span class="ay-c">' + ts.length + ' टेस्ट</span></div><div class="xgrid">' + (ts.map(testCard).join("") || '<div class="empty">इस लेआउट में टेस्ट नहीं है।</div>') + "</div></section>";
      }).join("");
    }
    html('<div class="ay-crumb"><a href="#/">होम</a> / <a href="#/exams">Exam Select</a> / ' + esc(a.short) + '</div><div class="ay-head t-' + a.tint + '"><span class="ac-ini lg">' + a.ini + '</span><div><h1>' + esc(a.short) + "</h1><p>" + esc(a.name) + " · " + a.posts.length + " परीक्षा" + (a.posts.length > 1 ? "एँ" : "") + " · " + aTests(a).length + ' टेस्ट</p></div>' + mascot("tiny ay-m", true) + '</div><div class="seg ay-seg" id="ayl"><button data-l="" class="on">सभी</button><button data-l="kruti">कृतिदेव</button><button data-l="inscript">मंगल</button><button data-l="en">English</button></div><div id="ayb">' + body() + '</div><h2 class="s-h3">दूसरे Exam</h2>' + aGrid(a.id));
    [].forEach.call(document.querySelectorAll("#ayl button"), function (b) { b.onclick = function () { lay = this.getAttribute("data-l"); [].forEach.call(document.querySelectorAll("#ayl button"), function (x) { x.classList.toggle("on", x === b); }); $("ayb").innerHTML = body(); }; });
  };
  VIEWS.results = function () {
    var u = user();
    var mine = attempts().filter(function (a) { return u ? a.user === u.id : !a.user && !a.sample; });
    var mm = C.simple ? [] : mockAttempts().filter(function (a) { return u ? a.user === u.id : !a.user && !a.sample; });
    function dt(s) { return new Date(s).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }); }
    var rows = mine.map(function (a) { var e = exam(a.exam); return '<a class="mr" href="#/result/' + a.id + '"><span class="tgl tgl-' + a.layout + '">' + LAYOUT[a.layout] + '</span><div><b>' + esc(e ? e.name : a.title) + (a.sample ? ' <i class="smp-t">नमूना</i>' : "") + "</b><small>" + dt(a.at) + " · " + a.min + ' मिनट</small></div><span class="mr-n"><small>Net</small>' + n2(a.net) + '</span><span class="mr-n mr-acc"><small>Accuracy</small>' + n2(a.acc) + "%</span>" + ic("chev") + "</a>"; }).join("");
    var mrows = mm.map(function (a) { return '<a class="mr" href="#/mockresult/' + a.id + '"><span class="tgl tgl-en">मॉक</span><div><b>' + esc(a.title) + (a.sample ? ' <i class="smp-t">नमूना</i>' : "") + "</b><small>" + dt(a.at) + '</small></div><span class="mr-n"><small>Score</small>' + n2(a.score) + "/" + a.max + "</span>" + ic("chev") + "</a>"; }).join("");
    html('<div class="s-pagehead">' + mascot("tiny") + '<h1>मेरे रिज़ल्ट</h1><p>' + (u ? esc(u.name) + " के" : "इस ब्राउज़र में दिए गए") + ' टेस्ट। किसी पर क्लिक करके पूरा रिज़ल्ट फिर से खोलिए।</p></div>' +
      '<div class="card mr-box"><h3>' + ic("keyboard") + " टाइपिंग टेस्ट <small>" + mine.length + "</small></h3>" + (rows || '<div class="empty">अभी कोई टेस्ट नहीं दिया। <a href="#/exams">टेस्ट शुरू करें</a></div>') + "</div>" +
      (mrows ? '<div class="card mr-box"><h3>' + ic("clip") + " मॉक टेस्ट <small>" + mm.length + "</small></h3>" + mrows + "</div>" : "") +
      demoNote("डेमो: रिज़ल्ट सिर्फ़ इसी ब्राउज़र में सेव होते हैं। असली साइट में login करके किसी भी फ़ोन से दिखेंगे।"));
  };


  var BH = "https://www.bookhaat.com/", BHI = BH + "cdn/shop/files/";
  var BOOKS = [
    ["UP Super TET 2026 | UP Sahayak Adhyapak Prathmik Star (Class 1-5) 12 Practice Sets Book | Job Alert", 135, "up-super-tet-2026-up-sahayak-adhyapak-prathmik-star-class-1-5-12-practice-sets-book-job-alert", "JAFront.jpg?v=1791361074", "UP Super TET · 12 प्रैक्टिस सेट"],
    ["The Complete Computer Concept & Information Technology (Concept + One Liner) | Job Alert | 1st Edition 2026-27", 285, "the-complete-computer-concept-information-technology-concept-one-liner-job-alert-1st-edition-2026-27", "img4.jpg?v=1782977475", "Computer Concept & IT"],
    ["Job Alert Uttar Pradesh Samanya Gyan (UP Special) + The Complete Computer Concept & Information Technology Combo Book | UPSSSC, UP Police, RO/ARO, Lekhpal Exam Preparation", 599, "job-alert-uttar-pradesh-samanya-gyan-up-special-computer-concept-information-technology-combo-book", "BlueandWhiteModernProfessionalSoftwareDevelopmentServicesInstagramPost.png?v=1783363772", "UP सामान्य ज्ञान + Computer कॉम्बो"],
    ["Uttar Pradesh Samanya Gyan Subjective Book by Job Alert | Third Edition", 325, "uttar-pradesh-samanya-gyan-subjective-book-by-job-alert-third-edition", "upspecialSubjectiveJobAlertbooksample_page-000116_c0a8ab6d-ef8b-4994-a24a-9208035aa381.jpg?v=1782975107", "UP सामान्य ज्ञान Subjective"],
    ["Job Alert Uttar Pradesh Vastu Nishth Prashn Sangrah + The Complete Computer Concept & Information Technology Combo Book | UPSSSC, UP Police, RO/ARO, UPPSC Exam Preparation", 549, "job-alert-uttar-pradesh-vastu-nishth-prashn-sangrah-the-complete-computer-concept-information-technology-combo-book", "BlueandWhiteModernProfessionalSoftwareDevelopmentServicesInstagramPost_1.png?v=1783364888", "UP वस्तुनिष्ठ प्रश्न संग्रह + Computer"],
    ["Uttar Pradesh Objective (1400+ Adhyaywar Vastunishth Prashn) | Samiksha Shikhar | Job Alert", 265, "uttar-pradesh-objective-1400-adhyaywar-vastunishth-prashn-samiksha-shikhar-job-alert", "upspecialobjectivebookJOBALERTsample_page-0002.jpg?v=1782978606", "UP Objective · 1400+ प्रश्न"],
    ["Job Alert UP Special & Computer Combo (Set of 3 Books) 2026-27 | UP GK Subjective + 1400 Objective MCQs + Complete Computer Concept & IT", 826, "job-alert-up-special-and-computer-combo-3-books-set", "BuyBooksOn_848392d6-94b0-438b-b448-c98ec7a50cba.png?v=1789126490", "UP Special + Computer · 3 किताबें"],
    ["Uttar Pradesh Objective (1400+ Adhyaywar Vastunishth Prashn) & Uttar Pradesh Samanya Gyan Subjective Combo Set (3rd Edition) by Job Alert with Aman Sir", 590, "uttar-pradesh-objective-1400-adhyaywar-vastunishth-prashn-uttar-pradesh-samanya-gyan-subjective-combo-set", "Untitleddesign_31.png?v=1787138693", "UP Objective + सामान्य ज्ञान कॉम्बो"]
  ];
  var BK_TINTS = ["sky", "peach", "mint", "butter", "lav", "rose", "aqua", "blush"];
  function bookUrl(b) { return BH + "products/" + b[2]; }
  function bookStrip() {
    function card(b, i, dup) {
      return '<a class="bm-c t-' + BK_TINTS[i % 8] + '" href="' + bookUrl(b) + '" target="_blank" rel="noopener"' + (dup ? ' tabindex="-1" aria-hidden="true"' : "") + '><span class="bm-img"><img src="' + BHI + b[3] + '&width=240" alt="' + (dup ? "" : esc(b[4])) + '" loading="lazy" width="240" height="240" draggable="false"></span><span class="bm-n">' + esc(b[4]) + '</span><span class="bm-row"><b>₹' + b[1] + '</b><span class="bm-go">खरीदें ' + ic("arrow") + "</span></span></a>";
    }
    return '<section class="wrap s-sec s-bks"><div class="s-head2"><div><h2>📚 Job Alert की किताबें</h2><p>UPSSSC, UP Police, RO/ARO और कंप्यूटर की तैयारी के लिए। Book Haat पर मिलती हैं।</p></div><a class="s-more" href="#/books">सभी किताबें ' + ic("arrow") + '</a></div>' +
      '<div class="bm" id="bmq" aria-label="Job Alert की किताबें"><div class="bm-track">' + BOOKS.map(function (b, i) { return card(b, i); }).join("") + '<span class="bm-dup">' + BOOKS.map(function (b, i) { return card(b, i, true); }).join("") + "</span></div></div></section>";
  }
  function runStrip(el) {
    if (!el) return;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.classList.add("bm-still"); return; }
    var pos = 0, last = 0, hold = 0, hover = false, SPEED = 32;
    function half() { var d = el.querySelector(".bm-dup"); return d ? d.offsetLeft - el.querySelector(".bm-track").offsetLeft : 0; }
    function stop() { hold = Date.now() + 2500; }
    el.addEventListener("mouseenter", function () { hover = true; });
    el.addEventListener("mouseleave", function () { hover = false; });
    ["touchstart", "pointerdown", "wheel", "focusin"].forEach(function (e) { el.addEventListener(e, stop, { passive: true }); });
    el.addEventListener("touchend", stop, { passive: true });
    el.addEventListener("scroll", function () { if (hover || Date.now() < hold) pos = el.scrollLeft; }, { passive: true });
    function tick(t) {
      if (!el.isConnected) return;
      var dt = last ? Math.min(t - last, 64) : 0; last = t;
      if (!hover && Date.now() >= hold) {
        var h = half();
        if (h > 0) { pos += SPEED * dt / 1000; if (pos >= h) pos -= h; if (pos < 0) pos += h; el.scrollLeft = pos; }
      } else { var h2 = half(); if (h2 > 0 && el.scrollLeft >= h2) { el.scrollLeft -= h2; } pos = el.scrollLeft; }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var STUDY = [
    ["magazine", "MONTHLY MAGAZINE CURRENT AFFAIRS", "हर महीने की करंट अफेयर्स मैगज़ीन", "cal", "sky"],
    ["pyq", "UPSSSC PREVIOUS YEAR PAPER", "UPSSSC के पिछले वर्षों के प्रश्नपत्र", "file", "mint"],
    ["notes", "SHORT NOTES / ONE LINER", "छोटे नोट्स और वन लाइनर", "pen", "peach"]
  ];
  VIEWS.study = function (id) {
    var f = STUDY.filter(function (x) { return x[0] === id; })[0];
    if (f) {
      html('<div class="ay-crumb"><a href="#/">होम</a> / <a href="#/study">Study Material</a> / ' + esc(f[1]) + '</div><div class="ay-head t-' + f[4] + '"><span class="ac-ini lg">' + ic(f[3]) + '</span><div><h1>' + esc(f[1]) + "</h1><p>" + esc(f[2]) + '</p></div></div><div class="empty st-empty">' + ic("file") + '<p>इस फ़ोल्डर में फ़ाइलें जल्द ही जोड़ी जाएँगी।</p><a class="btn s-soft" href="#/study">' + "सभी फ़ोल्डर</a></div>");
      return;
    }
    html('<div class="s-pagehead">' + mascot("tiny") + '<h1>Study Material</h1><p>करंट अफेयर्स मैगज़ीन, पिछले वर्षों के पेपर और शॉर्ट नोट्स, सब एक जगह।</p></div><div class="agrid st-grid">' + STUDY.map(function (x) {
      return '<a class="xc ac st-card t-' + x[4] + '" href="#/study/' + x[0] + '"><div class="xc-top"><span class="ac-ini st-ic">' + ic(x[3]) + '</span><small>फ़ोल्डर</small></div><b>' + esc(x[1]) + "</b><p>" + esc(x[2]) + '</p><span class="xc-go">खोलें ' + ic("arrow") + "</span></a>";
    }).join("") + "</div>");
  };
  VIEWS.books = function () {
    var tints = BK_TINTS;
    html('<div class="s-pagehead">' + mascot("tiny") + '<h1>Job Alert की किताबें</h1><p>UPSSSC, UP Police, RO/ARO, Super TET और कंप्यूटर की तैयारी के लिए। किताब Book Haat से खरीदी जाती है।</p></div>' +
      '<div class="bk-grid">' + BOOKS.map(function (b, i) {
        var url = bookUrl(b);
        return '<div class="bk t-' + tints[i % tints.length] + '"><a class="bk-img" href="' + url + '" target="_blank" rel="noopener"><img src="' + BHI + b[3] + '&width=400" alt="' + esc(b[0]) + '" loading="lazy" width="400" height="400"></a><small class="bk-by">JOB ALERT</small><b class="bk-n" title="' + esc(b[0]) + '">' + esc(b[0]) + '</b><div class="bk-p">₹' + b[1] + '</div><a class="xc-go bk-go" href="' + url + '" target="_blank" rel="noopener">Book Haat पर खरीदें ' + ic("arrow") + "</a></div>";
      }).join("") + "</div>" +
      '<p class="muted small bk-note">दाम Book Haat पर 23 Dec 2026 को देखे गए थे। ऑर्डर और पेमेंट Book Haat की साइट पर होता है।</p>');
  };
  VIEWS.notfound = function () { html('<div class="empty big">' + ic("search") + '<h2>पेज नहीं मिला</h2><a class="btn btn-p" href="#/">होम पर जाएँ</a></div>'); };

  /* ================= init ================= */
  window.JASite = {
    init: function (opts) {
      C = opts || {}; NS = "ja_" + (C.ns || "site");
      if (C.simple) sShell(); else shell();
      window.addEventListener("hashchange", route); route();
    }
  };
})();
