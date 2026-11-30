/* ¿Qué hora es? — 스페인어 시간 표현 학습 사이트 (다인에듀) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.k); toast.k = setTimeout(function () { t.classList.remove("show"); }, 1800); }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("st_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("st_" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------- 숫자 ---------------- */
  var U = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince",
    "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco",
    "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
  var T = { 3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa" };
  var H = { 1: "ciento", 2: "doscientos", 3: "trescientos", 4: "cuatrocientos", 5: "quinientos", 6: "seiscientos", 7: "setecientos", 8: "ochocientos", 9: "novecientos" };
  function n99(n) { if (n < 30) return U[n]; var t = Math.floor(n / 10), u = n % 10; return T[t] + (u ? " y " + U[u] : ""); }
  function n999(n) { if (n === 100) return "cien"; if (n < 100) return n99(n); var h = Math.floor(n / 100), r = n % 100; return H[h] + (r ? " " + n99(r) : ""); }
  function num(n) {
    if (n < 1000) return n999(n);
    var th = Math.floor(n / 1000), r = n % 1000;
    return (th === 1 ? "mil" : n999(th) + " mil") + (r ? " " + n999(r) : "");
  }
  function hourWord(h12) { return h12 === 1 ? "una" : num(h12); }
  function minWord(m) { return m === 21 ? "veintiuno" : num(m); }

  /* ---------------- 시각 → 문장 ---------------- */
  function periodOf(h24, m) {
    if (h24 === 12 && m === 0) return { es: "del mediodía", ko: "낮" };
    if (h24 === 0 && m === 0) return { es: "de la noche", ko: "밤" };
    if (h24 >= 1 && h24 <= 5) return { es: "de la madrugada", ko: "새벽" };
    if (h24 >= 6 && h24 <= 11) return { es: "de la mañana", ko: "오전" };
    if (h24 === 12) return { es: "del mediodía", ko: "낮" };
    if (h24 >= 13 && h24 <= 19) return { es: "de la tarde", ko: "오후" };
    return { es: "de la noche", ko: "밤" };
  }
  function h12of(h) { h = ((h % 24) + 24) % 24; return h % 12 === 0 ? 12 : h % 12; }
  /* 핵심 문장 조각 */
  function parts(h24, m) {
    var ref = m > 30 ? h24 + 1 : h24, r12 = h12of(ref), mp = null;
    if (m === 0) mp = { es: "en punto", ko: "정각" };
    else if (m === 15) mp = { es: "y cuarto", ko: "15분(4분의 1) 지나서" };
    else if (m === 30) mp = { es: "y media", ko: "30분(절반) 지나서" };
    else if (m === 45) mp = { es: "menos cuarto", ko: "15분 전" };
    else if (m < 30) mp = { es: "y " + minWord(m), ko: m + "분 지나서" };
    else mp = { es: "menos " + minWord(60 - m), ko: (60 - m) + "분 전" };
    var verb = r12 === 1 ? "Es la" : "Son las";
    return { verb: verb, hour: hourWord(r12), r12: r12, mp: mp, per: periodOf(((h24 % 24) + 24) % 24, m) };
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* full=true → 하루의 때 포함 */
  function phrase(h24, m, full) {
    if (full && m === 0 && h24 === 12) return "Es mediodía.";
    if (full && m === 0 && h24 === 0) return "Es medianoche.";
    var p = parts(h24, m);
    var s = p.verb + " " + p.hour + " " + p.mp.es;
    if (m === 0 && !full) s = p.verb + " " + p.hour + " en punto";
    if (full) s = p.verb + " " + p.hour + (m === 0 ? "" : " " + p.mp.es) + " " + p.per.es;
    return s + ".";
  }
  /* 숫자식(중남미식) */
  function numeric(h24, m) {
    var r12 = h12of(h24);
    var s = (r12 === 1 ? "Es la " : "Son las ") + hourWord(r12) + (m === 0 ? " en punto" : " " + (m < 10 ? "cero " : "") + minWord(m));
    return s + ".";
  }
  /* 24시간제 공식 */
  function official(h24, m) {
    if (h24 === 1) return "La una" + (m === 0 ? " en punto" : " " + (m < 10 ? "cero " : "") + minWord(m)) + ".";
    return "Las " + (h24 === 0 ? "cero" : num(h24)) + (m === 0 ? " horas" : " " + (m < 10 ? "cero " : "") + minWord(m)) + ".";
  }
  /* "~시에" */
  function atPhrase(h24, m) {
    if (m === 0 && h24 === 12) return "a mediodía";
    if (m === 0 && h24 === 0) return "a medianoche";
    var p = parts(h24, m);
    return (p.r12 === 1 ? "a la " : "a las ") + p.hour + (m === 0 ? "" : " " + p.mp.es) + " " + p.per.es;
  }
  function koTime(h24, m) {
    var per = periodOf(h24, m).ko, h = h12of(h24);
    if (h24 === 12 && m === 0) return "낮 12시 (정오)";
    if (h24 === 0 && m === 0) return "밤 12시 (자정)";
    return per + " " + h + "시" + (m ? " " + m + "분" : " 정각");
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------------- 음성 ---------------- */
  var voices = [], voice = null;
  function score(v) {
    var n = (v.name + " " + v.lang).toLowerCase(), s = 0;
    if (/natural|neural|online|premium|enhanced/.test(n)) s += 6;
    if (/google/.test(n)) s += 4;
    if (/es-es/.test(n)) s += 2; if (/es-mx|es-us|es-419/.test(n)) s += 1.5;
    return s;
  }
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = speechSynthesis.getVoices().filter(function (v) { return /^es/i.test(v.lang); }).sort(function (a, b) { return score(b) - score(a); });
    var sel = $("#voiceSel"), saved = store.get("voice", "");
    if (!voices.length) { sel.innerHTML = "<option>스페인어 음성 없음</option>"; return; }
    sel.innerHTML = voices.map(function (v, i) { return "<option value='" + i + "'>" + esc(v.name.replace(/Microsoft |Google /, "")) + " (" + v.lang + ")</option>"; }).join("");
    var idx = Math.max(0, voices.findIndex(function (v) { return v.name === saved; }));
    sel.value = idx; voice = voices[idx];
  }
  function say(text, rate) {
    if (!("speechSynthesis" in window)) { toast("이 브라우저는 음성을 지원하지 않아요"); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : "es-ES"; if (voice) u.voice = voice;
    u.rate = rate || 0.92;
    speechSynthesis.speak(u);
  }
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  $("#voiceSel").addEventListener("change", function () { voice = voices[+this.value]; if (voice) store.set("voice", voice.name); say("Hola. Son las tres y media."); });
  function sayBtn(text) { return "<button class='say' data-say='" + esc(text) + "' title='듣기'>🔊</button>"; }
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-say]"); if (b) say(b.getAttribute("data-say")); });

  /* ---------------- 시계 SVG ---------------- */
  function clockMarkup(big) {
    var s = "<circle class='face' cx='150' cy='150' r='140'/>";
    var zones = [];
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, r1 = i % 5 ? 130 : 122, x1 = 150 + Math.sin(a) * r1, y1 = 150 - Math.cos(a) * r1, x2 = 150 + Math.sin(a) * 136, y2 = 150 - Math.cos(a) * 136;
      s += "<line class='tick" + (i % 5 ? "" : " h") + "' x1='" + x1.toFixed(1) + "' y1='" + y1.toFixed(1) + "' x2='" + x2.toFixed(1) + "' y2='" + y2.toFixed(1) + "'/>";
    }
    for (var h = 1; h <= 12; h++) { var b = h * 30 * Math.PI / 180; s += "<text class='num' x='" + (150 + Math.sin(b) * 104).toFixed(1) + "' y='" + (150 - Math.cos(b) * 104).toFixed(1) + "'>" + h + "</text>"; }
    if (big) {
      s = s.replace("/>", "/><path class='zone' fill='#0f6cbd' d='M150 150 L150 12 A138 138 0 0 1 150 288 Z'/><path class='zone' fill='#c50f1f' d='M150 150 L150 288 A138 138 0 0 1 150 12 Z'/>");
      s += "<text x='205' y='225' font-size='13' fill='#0f6cbd' font-weight='700' text-anchor='middle'>y</text><text x='95' y='225' font-size='13' fill='#c50f1f' font-weight='700' text-anchor='middle'>menos</text>";
    }
    s += "<line class='hh' id='" + (big ? "hh" : "") + "' x1='150' y1='150' x2='150' y2='80'/><line class='mh' id='" + (big ? "mh" : "") + "' x1='150' y1='150' x2='150' y2='40'/><circle class='hub' cx='150' cy='150' r='8'/>";
    return s;
  }
  function setHands(svg, h24, m) {
    var hh = svg.querySelector(".hh"), mh = svg.querySelector(".mh");
    var ha = ((h24 % 12) + m / 60) * 30, ma = m * 6;
    hh.setAttribute("transform", "rotate(" + ha + " 150 150)");
    mh.setAttribute("transform", "rotate(" + ma + " 150 150)");
  }
  function miniClock(h24, m, size) {
    return "<svg class='clock' viewBox='0 0 300 300' style='width:" + size + "px;height:" + size + "px'>" + clockMarkup(false).replace(/ id=''/g, "") + "</svg>";
  }

  /* ---------------- ① 메인 시계 ---------------- */
  var t = 15 * 60 + 15; /* 하루 중 분 */
  var clock = $("#clock");
  clock.innerHTML = clockMarkup(true);
  function render() {
    t = ((t % 1440) + 1440) % 1440;
    var h = Math.floor(t / 60), m = t % 60;
    setHands(clock, h, m);
    $("#digital").textContent = pad(h) + ":" + pad(m);
    $("#phrase").textContent = phrase(h, m, true);
    var alts = [];
    if (m > 30) alts.push("숫자식(중남미): <span class='es'>" + esc(numeric(h, m)) + "</span>");
    alts.push("24시간제(공식 안내): <span class='es'>" + esc(official(h, m)) + "</span>");
    $("#alt").innerHTML = alts.join("<br>");
    $("#kor").textContent = "= " + koTime(h, m) + (m > 30 ? " · " + h12of(h + 1) + "시 " + (60 - m) + "분 전" : "");
    var p = parts(h, m), chips = [];
    if ((m === 0 && (h === 12 || h === 0))) chips.push("<span><b>Es " + (h ? "mediodía" : "medianoche") + "</b> = " + (h ? "정오" : "자정") + "</span>");
    else {
      chips.push("<span><b>" + p.verb + "</b> = " + (p.r12 === 1 ? "단수(1시)" : "복수(2~12시)") + "</span>");
      chips.push("<span><b>" + p.hour + "</b> = " + p.r12 + "시" + (m > 30 ? " (다음 시)" : "") + "</span>");
      if (m) chips.push("<span><b>" + p.mp.es + "</b> = " + p.mp.ko + "</span>");
      chips.push("<span><b>" + p.per.es + "</b> = " + p.per.ko + "</span>");
    }
    $("#breakdown").innerHTML = chips.join("");
    $$("#h24pill button").forEach(function (b) { b.classList.toggle("on", +b.dataset.v === (h >= 12 ? 1 : 0)); });
  }
  render();
  $("#sayBtn").onclick = function () { var h = Math.floor(t / 60), m = t % 60; say(phrase(h, m, true)); };
  $("#slowBtn").onclick = function () { var h = Math.floor(t / 60), m = t % 60; say(phrase(h, m, true), 0.6); };
  $$("[data-step]").forEach(function (b) { b.onclick = function () { t += +b.dataset.step; render(); }; });
  $("#randBtn").onclick = function () { t = Math.floor(Math.random() * 288) * 5; render(); say(phrase(Math.floor(t / 60), t % 60, true)); };
  $("#nowBtn").onclick = function () { var d = new Date(); t = d.getHours() * 60 + d.getMinutes(); render(); };
  $$("#h24pill button").forEach(function (b) { b.onclick = function () { var pm = +b.dataset.v, h = Math.floor(t / 60); if (pm && h < 12) t += 720; if (!pm && h >= 12) t -= 720; render(); }; });

  /* 바늘 끌기 */
  var drag = null;
  function angleOf(e) {
    var r = clock.getBoundingClientRect(), p = e.touches ? e.touches[0] : e;
    var x = p.clientX - r.left - r.width / 2, y = p.clientY - r.top - r.height / 2;
    var a = Math.atan2(x, -y) * 180 / Math.PI; return (a + 360) % 360;
  }
  function start(e) {
    var tg = e.target; if (!tg.classList || !(tg.classList.contains("hh") || tg.classList.contains("mh") || tg.classList.contains("face") || tg.classList.contains("zone"))) return;
    drag = tg.classList.contains("hh") ? "h" : "m"; e.preventDefault(); move(e);
  }
  function move(e) {
    if (!drag) return; e.preventDefault();
    var a = angleOf(e), h = Math.floor(t / 60), m = t % 60;
    if (drag === "m") {
      var nm = Math.round(a / 6) % 60;
      if (m > 45 && nm < 15) h++; else if (m < 15 && nm > 45) h--;
      t = h * 60 + nm;
    } else {
      var pm = h >= 12, nh = Math.floor(a / 30) % 12;
      t = (nh + (pm ? 12 : 0)) * 60 + m;
    }
    render();
  }
  function end() { if (drag) { drag = null; } }
  clock.addEventListener("mousedown", start); window.addEventListener("mousemove", move); window.addEventListener("mouseup", end);
  clock.addEventListener("touchstart", start, { passive: false }); window.addEventListener("touchmove", move, { passive: false }); window.addEventListener("touchend", end);

  /* 히어로: 지금 시각 */
  function tickNow() { var d = new Date(), h = d.getHours(), m = d.getMinutes(); $("#nowDigital").textContent = pad(h) + ":" + pad(m); $("#nowPhrase").textContent = phrase(h, m, true); }
  tickNow(); setInterval(tickNow, 15000);
  $("#nowSay").onclick = function () { var d = new Date(); say(phrase(d.getHours(), d.getMinutes(), true)); };

  /* ---------------- ② 규칙 표 ---------------- */
  function row(digital, es, ko) { return "<tr><td style='width:62px;font-weight:700'>" + digital + "</td><td><span class='es'>" + esc(es) + "</span><div class='ko'>" + esc(ko) + "</div></td><td style='width:44px'>" + sayBtn(es) + "</td></tr>"; }
  $("#ruleA").innerHTML = [[1, 0], [2, 0], [5, 0], [12, 0]].map(function (x) { return row(x[0] + ":00", phrase(x[0], 0, false), x[0] === 1 ? "1시만 단수 Es la una" : "2시부터는 Son las"); }).join("");
  $("#ruleB").innerHTML = [[3, 5, "5분 지나서"], [3, 15, "y cuarto = 15분"], [3, 30, "y media = 30분"], [3, 40, "4시 20분 전"], [3, 45, "menos cuarto = 15분 전"], [12, 55, "1시 5분 전 → Es la una"]].map(function (x) { return row(x[0] + ":" + pad(x[1]), phrase(x[0], x[1], false), x[2]); }).join("");
  var zonesDef = [["de la madrugada", 0, 6, "#5c4b99", "새벽"], ["de la mañana", 6, 12, "#2f8fd8", "오전"], ["del mediodía", 12, 13, "#e3a21a", "정오 무렵"], ["de la tarde", 13, 20, "#e07a2e", "오후"], ["de la noche", 20, 24, "#1f2d55", "밤"]];
  $("#dayline").innerHTML = zonesDef.map(function (z) { return "<div style='flex:" + (z[2] - z[1]) + ";background:" + z[3] + "' title='" + z[4] + "'>" + (z[2] - z[1] > 2 ? z[0].replace(/^de la |^del /, "") : "") + "</div>"; }).join("");
  $("#ruleC").innerHTML = [[7, 30, "오전 7시 반"], [12, 0, "낮 12시 = 정오"], [16, 15, "오후 4시 15분"], [21, 0, "밤 9시"], [3, 0, "새벽 3시"], [0, 0, "밤 12시 = 자정"]].map(function (x) { return row(pad(x[0]) + ":" + pad(x[1]), phrase(x[0], x[1], true), x[2]); }).join("");
  $("#ruleD").innerHTML = [
    ["?", "¿Qué hora es?", "몇 시예요? (스페인)"], ["?", "¿Qué horas son?", "몇 시예요? (중남미 일부)"], ["?", "¿Tienes hora?", "지금 몇 시인지 아세요? (친구에게)"],
    ["?", "¿A qué hora empieza la clase?", "수업은 몇 시에 시작해요?"], ["9:00", "La clase empieza a las nueve.", "a las + 시각 = ~시에"], ["1:30", "Comemos a la una y media.", "1시는 a la una"]
  ].map(function (x) { return row(x[0], x[1], x[2]); }).join("");
  $("#ruleE").innerHTML = [[15, 45], [20, 5], [0, 30], [13, 0]].map(function (x) { return row(pad(x[0]) + ":" + pad(x[1]), official(x[0], x[1]), "= " + koTime(x[0], x[1])); }).join("");

  /* ---------------- ③ 하루 일과 ---------------- */
  var ACTS = [
    { k: "levantarse", ko: "일어나다", t: [7, 0], f: { yo: "Me levanto", ella: "Se levanta", nosotros: "Nos levantamos" } },
    { k: "ducharse", ko: "샤워하다", t: [7, 15], f: { yo: "Me ducho", ella: "Se ducha", nosotros: "Nos duchamos" } },
    { k: "desayunar", ko: "아침을 먹다", t: [7, 40], f: { yo: "Desayuno", ella: "Desayuna", nosotros: "Desayunamos" } },
    { k: "salir de casa", ko: "집에서 나가다", t: [8, 5], f: { yo: "Salgo de casa", ella: "Sale de casa", nosotros: "Salimos de casa" } },
    { k: "llegar al colegio", ko: "학교에 도착하다", t: [8, 30], f: { yo: "Llego al colegio", ella: "Llega al colegio", nosotros: "Llegamos al colegio" } },
    { k: "comer", ko: "점심을 먹다", t: [12, 30], f: { yo: "Como", ella: "Come", nosotros: "Comemos" } },
    { k: "volver a casa", ko: "집에 돌아가다", t: [16, 0], f: { yo: "Vuelvo a casa", ella: "Vuelve a casa", nosotros: "Volvemos a casa" } },
    { k: "hacer los deberes", ko: "숙제하다", t: [17, 0], f: { yo: "Hago los deberes", ella: "Hace los deberes", nosotros: "Hacemos los deberes" } },
    { k: "cenar", ko: "저녁을 먹다", t: [19, 30], f: { yo: "Ceno", ella: "Cena", nosotros: "Cenamos" } },
    { k: "ver la tele", ko: "TV를 보다", t: [20, 45], f: { yo: "Veo la tele", ella: "Ve la tele", nosotros: "Vemos la tele" } },
    { k: "acostarse", ko: "잠자리에 들다", t: [22, 45], f: { yo: "Me acuesto", ella: "Se acuesta", nosotros: "Nos acostamos" } }
  ];
  var EXTRA = [
    { k: "empezar a trabajar", ko: "일을 시작하다", yo: "Empiezo a trabajar" }, { k: "hacer ejercicio", ko: "운동하다", yo: "Hago ejercicio" },
    { k: "estudiar español", ko: "스페인어를 공부하다", yo: "Estudio español" }, { k: "leer", ko: "책을 읽다", yo: "Leo" }, { k: "pasear al perro", ko: "개를 산책시키다", yo: "Paseo al perro" }
  ];
  var person = "yo";
  function renderRoutine() {
    $("#routine").innerHTML = ACTS.map(function (a) {
      var s = a.f[person] + " " + atPhrase(a.t[0], a.t[1]) + ".";
      return "<div class='r'><span class='tm'>" + pad(a.t[0]) + ":" + pad(a.t[1]) + "</span><div><span class='es'>" + esc(s) + "</span><div class='ko'>" + esc(a.k) + " · " + esc(a.ko) + "</div></div>" + sayBtn(s) + "</div>";
    }).join("");
  }
  renderRoutine();
  $$("#routinePill button").forEach(function (b) { b.onclick = function () { $$("#routinePill button").forEach(function (x) { x.classList.toggle("on", x === b); }); person = b.dataset.p; renderRoutine(); }; });
  var myOpts = ACTS.map(function (a) { return { k: a.k, ko: a.ko, yo: a.f.yo }; }).concat(EXTRA);
  $("#myAct").innerHTML = myOpts.map(function (o, i) { return "<option value='" + i + "'>" + esc(o.yo) + " — " + esc(o.ko) + "</option>"; }).join("");
  var myDay = store.get("myday", []);
  function renderMy() {
    myDay.sort(function (a, b) { return a.t - b.t; });
    $("#myList").innerHTML = myDay.length ? myDay.map(function (d, i) { return "<li style='margin:4px 0'><span class='es'>" + esc(d.s) + "</span> " + sayBtn(d.s) + " <button class='btn sm' data-del='" + i + "' style='padding:2px 8px'>✕</button></li>"; }).join("") : "<li class='ko' style='list-style:none;margin-left:-20px'>아직 문장이 없어요. 위에서 추가해 보세요.</li>";
    store.set("myday", myDay);
  }
  renderMy();
  $("#myAdd").onclick = function () {
    var o = myOpts[+$("#myAct").value], v = ($("#myTime").value || "07:00").split(":"), h = +v[0], m = +v[1];
    myDay.push({ t: h * 60 + m, s: o.yo + " " + atPhrase(h, m) + "." }); renderMy();
  };
  $("#myList").addEventListener("click", function (e) { var b = e.target.closest("[data-del]"); if (b) { myDay.splice(+b.dataset.del, 1); renderMy(); } });
  $("#mySay").onclick = function () { if (myDay.length) say(myDay.map(function (d) { return d.s; }).join(" ")); };
  $("#myCopy").onclick = function () { var txt = myDay.map(function (d) { return d.s; }).join(" "); try { navigator.clipboard.writeText(txt).then(function () { toast("복사했어요"); }); } catch (e) { toast("복사할 수 없어요"); } };
  $("#myClear").onclick = function () { myDay = []; renderMy(); };

  /* ---------------- ④ 날짜 ---------------- */
  var DAYS = [["lunes", "월요일"], ["martes", "화요일"], ["miércoles", "수요일"], ["jueves", "목요일"], ["viernes", "금요일"], ["sábado", "토요일"], ["domingo", "일요일"]];
  var MONTHS = [["enero", "1월"], ["febrero", "2월"], ["marzo", "3월"], ["abril", "4월"], ["mayo", "5월"], ["junio", "6월"], ["julio", "7월"], ["agosto", "8월"], ["septiembre", "9월"], ["octubre", "10월"], ["noviembre", "11월"], ["diciembre", "12월"]];
  function wordsHtml(list) { return list.map(function (w) { return "<div class='w'>" + sayBtn(w[0]) + "<div><span class='es'>" + esc(w[0]) + "</span><span class='ko'>" + esc(w[1]) + "</span></div></div>"; }).join(""); }
  $("#wDays").innerHTML = wordsHtml(DAYS);
  $("#wMonths").innerHTML = wordsHtml(MONTHS);
  function dow(d) { return (d.getDay() + 6) % 7; }
  function dateWords(d) {
    var day = d.getDate(), dw = DAYS[dow(d)][0], mo = MONTHS[d.getMonth()][0], y = d.getFullYear();
    var dn = day === 1 ? "primero" : num(day);
    return {
      short: cap(dw) + ", " + day + " de " + mo + " de " + y,
      full: "Es el " + dw + " " + dn + " de " + mo + " de " + num(y) + ".",
      ko: y + "년 " + (d.getMonth() + 1) + "월 " + day + "일 " + DAYS[dow(d)][1],
      chips: [["el " + dw, DAYS[dow(d)][1]], [dn, day + "일"], ["de " + mo, MONTHS[d.getMonth()][1]], ["de " + num(y), y + "년"]]
    };
  }
  var today = new Date(), sel = new Date(today.getFullYear(), today.getMonth(), today.getDate()), view = new Date(sel.getFullYear(), sel.getMonth(), 1);
  function renderCal() {
    $("#calTitle").textContent = cap(MONTHS[view.getMonth()][0]) + " de " + view.getFullYear();
    var html = ["L", "M", "X", "J", "V", "S", "D"].map(function (x) { return "<div class='h'>" + x + "</div>"; }).join("");
    var first = dow(view), days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    for (var i = 0; i < first; i++) html += "<div></div>";
    for (var d = 1; d <= days; d++) {
      var isSel = sel.getFullYear() === view.getFullYear() && sel.getMonth() === view.getMonth() && sel.getDate() === d;
      var isToday = today.getFullYear() === view.getFullYear() && today.getMonth() === view.getMonth() && today.getDate() === d;
      html += "<button data-d='" + d + "' class='" + (isSel ? "on " : "") + (isToday ? "today" : "") + "'>" + d + "</button>";
    }
    $("#cal").innerHTML = html;
    var w = dateWords(sel);
    $("#dateSay").textContent = w.short;
    $("#dateKo").innerHTML = "<span class='es' style='font-weight:500'>" + esc(w.full) + "</span><br>= " + esc(w.ko);
    $("#dateBreak").innerHTML = w.chips.map(function (c) { return "<span><b>" + esc(c[0]) + "</b> = " + esc(c[1]) + "</span>"; }).join("");
  }
  renderCal();
  $("#cal").addEventListener("click", function (e) { var b = e.target.closest("[data-d]"); if (!b) return; sel = new Date(view.getFullYear(), view.getMonth(), +b.dataset.d); renderCal(); say(dateWords(sel).full); });
  $("#calPrev").onclick = function () { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); renderCal(); };
  $("#calNext").onclick = function () { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); renderCal(); };
  $("#dateSayBtn").onclick = function () { say(dateWords(sel).full); };
  $("#dateToday").onclick = function () { sel = new Date(today.getFullYear(), today.getMonth(), today.getDate()); view = new Date(sel.getFullYear(), sel.getMonth(), 1); renderCal(); say("Hoy es " + dateWords(sel).full.replace(/^Es /, "")); };
  function renderYear() { var y = Math.max(1, Math.min(2999, Math.floor(+$("#yearIn").value || 0))); $("#yearOut").textContent = num(y); }
  $("#yearIn").addEventListener("input", renderYear); renderYear();
  $("#yearSay").onclick = function () { say($("#yearOut").textContent); };

  /* ---------------- ⑤ 시간 표현 ---------------- */
  var EXPR = [
    { id: "dias", label: "어제·오늘·내일", tip: "<b>mañana</b>(내일)와 <b>la mañana</b>(아침)를 구별하세요. “내일 아침”은 <b>mañana por la mañana</b>.", w: [
      ["anteayer", "그저께"], ["ayer", "어제"], ["anoche", "어젯밤"], ["hoy", "오늘"], ["esta mañana", "오늘 아침"], ["esta tarde", "오늘 오후"], ["esta noche", "오늘 밤"],
      ["mañana", "내일"], ["mañana por la mañana", "내일 아침"], ["pasado mañana", "모레"], ["ahora", "지금"], ["ahora mismo", "지금 당장"]] },
    { id: "rel", label: "지난·다음", tip: "<b>hace + 기간</b> = ~전에 (Llegué hace dos días. 이틀 전에 도착했어요), <b>dentro de + 기간</b> = ~후에 (Vuelvo dentro de una hora. 한 시간 후에 돌아와요).", w: [
      ["la semana pasada", "지난주"], ["el mes pasado", "지난달"], ["el año pasado", "작년"], ["el fin de semana", "주말"],
      ["la semana que viene", "다음 주"], ["la próxima semana", "다음 주"], ["el mes que viene", "다음 달"], ["el año que viene", "내년"],
      ["hace dos días", "이틀 전에"], ["dentro de una hora", "한 시간 후에"], ["antes de comer", "먹기 전에"], ["después de clase", "수업 후에"]] },
    { id: "frec", label: "빈도", tip: "<b>nunca</b>가 동사 앞에 오면 no가 필요 없어요: <b>Nunca como carne.</b> 뒤에 오면 no가 필요해요: <b>No como carne nunca.</b>", w: [
      ["siempre", "항상"], ["casi siempre", "거의 항상"], ["a menudo", "자주"], ["normalmente", "보통"], ["a veces", "가끔"], ["de vez en cuando", "이따금"],
      ["casi nunca", "거의 ~않다"], ["nunca", "결코 ~않다"], ["todos los días", "매일"], ["cada semana", "매주"], ["una vez a la semana", "일주일에 한 번"], ["dos veces al mes", "한 달에 두 번"]] },
    { id: "momento", label: "하루의 때", tip: "시각 없이 말할 때는 <b>por la mañana</b>(아침에), 시각 뒤에는 <b>de la mañana</b>(오전): Estudio <b>por la mañana</b>. / Estudio a las nueve <b>de la mañana</b>.", w: [
      ["por la mañana", "아침에"], ["por la tarde", "오후에"], ["por la noche", "밤에"], ["al mediodía", "정오에"], ["de madrugada", "새벽에"], ["al amanecer", "해 뜰 무렵"],
      ["temprano", "일찍"], ["tarde", "늦게"], ["pronto", "곧 / 일찍(스페인)"], ["a tiempo", "제시간에"], ["en punto", "정각에"], ["más o menos", "대략"]] },
    { id: "dur", label: "기간·단위", tip: "기간을 물을 때는 <b>¿Cuánto tiempo …?</b> — ¿Cuánto tiempo hace que estudias español? (스페인어 공부한 지 얼마나 됐어요?) → <b>Hace dos años.</b> (2년 됐어요)", w: [
      ["un segundo", "1초"], ["un minuto", "1분"], ["un cuarto de hora", "15분"], ["media hora", "30분"], ["una hora", "1시간"], ["hora y media", "1시간 반"],
      ["un día", "하루"], ["una semana", "1주일"], ["quince días", "2주"], ["un mes", "한 달"], ["un año", "1년"], ["desde hace dos años", "2년 전부터"]] }
  ];
  var exprOn = "dias";
  $("#exprPill").innerHTML = EXPR.map(function (g) { return "<button data-e='" + g.id + "'" + (g.id === exprOn ? " class='on'" : "") + ">" + g.label + "</button>"; }).join("");
  function renderExpr() { var g = EXPR.filter(function (x) { return x.id === exprOn; })[0]; $("#exprWords").innerHTML = wordsHtml(g.w); $("#exprTip").innerHTML = "💡 " + g.tip; $$("#exprPill button").forEach(function (b) { b.classList.toggle("on", b.dataset.e === exprOn); }); }
  renderExpr();
  $("#exprPill").addEventListener("click", function (e) { var b = e.target.closest("[data-e]"); if (b) { exprOn = b.dataset.e; renderExpr(); } });

  /* ---------------- ⑥ 퀴즈 ---------------- */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function randTime() { var h = rnd(24), m = Math.random() < 0.8 ? rnd(12) * 5 : rnd(60); return [h, m]; }
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[¿?¡!.,]/g, " ").replace(/\s+/g, " ").trim(); }
  function timeDistractors(h, m) {
    var cands = [[h + 1, m], [h - 1, m], [h, (m + 30) % 60], [h, 60 - m === 60 ? 0 : 60 - m], [h + 1, (60 - m) % 60], [h, (m + 15) % 60], [h, (m + 45) % 60], [h + 2, m]];
    var ans = phrase(h, m, false), seen = {}; seen[ans] = 1; var out = [];
    shuffle(cands).forEach(function (c) { var p = phrase(((c[0] % 24) + 24) % 24, c[1], false); if (!seen[p] && out.length < 3) { seen[p] = 1; out.push({ h: ((c[0] % 24) + 24) % 24, m: c[1], p: p }); } });
    return out;
  }
  function makeQ(type) {
    var tm = randTime(), h = tm[0], m = tm[1];
    if (type === "read") {
      var opts = shuffle([{ p: phrase(h, m, false), ok: 1 }].concat(timeDistractors(h, m)));
      return { type: type, prompt: "시계를 보고 알맞은 문장을 고르세요.", clock: [h, m], opts: opts.map(function (o) { return { label: o.p, ok: !!o.ok }; }), answer: phrase(h, m, false) };
    }
    if (type === "listen") {
      var o2 = shuffle([{ h: h, m: m, ok: 1 }].concat(timeDistractors(h, m)));
      return { type: type, prompt: "듣고 알맞은 시계를 고르세요.", audio: phrase(h, m, false), opts: o2.map(function (o) { return { clock: [o.h, o.m], ok: !!o.ok }; }), answer: phrase(h, m, false) };
    }
    if (type === "write") {
      var acc = [phrase(h, m, false), phrase(h, m, true), numeric(h, m), official(h, m)];
      if (m === 0) { var p = parts(h, m); acc.push(p.verb + " " + p.hour, p.verb + " " + p.hour + " " + p.per.es); }
      if (m > 30) { var r12 = h12of(h); acc.push((r12 === 1 ? "Es la " : "Son las ") + hourWord(r12) + " y " + minWord(m)); }
      return { type: type, prompt: "다음 시각을 스페인어로 쓰세요. (Es la… / Son las…로 시작)", digital: pad(h) + ":" + pad(m), ko: koTime(h, m), accept: acc.map(norm), answer: phrase(h, m, true) };
    }
    /* date */
    var kind = rnd(3);
    if (kind === 0) {
      var d = new Date(2026, rnd(12), 1 + rnd(28)), w = dateWords(d);
      var wrong = [new Date(d.getFullYear(), (d.getMonth() + 1) % 12, d.getDate()), new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1), new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7)];
      var o3 = shuffle([{ label: w.short, ok: true }].concat(wrong.map(function (x) { return { label: dateWords(x).short, ok: false }; })));
      return { type: type, prompt: "“" + w.ko + "”을 스페인어로 고르세요.", opts: o3, answer: w.short };
    }
    if (kind === 1) {
      var i = rnd(7), step = [1, 2, -1][rnd(3)], j = (i + step + 7) % 7;
      var q = { 1: "Si hoy es " + DAYS[i][0] + ", ¿qué día es mañana?", 2: "Si hoy es " + DAYS[i][0] + ", ¿qué día es pasado mañana?", "-1": "Si hoy es " + DAYS[i][0] + ", ¿qué día fue ayer?" }[step];
      var ko = { 1: "오늘이 " + DAYS[i][1] + "이면 내일은?", 2: "오늘이 " + DAYS[i][1] + "이면 모레는?", "-1": "오늘이 " + DAYS[i][1] + "이면 어제는?" }[step];
      var pool = shuffle(DAYS.map(function (d, k) { return k; }).filter(function (k) { return k !== j; })).slice(0, 3);
      return { type: type, prompt: q, sub: ko, opts: shuffle([{ label: DAYS[j][0], ok: true }].concat(pool.map(function (k) { return { label: DAYS[k][0], ok: false }; }))), answer: DAYS[j][0] };
    }
    var mi = rnd(12), pm = shuffle(MONTHS.map(function (x, k) { return k; }).filter(function (k) { return k !== mi; })).slice(0, 3);
    return { type: type, prompt: "“" + MONTHS[mi][1] + "”은 스페인어로?", opts: shuffle([{ label: MONTHS[mi][0], ok: true }].concat(pm.map(function (k) { return { label: MONTHS[k][0], ok: false }; }))), answer: MONTHS[mi][0] };
  }
  var Q = { type: "mix", list: [], i: 0, score: 0, answered: false };
  function newQuiz(type) {
    Q.type = type; Q.i = 0; Q.score = 0; Q.list = [];
    for (var k = 0; k < 10; k++) Q.list.push(makeQ(type === "mix" ? ["read", "listen", "write", "date", "read", "write"][rnd(6)] : type));
    showQ();
  }
  function showQ() {
    var box = $("#quizBox");
    if (Q.i >= Q.list.length) {
      var best = store.get("best_" + Q.type, 0); if (Q.score > best) store.set("best_" + Q.type, Q.score);
      box.innerHTML = "<div style='text-align:center;padding:20px 0'><div class='ko'>결과</div><div class='score'>" + Q.score + " / " + Q.list.length + "</div><p>" + (Q.score >= 9 ? "¡Excelente! 완벽해요 🎉" : Q.score >= 7 ? "¡Muy bien! 거의 다 왔어요" : "¡Ánimo! 규칙 표를 다시 보고 도전해 보세요") + "</p><p class='ko'>이 유형 최고 기록: " + Math.max(best, Q.score) + "점</p><button class='btn pri' id='qAgain'>다시 풀기</button></div>";
      $("#qAgain").onclick = function () { newQuiz(Q.type); };
      return;
    }
    var q = Q.list[Q.i]; Q.answered = false;
    var head = "<div class='qhead'><b>문제 " + (Q.i + 1) + " / " + Q.list.length + "</b><span class='tag v'>점수 " + Q.score + "</span></div><div class='prog'><div style='width:" + (Q.i / Q.list.length * 100) + "%'></div></div>";
    var left = "", right = "<div class='qprompt'>" + esc(q.prompt) + "</div>" + (q.sub ? "<div class='ko' style='margin:-6px 0 12px'>" + esc(q.sub) + "</div>" : "");
    if (q.type === "read") left = miniClock(q.clock[0], q.clock[1], 190);
    if (q.type === "write") left = "<div style='text-align:center'><div style='font-size:46px;font-weight:700;font-variant-numeric:tabular-nums'>" + q.digital + "</div><div class='ko'>" + esc(q.ko) + "</div></div>";
    if (q.type === "listen") right += "<button class='btn pri' id='qPlay' style='margin-bottom:12px'>🔊 다시 듣기</button>";
    if (q.type === "write") right += "<div class='typein'><input id='qIn' placeholder='예) Son las tres y cuarto' autocomplete='off' spellcheck='false'><button class='btn pri' id='qOk'>확인</button></div>";
    else if (q.type === "listen") right += "<div class='opts' style='grid-template-columns:repeat(2,minmax(0,150px))'>" + q.opts.map(function (o, k) { return "<button data-o='" + k + "' style='padding:6px;text-align:center'>" + miniClock(o.clock[0], o.clock[1], 120) + "</button>"; }).join("") + "</div>";
    else right += "<div class='opts'>" + q.opts.map(function (o, k) { return "<button data-o='" + k + "'>" + esc(o.label) + "</button>"; }).join("") + "</div>";
    right += "<div class='fb' id='qFb'></div><div id='qNext' style='margin-top:10px'></div>";
    box.innerHTML = head + "<div class='qbody" + (left ? "" : " noclock") + "'>" + (left ? "<div>" + left + "</div>" : "") + "<div>" + right + "</div></div>";
    if (q.type === "read") { var sv = $(".qbody svg", box); setHands(sv, q.clock[0], q.clock[1]); }
    if (q.type === "listen") { $$(".opts svg", box).forEach(function (sv, k) { setHands(sv, q.opts[k].clock[0], q.opts[k].clock[1]); }); $("#qPlay").onclick = function () { say(q.audio); }; setTimeout(function () { say(q.audio); }, 250); }
    if (q.type === "write") {
      var inp = $("#qIn"); inp.focus();
      var check = function () {
        if (Q.answered) return; var v = norm(inp.value); if (!v) return;
        var ok = q.accept.indexOf(v) >= 0 || q.accept.indexOf(v.replace(/ en punto$/, "")) >= 0;
        done(ok, ok ? "" : "모범 답안: " + q.answer);
      };
      $("#qOk").onclick = check; inp.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
    } else {
      $$(".opts button", box).forEach(function (b) {
        b.onclick = function () {
          if (Q.answered) return; var o = q.opts[+b.dataset.o];
          $$(".opts button", box).forEach(function (x) { if (q.opts[+x.dataset.o].ok) x.classList.add("ok"); });
          if (!o.ok) b.classList.add("no");
          done(o.ok, o.ok ? "" : "정답: " + q.answer);
        };
      });
    }
  }
  function done(ok, msg) {
    Q.answered = true; if (ok) Q.score++;
    var q = Q.list[Q.i], fb = $("#qFb");
    fb.className = "fb " + (ok ? "ok" : "no"); fb.innerHTML = (ok ? "✅ ¡Correcto! " : "❌ ") + esc(msg);
    if (q.answer && /[a-z]/i.test(q.answer)) fb.innerHTML += " " + sayBtn(q.answer);
    $("#qNext").innerHTML = "<button class='btn pri' id='qGo'>" + (Q.i + 1 < Q.list.length ? "다음 문제 ›" : "결과 보기") + "</button>";
    $("#qGo").onclick = function () { Q.i++; showQ(); };
  }
  $$("#quizPill button").forEach(function (b) { b.onclick = function () { $$("#quizPill button").forEach(function (x) { x.classList.toggle("on", x === b); }); newQuiz(b.dataset.t); }; });
  newQuiz("mix");

  /* 테스트용 노출 */
  window.__ST = { phrase: phrase, numeric: numeric, official: official, num: num, atPhrase: atPhrase, dateWords: dateWords };
})();
