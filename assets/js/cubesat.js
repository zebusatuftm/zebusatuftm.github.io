/* ZEBUSAT — CubeSat 3U interativo em CSS 3D (arrastar para girar, painéis, raio-X, subsistemas) */
(function () {
  "use strict";
  var ZB = (window.ZB = window.ZB || {});

  var SYSTEMS = {
    eps: { name: "EPS · Potência elétrica", short: "Painéis solares, baterias e distribuição de energia",
      text: "Os painéis solares convertem luz em energia, as baterias guardam essa energia para a parte da órbita na sombra da Terra, e a placa de EPS distribui tudo com segurança para os demais subsistemas.",
      view: [-14, 30], xray: false },
    comms: { name: "COMMS · Comunicação", short: "Antenas, rádio, telemetria e telecomandos",
      text: "O rádio e as antenas implantáveis mantêm o contato com a estação terrena: enviam telemetria e dados da missão e recebem os comandos da equipe a cada passagem do satélite.",
      view: [-38, 20], xray: false },
    obdh: { name: "OBDH · Computador de bordo", short: "O \"cérebro\": comandos, modos e dados",
      text: "O computador de bordo controla as operações do satélite: executa comandos, gerencia os modos de funcionamento (segurança, nominal, missão) e armazena os dados até o próximo contato.",
      view: [-18, -30], xray: true },
    acs: { name: "ACS · Controle de atitude", short: "Sensores e atuadores de orientação",
      text: "Sensores (de sol, magnetômetros, giroscópios) e atuadores (como magnetorquers) mantêm o satélite estável e apontado na direção certa: painéis para o Sol, câmera para a Terra.",
      view: [-10, -8], xray: false },
    stm: { name: "STM · Estrutura e térmico", short: "Estrutura, trilhos e proteção térmica",
      text: "A estrutura de alumínio com trilhos padronizados protege todos os subsistemas contra as vibrações do lançamento e os ciclos térmicos extremos da órbita, sem somar massa desnecessária.",
      view: [-22, 42], xray: false },
    payload: { name: "Carga útil · Missão", short: "O motivo do satélite existir",
      text: "A carga útil é o experimento da missão: uma câmera, um sensor científico ou um teste de nova tecnologia. Todos os outros subsistemas existem para que ela funcione no espaço.",
      view: [-6, 0], xray: true }
  };
  ZB.SYSTEMS = SYSTEMS;

  var BOARDS = [
    { id: "eps", label: "EPS", y: -105, c: "linear-gradient(135deg,#0d7a45,#0a5a34)" },
    { id: "obdh", label: "OBDH", y: -55, c: "linear-gradient(135deg,#1b6a3a,#0b3f22)" },
    { id: "comms", label: "COMMS", y: -5, c: "linear-gradient(135deg,#2459b8,#14336e)" },
    { id: "acs", label: "ACS", y: 45, c: "linear-gradient(135deg,#7a4fd0,#3f2780)" },
    { id: "payload", label: "CARGA ÚTIL", y: 100, c: "linear-gradient(135deg,#d8811a,#8a4d08)" }
  ];

  function build(sat) {
    var h = [];
    h.push('<div class="face side f-front"><div class="lens" data-sys="acs payload"></div></div>');
    h.push('<div class="face side f-back"></div>');
    h.push('<div class="face side f-right"><div class="sensor" data-sys="acs"></div></div>');
    h.push('<div class="face side f-left"><div class="sensor" data-sys="acs"></div></div>');
    var ants = "";
    [45, 135, 225, 315].forEach(function (a) { ants += '<div class="ant" data-sys="comms" style="transform:rotateZ(' + a + 'deg) rotateY(-18deg)"></div>'; });
    h.push('<div class="face cap f-top">' + ants + "</div>");
    h.push('<div class="face cap f-bottom"></div>');
    // painéis articulados nas laterais direita/esquerda
    h.push('<div class="panel p-r" data-sys="eps" style="--z:1"></div>');
    h.push('<div class="panel p-l" data-sys="eps"></div>');
    // trilhos nos cantos
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (p) {
      h.push('<div class="rail" data-sys="stm" style="left:calc(var(--w)/2 - 3px);transform:translateX(calc(' + p[0] + ' * (var(--w)/2 - 2px))) translateZ(calc(' + p[1] + ' * (var(--w)/2 - 2px)))"></div>');
    });
    BOARDS.forEach(function (b) {
      h.push('<div class="board" data-sys="' + b.id + '" style="top:calc((var(--h) - var(--w))/2 + 8px);background:' + b.c + ';transform:rotateX(90deg) translateZ(calc(' + (-b.y) + 'px * var(--k, 1)))">' + b.label + "</div>");
    });
    sat.innerHTML = h.join("");
  }

  ZB.cubesat = function (stage, opts) {
    opts = opts || {};
    var sat = document.createElement("div");
    sat.className = "sat stowed";
    stage.insertAdjacentHTML("afterbegin", '<div class="sat-glow"></div><div class="sat-orbit-ring"></div>');
    stage.appendChild(sat);
    build(sat);
    // escala das placas para telas menores
    function scale() { sat.style.setProperty("--k", window.innerWidth < 600 ? .8 : 1); }
    scale(); window.addEventListener("resize", scale);

    var rx = -16, ry = 35, vx = 0, vy = .18, dragging = false, lx = 0, ly = 0, idleAt = 0, target = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function apply() { sat.style.transform = "rotateX(" + rx + "deg) rotateY(" + ry + "deg)"; }
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      dragging = true; target = null; lx = e.clientX; ly = e.clientY; stage.classList.add("dragging");
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      ry += dx * .5; rx = Math.max(-80, Math.min(80, rx - dy * .4));
      vy = dx * .12; vx = 0; apply();
    });
    function end() { if (dragging) { dragging = false; stage.classList.remove("dragging"); idleAt = performance.now(); } }
    stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);
    stage.addEventListener("keydown", function (e) {
      var k = { ArrowLeft: [0, -10], ArrowRight: [0, 10], ArrowUp: [8, 0], ArrowDown: [-8, 0] }[e.key];
      if (k) { e.preventDefault(); target = null; rx = Math.max(-80, Math.min(80, rx + k[0])); ry += k[1]; apply(); }
    });

    function loop(now) {
      if (!dragging) {
        if (target) {
          rx += (target[0] - rx) * .08;
          var dry = ((target[1] - ry) % 360 + 540) % 360 - 180;
          ry += dry * .08;
          if (Math.abs(dry) < .2 && Math.abs(target[0] - rx) < .2) target = null;
        } else {
          vy += (.18 - vy) * .02;
          ry += reduce ? 0 : vy;
        }
        apply();
      }
      requestAnimationFrame(loop);
    }
    apply(); requestAnimationFrame(loop);
    setTimeout(function () { sat.classList.remove("stowed"); }, opts.deployDelay || 900);

    var api = {
      el: sat,
      deploy: function (on) { sat.classList.toggle("stowed", !on); return on; },
      xray: function (on) { sat.classList.toggle("xray", on); return on; },
      highlight: function (id) {
        sat.querySelectorAll(".hl").forEach(function (e) { e.classList.remove("hl"); });
        Object.keys(SYSTEMS).forEach(function (k) { sat.classList.remove("hl-" + k); });
        if (!id) return;
        var s = SYSTEMS[id];
        sat.classList.add("hl-" + id);
        sat.querySelectorAll('[data-sys~="' + id + '"]').forEach(function (e) { e.classList.add("hl"); });
        if (s) { target = [s.view[0], s.view[1] + 360 * Math.round(ry / 360)]; if (s.xray !== undefined) api.xray(s.xray); if (id === "eps" || id === "comms") api.deploy(true); }
        if (opts.onState) opts.onState(api.state());
      },
      state: function () { return { deployed: !sat.classList.contains("stowed"), xray: sat.classList.contains("xray") }; }
    };
    return api;
  };
})();
