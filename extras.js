/* ZEBUSAT — seções de Processo Seletivo e Doações (Pix).
   Injetadas após a hidratação do React para não interferir no app. */
(function () {
  "use strict";
  var FORM = "https://forms.gle/WgkwfNZxTRVa99av6";
  var PIX_KEY = "zebusat@gmail.com";
  var PIX_CODE = "00020126570014br.gov.bcb.pix0117zebusat@gmail.com0214Doacao ZEBUSAT5204000053039865802BR5907ZEBUSAT6007UBERABA62070503***6304E633";
  var QR_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 53 53\" class=\"zb-qr\" role=\"img\" aria-label=\"QR Code Pix para doa\u00e7\u00e3o \u00e0 ZEBUSAT\"><path fill=\"#fff\" d=\"M0 0h53v53h-53z\"/><path class=\"qrline\" stroke=\"#000\" d=\"M2 2.5h7m3 0h3m1 0h1m1 0h3m1 0h1m2 0h1m6 0h2m1 0h1m2 0h2m2 0h1m1 0h7m-49 1h1m5 0h1m2 0h1m2 0h2m1 0h3m2 0h1m1 0h4m1 0h1m1 0h2m2 0h1m2 0h5m1 0h1m5 0h1m-49 1h1m1 0h3m1 0h1m1 0h1m3 0h1m2 0h1m2 0h2m1 0h1m1 0h2m1 0h1m3 0h1m2 0h1m1 0h1m3 0h2m1 0h1m1 0h3m1 0h1m-49 1h1m1 0h3m1 0h1m1 0h1m1 0h3m1 0h1m2 0h3m1 0h1m2 0h1m6 0h1m1 0h2m1 0h1m2 0h1m2 0h1m1 0h3m1 0h1m-49 1h1m1 0h3m1 0h1m1 0h1m4 0h1m1 0h1m1 0h1m3 0h6m1 0h6m2 0h2m4 0h1m1 0h3m1 0h1m-49 1h1m5 0h1m1 0h1m1 0h1m5 0h1m2 0h1m1 0h2m3 0h1m6 0h2m1 0h3m3 0h1m5 0h1m-49 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-41 1h1m1 0h2m2 0h2m2 0h1m3 0h1m3 0h2m2 0h1m1 0h1m3 0h3m-39 1h1m1 0h5m3 0h5m2 0h4m1 0h5m3 0h1m2 0h1m1 0h4m1 0h1m1 0h5m-45 1h3m2 0h1m2 0h2m1 0h3m1 0h1m3 0h1m1 0h2m3 0h5m3 0h2m1 0h1m2 0h1m1 0h2m2 0h1m-49 1h2m1 0h5m2 0h6m1 0h2m5 0h4m1 0h8m1 0h2m4 0h1m1 0h3m-47 1h2m1 0h1m3 0h2m1 0h2m1 0h1m1 0h1m6 0h1m3 0h1m1 0h1m1 0h1m2 0h1m3 0h1m2 0h4m2 0h1m-45 1h3m1 0h5m2 0h1m1 0h1m3 0h1m1 0h3m3 0h3m2 0h3m1 0h1m1 0h3m3 0h3m-46 1h2m2 0h2m1 0h2m2 0h1m1 0h5m1 0h1m2 0h1m3 0h2m1 0h1m4 0h1m1 0h1m2 0h1m4 0h1m-46 1h2m1 0h3m3 0h1m1 0h2m1 0h1m1 0h1m1 0h3m1 0h2m1 0h6m3 0h1m2 0h1m1 0h1m2 0h1m3 0h1m-47 1h1m1 0h2m1 0h2m2 0h2m1 0h1m1 0h1m2 0h2m1 0h2m1 0h1m1 0h1m1 0h1m4 0h1m1 0h2m1 0h1m4 0h2m2 0h1m-49 1h1m1 0h1m1 0h3m2 0h1m1 0h1m2 0h2m2 0h4m2 0h2m2 0h1m2 0h4m1 0h1m2 0h5m2 0h1m1 0h1m-49 1h3m2 0h1m1 0h1m2 0h2m3 0h1m2 0h1m2 0h2m2 0h1m1 0h3m2 0h1m1 0h2m1 0h1m3 0h3m1 0h1m1 0h1m-47 1h3m2 0h5m1 0h4m4 0h3m1 0h1m3 0h1m1 0h4m2 0h1m3 0h1m4 0h1m2 0h1m-47 1h1m2 0h1m1 0h1m2 0h1m2 0h3m1 0h1m5 0h1m1 0h2m1 0h1m1 0h2m2 0h2m3 0h1m1 0h5m2 0h1m-47 1h2m2 0h7m2 0h1m2 0h5m1 0h1m1 0h2m1 0h1m1 0h1m1 0h2m1 0h1m3 0h1m5 0h1m1 0h1m-49 1h1m4 0h1m1 0h4m2 0h2m2 0h2m4 0h5m1 0h3m3 0h2m2 0h1m2 0h1m2 0h1m1 0h1m-46 1h1m1 0h6m3 0h1m2 0h2m3 0h7m3 0h1m1 0h2m2 0h2m1 0h6m2 0h1m-49 1h1m1 0h3m3 0h4m4 0h1m4 0h2m3 0h1m5 0h1m1 0h2m1 0h4m3 0h1m2 0h2m-49 1h1m2 0h2m1 0h1m1 0h1m1 0h1m2 0h1m1 0h8m1 0h1m1 0h1m4 0h1m2 0h1m1 0h2m2 0h1m1 0h1m1 0h5m-49 1h1m1 0h1m1 0h1m3 0h4m2 0h1m1 0h1m2 0h1m1 0h2m3 0h1m2 0h3m3 0h2m2 0h2m3 0h2m1 0h1m-48 1h2m2 0h6m3 0h2m1 0h2m1 0h1m2 0h5m3 0h1m2 0h2m1 0h3m1 0h6m1 0h2m-45 1h1m4 0h2m1 0h2m1 0h2m1 0h2m1 0h2m1 0h1m2 0h4m1 0h3m6 0h1m3 0h1m1 0h2m-48 1h1m1 0h2m1 0h4m4 0h2m1 0h3m4 0h1m5 0h1m2 0h4m1 0h3m3 0h1m1 0h1m1 0h1m-49 1h1m1 0h1m1 0h2m1 0h3m1 0h5m5 0h1m1 0h1m3 0h1m2 0h1m1 0h1m3 0h2m7 0h1m1 0h1m-47 1h1m3 0h2m1 0h1m4 0h5m1 0h1m1 0h2m4 0h1m1 0h1m1 0h1m1 0h1m1 0h3m1 0h2m1 0h1m1 0h2m2 0h1m-48 1h1m3 0h1m1 0h1m2 0h1m2 0h5m3 0h1m1 0h1m1 0h2m3 0h2m1 0h1m1 0h1m1 0h1m3 0h1m2 0h2m1 0h2m-49 1h1m2 0h1m2 0h1m5 0h3m2 0h1m1 0h3m1 0h3m1 0h1m1 0h2m5 0h2m1 0h1m2 0h3m1 0h1m1 0h1m-49 1h1m1 0h1m1 0h1m7 0h1m2 0h1m1 0h2m2 0h4m5 0h2m1 0h1m1 0h1m3 0h1m5 0h1m1 0h1m-48 1h4m2 0h3m1 0h2m2 0h1m1 0h1m1 0h1m1 0h2m1 0h2m2 0h1m1 0h2m5 0h3m3 0h2m1 0h1m2 0h1m-47 1h2m1 0h1m2 0h1m1 0h4m1 0h1m1 0h1m1 0h1m1 0h6m1 0h1m1 0h2m3 0h1m4 0h2m2 0h2m1 0h1m-47 1h2m1 0h3m1 0h7m1 0h1m1 0h6m3 0h1m3 0h1m2 0h1m1 0h1m2 0h1m1 0h1m2 0h1m1 0h3m-49 1h2m1 0h2m7 0h2m2 0h1m1 0h1m2 0h2m1 0h1m1 0h2m2 0h1m1 0h1m2 0h2m3 0h1m1 0h2m3 0h1m-47 1h1m3 0h2m1 0h1m1 0h1m4 0h2m1 0h1m3 0h4m1 0h1m5 0h6m1 0h1m1 0h2m2 0h1m1 0h1m-48 1h3m5 0h2m3 0h1m1 0h1m4 0h1m1 0h2m4 0h2m1 0h2m1 0h1m7 0h2m3 0h1m-49 1h3m3 0h1m1 0h2m2 0h2m3 0h10m2 0h3m4 0h1m2 0h8m1 0h1m-41 1h2m4 0h1m1 0h1m1 0h2m1 0h2m3 0h7m6 0h2m3 0h2m-46 1h7m2 0h2m1 0h5m3 0h3m1 0h1m1 0h2m2 0h1m2 0h2m1 0h3m1 0h1m1 0h1m1 0h1m1 0h3m-49 1h1m5 0h1m1 0h1m1 0h1m2 0h4m4 0h2m3 0h1m1 0h5m2 0h1m4 0h1m3 0h2m1 0h1m-48 1h1m1 0h3m1 0h1m1 0h4m1 0h4m4 0h6m4 0h1m4 0h1m1 0h7m1 0h1m1 0h1m-49 1h1m1 0h3m1 0h1m1 0h2m1 0h3m3 0h4m1 0h2m3 0h2m1 0h3m2 0h2m3 0h6m2 0h1m-49 1h1m1 0h3m1 0h1m1 0h1m5 0h1m3 0h1m1 0h2m2 0h2m2 0h2m1 0h3m2 0h4m1 0h2m3 0h1m-47 1h1m5 0h1m2 0h1m1 0h4m1 0h1m2 0h2m2 0h2m2 0h1m1 0h1m4 0h2m1 0h1m1 0h2m1 0h1m1 0h2m2 0h1m-49 1h7m1 0h1m3 0h4m2 0h4m2 0h2m2 0h1m2 0h4m1 0h1m1 0h1m2 0h1m3 0h4\"/></svg>";

  var css = [
    ".zb-grid{display:grid;grid-template-columns:auto 1fr;gap:20px;align-items:center}",
    "@media (max-width:600px){.zb-grid{grid-template-columns:1fr;justify-items:center;text-align:center}}",
    ".zb-qrbox{background:#fff;border-radius:12px;padding:8px;width:220px;max-width:100%}",
    ".zb-qr{display:block;width:100%;height:auto}",
    ".zb-key{font-family:ui-monospace,Menlo,Consolas,monospace;background:#0006;border:1px solid #ffffff33;border-radius:8px;padding:8px 10px;display:inline-block;word-break:break-all}",
    ".zb-code{font-size:.72rem;max-height:4.5em;overflow:auto;display:block;margin:6px 0}",
    ".zb-steps{margin:8px 0 12px;padding-left:20px;color:var(--mut)}",
    ".zb-btn{display:inline-block;padding:12px 18px;border-radius:8px;font-weight:700;background:var(--or);color:#111;text-decoration:none;margin:4px 6px 4px 0}",
    ".zb-ok{color:#7ee2a8;font-size:.9rem;min-height:1.2em}",
    ".zb-nav{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}",
    ".zb-nav a{color:var(--tx);background:#ffffff1a;border:1px solid #ffffff33;border-radius:999px;padding:6px 14px;text-decoration:none;font-size:.9rem}",
    ".zb-nav a:hover{background:#ffffff2e}",
    ".zb-cal{border-left:4px solid var(--or)}"
  ].join("");

  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }

  function copy(text, out, msg) {
    function done() { out.textContent = msg; setTimeout(function () { out.textContent = ""; }, 3000); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done(); } catch (e) { out.textContent = "Não foi possível copiar. Selecione o texto manualmente."; }
      document.body.removeChild(t);
    }
  }

  var calNote =
    '<section class="card zb-cal" id="calendario-academico">' +
      '<h2>Reuniões e calendário acadêmico</h2>' +
      '<p>As reuniões ordinárias acontecem <b>duas vezes por mês, às quartas-feiras às 19h</b>: uma no meio e outra no fim do mês, seguindo o calendário acadêmico da UFTM (campus Sede). Não marcamos reunião em feriado, recesso ou semana de exames.</p>' +
      '<p class="mut"><b>Pausa de fim de ano:</b> não haverá reuniões a partir da 3ª semana de dezembro de 2026. A última reunião do ano é em <b>09/12/2026</b> e as reuniões voltam com as aulas, em <b>março de 2027</b> (1ª reunião: 17/03/2027).</p>' +
    '</section>';

  var selecao =
    '<section class="card" id="processo-seletivo">' +
      '<h2>Processo seletivo</h2>' +
      '<p>Quer fazer parte da equipe de CubeDesign da UFTM? A ZEBUSAT abre processos seletivos para novos membros. Faça sua inscrição pelo formulário:</p>' +
      '<ol class="zb-steps"><li>Preencha o formulário com seus dados.</li><li>Acompanhe o e-mail informado para as próximas etapas.</li><li>Dúvidas: <a href="mailto:zebusat@gmail.com" style="color:var(--or)">zebusat@gmail.com</a>.</li></ol>' +
      '<a class="zb-btn" href="' + FORM + '" target="_blank" rel="noopener noreferrer">Inscrever-se no processo seletivo ↗</a>' +
    '</section>';

  var doacao =
    '<section class="card" id="doacoes">' +
      '<h2>Apoie a ZEBUSAT</h2>' +
      '<div class="zb-grid">' +
        '<div class="zb-qrbox">' + QR_SVG + '</div>' +
        '<div>' +
          '<p>Ajude a equipe a construir o nosso CubeSat! Doe qualquer valor via <b>Pix</b>: abra o app do seu banco, escolha <i>Pix → Ler QR Code</i> e escaneie o código ao lado.</p>' +
          '<p style="margin-bottom:4px">Chave Pix (e-mail):</p>' +
          '<span class="zb-key" id="zb-key">' + PIX_KEY + '</span>' +
          '<div style="margin-top:10px">' +
            '<button type="button" class="s" id="zb-copy-key">Copiar chave</button>' +
            '<button type="button" id="zb-copy-code">Copiar Pix copia e cola</button>' +
          '</div>' +
          '<details style="margin-top:6px"><summary class="mut" style="cursor:pointer">Ver código Pix copia e cola</summary><code class="zb-key zb-code">' + PIX_CODE + '</code></details>' +
          '<p class="zb-ok" id="zb-ok" aria-live="polite"></p>' +
          '<p class="mut" style="font-size:.85rem">Favorecido: ZEBUSAT · Uberaba-MG. Confira o nome antes de confirmar a transferência.</p>' +
        '</div>' +
      '</div>' +
    '</section>';

  var nav =
    '<nav class="zb-nav" id="zb-nav" aria-label="Atalhos">' +
      '<a href="#calendario-academico">Calendário</a>' +
      '<a href="#processo-seletivo">Processo seletivo</a>' +
      '<a href="#doacoes">Doe via Pix</a>' +
    '</nav>';

  function mount() {
    var main = document.querySelector("main");
    if (!main) return;
    if (!document.getElementById("zb-style")) {
      var st = document.createElement("style"); st.id = "zb-style"; st.textContent = css; document.head.appendChild(st);
    }
    var header = main.querySelector("header.hero");
    if (header && !document.getElementById("zb-nav")) header.appendChild(el(nav));
    if (document.getElementById("doacoes")) return;
    var anchor = null, ps = main.querySelectorAll(":scope > p");
    for (var i = 0; i < ps.length; i++) if (ps[i].querySelector('a[href="/admin"]')) anchor = ps[i];
    [calNote, selecao, doacao].forEach(function (h) { main.insertBefore(el(h), anchor); });
    var ok = document.getElementById("zb-ok");
    document.getElementById("zb-copy-key").onclick = function () { copy(PIX_KEY, ok, "Chave Pix copiada!"); };
    document.getElementById("zb-copy-code").onclick = function () { copy(PIX_CODE, ok, "Código Pix copia e cola copiado!"); };
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }

  function start() {
    mount();
    // Reinsere caso o React re-renderize e remova as seções.
    new MutationObserver(function () { if (!document.getElementById("doacoes") || !document.getElementById("zb-nav")) mount(); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "complete") setTimeout(start, 0);
  else window.addEventListener("load", function () { setTimeout(start, 0); });
})();
