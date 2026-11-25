/* ZEBUSAT — script compartilhado: navegação, rodapé, céu estrelado e utilidades */
(function () {
  "use strict";
  var ZB = (window.ZB = window.ZB || {});

  ZB.links = {
    form: "https://forms.gle/WgkwfNZxTRVa99av6",
    email: "zebusat@gmail.com",
    instagram: "https://www.instagram.com/zebusat/"
  };

  var NAV = [
    { href: "/", label: "Início", id: "home" },
    { href: "/sobre/", label: "Nossa história", id: "sobre" },
    { href: "/competicoes/", label: "Competições", id: "competicoes" },
    { href: "/#participe", label: "Faça parte", id: "participe" },
    { href: "/reunioes/", label: "Reuniões", id: "reunioes" }
  ];

  function navHTML(current) {
    var links = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.id === current ? ' aria-current="page"' : "") + ">" + n.label + "</a>";
    }).join("");
    return (
      '<nav class="nav" aria-label="Principal"><div class="wrap">' +
      '<a class="brand" href="/" aria-label="ZEBUSAT — início"><img src="/assets/img/logo-mark.png" alt="" width="38" height="35">' +
      "<span>ZEBUSAT<small>CubeDesign · UFTM</small></span></a>" +
      '<button class="nav-toggle" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '<div class="nav-links">' + links + '<a class="cta" href="/sobre/#apoie">Apoie via Pix</a></div>' +
      "</div></nav>"
    );
  }

  function footerHTML() {
    var y = new Date().getFullYear();
    return (
      '<footer class="footer"><div class="wrap">' +
      '<div><a class="brand" href="/"><img src="/assets/img/logo-mark.png" alt="" width="38" height="35"><span>ZEBUSAT<small>Equipe de CubeDesign · UFTM</small></span></a>' +
      '<p class="muted small" style="margin-top:14px;max-width:380px">Projeto de extensão vinculado ao Departamento de Engenharia Elétrica da Universidade Federal do Triângulo Mineiro, em Uberaba-MG.</p></div>' +
      "<div><h4>Navegação</h4><ul>" +
      '<li><a href="/sobre/">Nossa história</a></li><li><a href="/sobre/#cubesats">O que é um CubeSat</a></li>' +
      '<li><a href="/competicoes/">Competições</a></li><li><a href="/reunioes/">Reuniões</a></li><li><a href="/admin">Área administrativa</a></li></ul></div>' +
      "<div><h4>Contato</h4><ul>" +
      '<li><a href="mailto:' + ZB.links.email + '">' + ZB.links.email + "</a></li>" +
      '<li><a href="' + ZB.links.instagram + '" target="_blank" rel="noopener">Instagram @zebusat</a></li>' +
      '<li><a href="' + ZB.links.form + '" target="_blank" rel="noopener">Processo seletivo</a></li>' +
      '<li><a href="/sobre/#apoie">Doe via Pix</a></li></ul></div>' +
      '<div class="copy"><span>© ' + y + " ZEBUSAT · UFTM</span><span>Feito pela equipe, com os pés no chão e a cabeça em órbita.</span></div>" +
      "</div></footer>"
    );
  }

  ZB.mountChrome = function (current) {
    var h = document.querySelector("[data-nav]");
    if (h && !h.dataset.done) { h.outerHTML = navHTML(current); }
    var f = document.querySelector("[data-footer]");
    if (f && !f.dataset.done) { f.outerHTML = footerHTML(); }
    var nav = document.querySelector(".nav");
    if (nav) {
      var t = nav.querySelector(".nav-toggle");
      t.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        t.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll(".nav-links a").forEach(function (a) {
        a.addEventListener("click", function () { nav.classList.remove("open"); t.setAttribute("aria-expanded", "false"); });
      });
    }
  };

  /* ---------- Céu estrelado com paralaxe e estrelas cadentes ---------- */
  ZB.starfield = function () {
    if (document.getElementById("starfield")) return;
    var c = document.createElement("canvas");
    c.id = "starfield"; c.setAttribute("aria-hidden", "true");
    document.body.prepend(c);
    var ctx = c.getContext("2d");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var stars = [], shooting = [], W, H, dpr, mx = 0, my = 0, tx = 0, ty = 0;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 4200);
      stars = [];
      for (var i = 0; i < n; i++) {
        var z = Math.random();
        stars.push({ x: Math.random() * W, y: Math.random() * H, z: z, r: .3 + z * 1.3, p: Math.random() * 6.28, s: .5 + Math.random() * 1.5,
          hue: Math.random() < .12 ? (Math.random() < .5 ? "255,200,140" : "160,200,255") : "255,255,255" });
      }
    }
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", function (e) { tx = (e.clientX / W - .5); ty = (e.clientY / H - .5); }, { passive: true });
    resize();
    var t0 = performance.now();
    function frame(now) {
      var t = (now - t0) / 1000;
      mx += (tx - mx) * .05; my += (ty - my) * .05;
      var sc = window.scrollY || 0;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var x = s.x - mx * 30 * s.z;
        var y = ((s.y - my * 30 * s.z - sc * .08 * s.z) % H + H) % H;
        var a = .45 + .55 * Math.sin(t * s.s + s.p) * .5 + .25;
        ctx.fillStyle = "rgba(" + s.hue + "," + Math.max(.1, Math.min(1, a * (.4 + s.z * .6))) + ")";
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.283); ctx.fill();
      }
      if (!reduce && Math.random() < .006 && shooting.length < 2) {
        shooting.push({ x: Math.random() * W * .8, y: Math.random() * H * .4, vx: 7 + Math.random() * 5, vy: 2.5 + Math.random() * 2, life: 1 });
      }
      for (var j = shooting.length - 1; j >= 0; j--) {
        var m = shooting[j];
        var g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
        g.addColorStop(0, "rgba(255,230,190," + m.life + ")"); g.addColorStop(1, "rgba(255,230,190,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14); ctx.stroke();
        m.x += m.vx; m.y += m.vy; m.life -= .012;
        if (m.life <= 0) shooting.splice(j, 1);
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };

  /* ---------- Revelar ao rolar e brilho nos cartões ---------- */
  ZB.reveal = function () {
    var els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: .12 });
    els.forEach(function (e) { io.observe(e); });
    if (ZB._glow) return;
    ZB._glow = true;
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    }, { passive: true });
  };

  /* ---------- Copiar para a área de transferência ---------- */
  ZB.copy = function (text, out, msg) {
    function done() { if (out) { out.textContent = msg; setTimeout(function () { out.textContent = ""; }, 3500); } }
    function fallback() {
      var t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done(); } catch (e) { if (out) out.textContent = "Não foi possível copiar. Selecione o texto manualmente."; }
      document.body.removeChild(t);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  };
  ZB.bindCopy = function () {
    document.querySelectorAll("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var src = document.getElementById(b.getAttribute("data-copy"));
        var out = document.getElementById(b.getAttribute("data-copy-out"));
        ZB.copy(src ? src.textContent.trim() : "", out, b.getAttribute("data-copy-msg") || "Copiado!");
      });
    });
  };

  /* ---------- Contagem regressiva ---------- */
  ZB.diff = function (target) {
    var ms = Math.max(0, target - Date.now());
    return { ms: ms, d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
  };
  ZB.pad = function (n) { return (n < 10 ? "0" : "") + n; };

  ZB.init = function (current) {
    ZB.mountChrome(current);
    ZB.starfield();
    ZB.reveal();
    ZB.bindCopy();
  };
})();
