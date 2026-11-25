/* ZEBUSAT — simulador de órbita (física real: lei de Kepler para órbita circular) */
(function () {
  "use strict";
  var ZB = (window.ZB = window.ZB || {});
  var MU = 398600.4418;      // km³/s² — parâmetro gravitacional da Terra
  var RE = 6371;             // km — raio médio da Terra
  var SIDEREAL = 86164;      // s — rotação da Terra
  var EL_MIN = 10;           // graus — elevação mínima para contato

  ZB.orbitMath = function (h) {
    var r = RE + h;
    var T = 2 * Math.PI * Math.sqrt(r * r * r / MU);
    var v = Math.sqrt(MU / r);
    var e = EL_MIN * Math.PI / 180;
    var lambda = Math.acos(RE * Math.cos(e) / r) - e;       // meio-ângulo central de visibilidade
    var shadow = Math.asin(Math.min(1, RE / r));            // meio-ângulo da sombra (cilíndrica)
    return { r: r, T: T, v: v, revs: 86400 / T, lambda: lambda, contact: T * (2 * lambda) / (2 * Math.PI), eclipse: T * shadow / Math.PI };
  };

  ZB.orbitSim = function (root) {
    var cv = root.querySelector("canvas"), ctx = cv.getContext("2d");
    var alt = root.querySelector("[name=alt]"), warp = root.querySelector("[name=warp]");
    var out = function (n) { return root.querySelector('[data-out="' + n + '"]'); };
    var flagSun = root.querySelector("[data-flag=sun]"), flagCom = root.querySelector("[data-flag=com]");
    var theta = -0.6, phi = 2.2, last = performance.now(), contacts = 0, wasContact = false, S, dpr;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      S = cv.clientWidth; cv.width = S * dpr; cv.height = S * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener("resize", size); size();

    function fmtMin(s) { var m = s / 60; return m >= 100 ? Math.round(m) + " min" : m.toFixed(1).replace(".", ",") + " min"; }
    function update() {
      var h = +alt.value, o = ZB.orbitMath(h);
      out("alt").textContent = h.toLocaleString("pt-BR") + " km";
      out("warp").textContent = warp.value + "×";
      out("T").textContent = fmtMin(o.T);
      out("v").textContent = o.v.toFixed(2).replace(".", ",") + " km/s";
      out("revs").textContent = o.revs.toFixed(1).replace(".", ",");
      out("win").textContent = "até " + fmtMin(o.contact);
      out("kmh").textContent = Math.round(o.v * 3600).toLocaleString("pt-BR") + " km/h";
      out("ecl").textContent = "≈ " + fmtMin(o.eclipse);
      return o;
    }
    alt.addEventListener("input", update); warp.addEventListener("input", update);
    var o = update();

    function draw(now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      o = ZB.orbitMath(+alt.value);
      var simDt = dt * (+warp.value);
      if (!reduce) {
        theta += 2 * Math.PI / o.T * simDt;
        phi += 2 * Math.PI / SIDEREAL * simDt;
      }
      var cx = S / 2, cy = S / 2, re = S * .25, VIS = 3.2, ro = re * (1 + (o.r - RE) / RE * VIS);
      ctx.clearRect(0, 0, S, S);

      // sombra da Terra (Sol à esquerda)
      var sg = ctx.createLinearGradient(cx, 0, S, 0);
      sg.addColorStop(0, "rgba(0,0,0,.45)"); sg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sg; ctx.fillRect(cx, cy - re, S - cx, re * 2);

      // órbita de referência da ISS (~420 km)
      var rIss = re * (1 + 420 / RE * VIS);
      ctx.setLineDash([3, 6]); ctx.strokeStyle = "rgba(160,190,255,.25)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, rIss, 0, 6.283); ctx.stroke();
      ctx.fillStyle = "rgba(160,190,255,.5)"; ctx.font = "11px Inter, sans-serif"; ctx.textAlign = "center"; ctx.fillText("órbita da ISS (~420 km)", cx, cy - rIss - 6); ctx.textAlign = "start";
      ctx.setLineDash([]);

      // Terra
      var g = ctx.createRadialGradient(cx - re * .4, cy - re * .4, re * .1, cx, cy, re);
      g.addColorStop(0, "#4f9cff"); g.addColorStop(.55, "#1f5fc4"); g.addColorStop(1, "#0a2a6b");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, re, 0, 6.283); ctx.fill();
      // "continentes" estilizados girando com a Terra
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, re, 0, 6.283); ctx.clip();
      ctx.fillStyle = "rgba(40,170,110,.55)";
      for (var k = 0; k < 7; k++) {
        var a = phi + k * .9 + (k % 2) * .3, d = re * (.35 + .45 * ((k * 37) % 10) / 10);
        ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, re * (.18 + (k % 3) * .06), re * .1, a, 0, 6.283); ctx.fill();
      }
      // lado noturno
      var ng = ctx.createLinearGradient(cx - re * .1, 0, cx + re, 0);
      ng.addColorStop(0, "rgba(2,6,20,0)"); ng.addColorStop(.25, "rgba(2,6,20,.75)"); ng.addColorStop(1, "rgba(2,6,20,.85)");
      ctx.fillStyle = ng; ctx.fillRect(cx - re * .1, cy - re, re * 1.2, re * 2);
      ctx.restore();
      // atmosfera
      ctx.strokeStyle = "rgba(120,180,255,.45)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, re + 2, 0, 6.283); ctx.stroke();

      // estação terrena (Uberaba)
      var sx = cx + Math.cos(phi) * re, sy = cy + Math.sin(phi) * re;
      // satélite
      var px = cx + Math.cos(theta) * ro, py = cy + Math.sin(theta) * ro;
      var dAng = Math.abs(((theta - phi) % 6.283 + 9.425) % 6.283 - 3.1416);
      var contact = dAng < o.lambda;
      var eclipse = px > cx && Math.abs(py - cy) < re;
      if (contact && !wasContact) contacts++;
      wasContact = contact;

      // cone de visibilidade
      ctx.save();
      ctx.fillStyle = contact ? "rgba(18,178,107,.16)" : "rgba(247,152,29,.07)";
      ctx.beginPath(); ctx.moveTo(sx, sy);
      ctx.arc(cx, cy, ro, phi - o.lambda, phi + o.lambda); ctx.closePath(); ctx.fill(); ctx.restore();

      // órbita
      ctx.strokeStyle = "rgba(247,152,29,.7)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, ro, 0, 6.283); ctx.stroke();
      // rastro
      for (var i = 1; i < 28; i++) {
        var ta = theta - i * .03;
        ctx.fillStyle = "rgba(247,152,29," + (.5 - i * .017) + ")";
        ctx.beginPath(); ctx.arc(cx + Math.cos(ta) * ro, cy + Math.sin(ta) * ro, 2.2, 0, 6.283); ctx.fill();
      }
      if (contact) {
        ctx.strokeStyle = "rgba(126,226,168,.9)"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(px, py); ctx.stroke(); ctx.setLineDash([]);
      }
      // estação
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(sx, sy, 4.5, 0, 6.283); ctx.fill();
      ctx.fillStyle = contact ? "#7ee2a8" : "#cfd8ee"; ctx.font = "600 12px Inter, sans-serif";
      var lx = cx + Math.cos(phi) * (re - 22), ly = cy + Math.sin(phi) * (re - 22);
      ctx.textAlign = "center"; ctx.fillText("Uberaba", lx, ly); ctx.textAlign = "start";
      // satélite (mini cubesat com painéis)
      ctx.save(); ctx.translate(px, py); ctx.rotate(theta + Math.PI / 2);
      ctx.fillStyle = "#2a4bb8"; ctx.fillRect(-14, -3, 10, 6); ctx.fillRect(4, -3, 10, 6);
      ctx.fillStyle = eclipse ? "#9aa6bb" : "#e8edf6"; ctx.fillRect(-4, -4, 8, 8);
      ctx.restore();
      // Sol
      ctx.fillStyle = "rgba(255,200,90,.9)"; ctx.font = "600 12px Inter, sans-serif"; ctx.fillText("← luz do Sol", 10, 20);

      flagSun.textContent = eclipse ? "Eclipse: na sombra, usando baterias" : "Ao Sol: painéis gerando energia";
      flagSun.className = "tag " + (eclipse ? "" : "warn");
      flagCom.textContent = contact ? "Em contato com a estação de Uberaba" : "Sem contato · contatos: " + contacts;
      flagCom.className = "tag " + (contact ? "ok" : "");
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  };
})();
