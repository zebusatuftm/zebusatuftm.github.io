/* ZEBUSAT — integra o app de reuniões (Next.js) ao novo visual do site.
   Tudo é injetado depois da hidratação do React e reinserido se ele re-renderizar. */
(function () {
  "use strict";

  var CSS = [
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
    "/assets/css/chrome.css?v=202612022303",
    "/assets/css/reunioes.css?v=202612022303"
  ];

  var calNote =
    '<section class="card zb-cal" id="calendario-academico">' +
      "<h2>Reuniões e calendário acadêmico</h2>" +
      "<p>As reuniões ordinárias acontecem <b>duas vezes por mês, às quartas-feiras às 19h</b>: uma no meio e outra no fim do mês, seguindo o calendário acadêmico da UFTM (campus Sede). Não marcamos reunião em feriado, recesso ou semana de exames.</p>" +
      '<p class="mut"><b>Pausa de fim de ano:</b> não haverá reuniões a partir da 3ª semana de dezembro de 2026. A última reunião do ano é em <b>09/12/2026</b>, e as reuniões voltam com as aulas em <b>março de 2027</b> (1ª reunião: 17/03/2027).</p>' +
    "</section>";

  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }

  function mount() {
    CSS.forEach(function (href, i) {
      var id = "zb-css-" + i;
      if (!document.getElementById(id)) {
        var l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = href; document.head.appendChild(l);
      }
    });
    if (!document.querySelector('link[rel="icon"]')) {
      var ic = document.createElement("link"); ic.rel = "icon"; ic.href = "/assets/img/favicon.png"; document.head.appendChild(ic);
    }
    var main = document.querySelector("main");
    if (!main || !window.ZB) return;
    if (!document.querySelector(".nav")) {
      var n = document.createElement("div"); n.setAttribute("data-nav", "");
      main.parentNode.insertBefore(n, main);
    }
    if (!document.querySelector(".footer")) {
      var f = document.createElement("div"); f.setAttribute("data-footer", "");
      main.parentNode.insertBefore(f, main.nextSibling);
    }
    if (document.querySelector("[data-nav]") || document.querySelector("[data-footer]")) ZB.mountChrome("reunioes");
    if (!document.getElementById("starfield")) ZB.starfield();
    if (!document.getElementById("calendario-academico")) {
      var anchor = null;
      main.querySelectorAll(":scope > p").forEach(function (p) { if (p.querySelector('a[href="/admin"]')) anchor = p; });
      main.insertBefore(el(calNote), anchor);
    }
  }

  var busy = false;
  function start() {
    mount();
    new MutationObserver(function () {
      if (busy) return;
      if (!document.querySelector(".nav") || !document.getElementById("calendario-academico") || !document.getElementById("zb-css-1")) {
        busy = true; mount(); busy = false;
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === "complete") setTimeout(start, 0);
  else window.addEventListener("load", function () { setTimeout(start, 0); });
})();
