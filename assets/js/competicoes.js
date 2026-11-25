/* ZEBUSAT — renderização das competições com contagem regressiva */
(function () {
  "use strict";
  var ZB = (window.ZB = window.ZB || {});
  var DAY = 864e5;
  var MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  function parse(d) { return d ? new Date(d + "T09:00:00-03:00") : null; }
  function fmt(d) { return d.getDate() + " " + MESES[d.getMonth()] + " " + d.getFullYear(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  ZB.compState = function (c, now) {
    now = now || Date.now();
    var ini = parse(c.inicio), fim = parse(c.fim || c.inicio);
    var fimDia = fim ? fim.getTime() + DAY : null;
    var insc = parse(c.inscricao);
    var phase = "futuro";
    if (ini && now >= ini.getTime() && now < fimDia) phase = "agora";
    else if (fimDia && now >= fimDia) phase = "passado";
    var target = insc && insc.getTime() > now ? insc : ini;
    var label = insc && insc.getTime() > now ? "o prazo de inscrição" : (c.alvoLabel || "o início da competição");
    return { ini: ini, fim: fim, phase: phase, target: target, label: label };
  };

  var ICON = {
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    sat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M3 7l4 4M17 13l4 4M7 3l4 4M13 17l4 4"/></svg>',
    org: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>'
  };

  function statusTag(c, st) {
    if (st.phase === "agora") return '<span class="tag live">Acontecendo agora</span>';
    if (st.phase === "passado") return '<span class="tag">Encerrada</span>';
    if (c.status === "confirmada") return '<span class="tag ok">Data confirmada</span>';
    if (c.status === "prevista") return '<span class="tag warn">Prevista: data a confirmar</span>';
    return '<span class="tag">Referência</span>';
  }

  function card(c) {
    var st = ZB.compState(c);
    var html = '<article class="card comp reveal" data-status="' + c.status + '" data-phase="' + st.phase + '" id="' + c.id + '">';
    html += "<div><div class=\"meta\">" + statusTag(c, st) + '<span class="tag">' + esc(c.edicao) + "</span>" + (c.destaque ? '<span class="tag ok">Competição-alvo</span>' : "") + "</div>";
    html += "<h3>" + esc(c.nome) + "</h3><p class=\"org\">" + esc(c.organizador) + "</p>";
    html += '<ul class="facts">';
    html += "<li>" + ICON.cal + "<span>" + esc(c.quando) + "</span></li>";
    html += "<li>" + ICON.pin + "<span>" + esc(c.local) + "</span></li>";
    html += "<li>" + ICON.sat + "<span>" + esc(c.categorias) + "</span></li>";
    if (c.porque) html += "<li>" + ICON.star + "<span class=\"muted\">" + esc(c.porque) + "</span></li>";
    html += "</ul><div class=\"btn-row\">";
    (c.links || []).forEach(function (l, i) {
      html += '<a class="btn ' + (i ? "btn-ghost" : "btn-primary") + '" style="padding:10px 16px;font-size:.9rem" href="' + esc(l.u) + '"' + (l.u.indexOf("mailto:") ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.t) + (l.u.indexOf("mailto:") ? " ↗" : "") + "</a>";
    });
    html += '</div><p class="small muted" style="margin:14px 0 0">Informações conferidas em ' + fmt(parse(c.verificado)) + ".</p></div>";

    html += '<div class="countdown-box">';
    if (st.phase === "futuro" && st.target) {
      html += '<div class="label">Faltam para ' + esc(st.label) + (c.status === "prevista" ? " (estimativa)" : "") + "</div>";
      html += '<div class="countdown" data-target="' + st.target.getTime() + '"><div><b data-u="d">--</b><span>dias</span></div><div><b data-u="h">--</b><span>horas</span></div><div><b data-u="m">--</b><span>min</span></div><div><b data-u="s">--</b><span>seg</span></div></div>';
      html += '<div class="target">' + (c.status === "prevista" ? "Data estimada: " : "Data: ") + fmt(st.target) + "</div>";
      if (c.status !== "referencia" && !c.alvoLabel) {
        html += '<div class="progress" title="Tempo de preparação decorrido (janela de 270 dias)"><i style="width:' + Math.max(2, Math.min(100, 100 - (st.target - Date.now()) / (270 * DAY) * 100)) + '%"></i></div>';
        html += '<ul class="milestones">' + milestones(st.target) + "</ul>";
      }
    } else if (st.phase === "agora") {
      html += '<div class="label">Status</div><p style="font:700 1.6rem var(--font-head);margin:0">Em andamento</p><div class="target">Até ' + fmt(st.fim) + ". Acompanhe os resultados!</div>";
    } else {
      html += '<div class="label">Status</div><p style="font:700 1.6rem var(--font-head);margin:0">Encerrada</p><div class="target">Realizada em ' + fmt(st.ini) + ". Usada como base para as previsões.</div>";
    }
    html += "</div></article>";
    return html;
  }

  function milestones(target) {
    var now = Date.now(), nextSet = false;
    return (window.ZB_MARCOS || []).map(function (m) {
      var d = new Date(target.getTime() - m.d * DAY), cls = "";
      if (d.getTime() < now) cls = "done";
      else if (!nextSet) { cls = "next"; nextSet = true; }
      return '<li class="' + cls + '"><span>' + esc(m.t) + "</span><span>" + fmt(d) + "</span></li>";
    }).join("");
  }

  function tick() {
    document.querySelectorAll(".countdown[data-target]").forEach(function (el) {
      var t = ZB.diff(+el.getAttribute("data-target"));
      el.querySelector('[data-u="d"]').textContent = t.d;
      el.querySelector('[data-u="h"]').textContent = ZB.pad(t.h);
      el.querySelector('[data-u="m"]').textContent = ZB.pad(t.m);
      el.querySelector('[data-u="s"]').textContent = ZB.pad(t.s);
    });
  }
  ZB.startTicker = function () { tick(); setInterval(tick, 1000); };

  ZB.renderCompeticoes = function (root) {
    var list = (window.ZB_COMPETICOES || []).slice().sort(function (a, b) {
      var order = { confirmada: 0, prevista: 1, referencia: 2 };
      return (order[a.status] - order[b.status]) || ((b.destaque ? 1 : 0) - (a.destaque ? 1 : 0)) || (parse(a.inicio) - parse(b.inicio));
    });
    root.innerHTML = list.map(card).join("");
    var conf = list.filter(function (c) { return c.status === "confirmada"; }).length;
    var prev = list.filter(function (c) { return c.status === "prevista"; }).length;
    document.querySelectorAll("[data-count]").forEach(function (e) {
      e.textContent = { confirmada: conf, prevista: prev, all: list.length }[e.getAttribute("data-count")];
    });
    document.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        root.querySelectorAll(".comp").forEach(function (c) {
          c.style.display = f === "all" || c.getAttribute("data-status") === f ? "" : "none";
        });
      });
    });
    ZB.startTicker();
  };

  /* Card compacto da próxima competição-alvo (usado na página inicial) */
  ZB.renderProxima = function (root) {
    var c = (window.ZB_COMPETICOES || []).filter(function (x) { return x.destaque; })[0];
    if (!c) return;
    var st = ZB.compState(c);
    root.innerHTML =
      '<div class="meta" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' + statusTag(c, st) + '<span class="tag ok">Competição-alvo</span></div>' +
      '<h3 style="font-size:1.6rem">' + esc(c.nome) + '</h3><p class="muted">' + esc(c.local) + "</p>" +
      '<div class="countdown" data-target="' + st.target.getTime() + '"><div><b data-u="d">--</b><span>dias</span></div><div><b data-u="h">--</b><span>horas</span></div><div><b data-u="m">--</b><span>min</span></div><div><b data-u="s">--</b><span>seg</span></div></div>' +
      '<p class="small muted" style="margin:12px 0 0">' + (c.status === "prevista" ? "Contagem até a data estimada (" + fmt(st.target) + "). Será ajustada quando o organizador confirmar." : "Data: " + fmt(st.target)) + "</p>";
    ZB.startTicker();
  };
})();
