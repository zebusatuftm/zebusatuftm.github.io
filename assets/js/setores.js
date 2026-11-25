/* ZEBUSAT — setores da equipe (textos das apresentações oficiais da equipe) */
(function () {
  "use strict";
  var ZB = (window.ZB = window.ZB || {});
  var I = {
    crown: '<path d="M3 18h18M4 8l4 5 4-7 4 7 4-5-2 10H6z"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    mega: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    cube: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',
    wave: '<path d="M5 12a7 7 0 0 1 14 0M8 12a4 4 0 0 1 8 0"/><circle cx="12" cy="12" r="1.5"/><path d="M12 14v7"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'
  };
  ZB.SETORES = [
    { code: "CAP", nome: "Capitania", ic: "crown", c: "", t: "Lidera e coordena o projeto, integra as áreas, acompanha o andamento das atividades, organiza a comunicação e os documentos e mantém a equipe alinhada às regras e exigências da competição." },
    { code: "FIN", nome: "Financeiro", ic: "coin", c: "", t: "Garante a sustentabilidade da equipe: controla entradas e saídas, planeja custos e capta recursos para que o projeto tenha suporte para crescer e se desenvolver." },
    { code: "MKT", nome: "Marketing", ic: "mega", c: "", t: "Cuida da comunicação da equipe: gerencia as redes sociais, cria conteúdos e fortalece a imagem do projeto para atrair patrocinadores." },
    { code: "EPS", nome: "Potência Elétrica", ic: "bolt", c: "green", t: "Garante o fornecimento de energia do satélite, da escolha dos painéis solares ao desenvolvimento e simulação do sistema, distribuindo a energia de forma adequada entre os subsistemas." },
    { code: "ACS", nome: "Controle de Atitude", ic: "compass", c: "green", t: "Orienta e estabiliza o satélite, definindo estratégias e componentes que garantam seu posicionamento correto e o funcionamento eficiente durante a missão." },
    { code: "STM", nome: "Estruturas e Térmico", ic: "cube", c: "green", t: "Projeta e integra a estrutura do satélite, garantindo resistência a vibrações e ciclos térmicos, reduzindo massa, definindo materiais e protegendo os demais subsistemas." },
    { code: "COMMS", nome: "Comunicação", ic: "wave", c: "blue", t: "Projeta e gerencia a comunicação do satélite: telemetria, transmissão de dados e comandos, escolha de componentes e otimização do sinal com a estação terrena." },
    { code: "OBDH", nome: "Computador de Bordo", ic: "chip", c: "blue", t: "Controla e gerencia as operações do satélite, definindo comandos, modos de funcionamento e os componentes necessários para o desempenho do sistema." }
  ];
  ZB.renderSetores = function (root) {
    root.innerHTML = ZB.SETORES.map(function (s, i) {
      return '<article class="card sector reveal" style="transition-delay:' + (i % 4) * 60 + 'ms">' +
        '<div class="icon-badge ' + s.c + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[s.ic] + "</svg></div>" +
        '<span class="code">' + s.code + "</span><h3>" + s.nome + "</h3><p>" + s.t + "</p></article>";
    }).join("");
    if (ZB.reveal) ZB.reveal();
  };
})();
