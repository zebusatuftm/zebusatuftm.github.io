/*
 * ZEBUSAT — dados das competições
 * ------------------------------------------------------------------
 * COMO ATUALIZAR (para a equipe):
 *  - Quando um organizador publicar a data oficial, troque  status: "prevista"
 *    por  status: "confirmada", ajuste "inicio"/"fim" (AAAA-MM-DD) e o "local".
 *  - "inscricao" (opcional) é o prazo final de inscrição; se existir, a
 *    contagem regressiva principal passa a mirar nele até ele vencer.
 *  - "verificado" é a data em que alguém conferiu as informações na fonte.
 *  - Status possíveis: "confirmada" | "prevista" | "referencia" (edição atual
 *    ou passada, usada como base para as estimativas).
 * Última pesquisa: 25/11/2026.
 */
window.ZB_COMPETICOES = [
  {
    id: "cubedesign-2027",
    nome: "CubeDesign 2027",
    edicao: "6ª edição (prevista)",
    organizador: "Rede CubeDesign: criada pelo INPE (coordenação da Divisão de Pequenos Satélites, DIPST/CGCE)",
    status: "prevista",
    inicio: "2027-11-24",
    fim: "2027-11-26",
    quando: "Previsão: final de novembro de 2027 (as edições de 2025 e 2026 foram no fim de novembro)",
    local: "Sede ainda não anunciada. 2025: INPE, São José dos Campos-SP · 2026: UNSAM, Buenos Aires (Argentina)",
    categorias: "Categoria CubeSat para graduação e pós-graduação (qualquer área) · Categoria CanSat para ensino médio, técnico e graduação. A mesma equipe não pode competir nas duas.",
    destaque: true,
    porque: "É a principal competição de pequenos satélites da América Latina e a competição-alvo da ZEBUSAT. Os protótipos passam por testes reais de qualificação.",
    links: [
      { t: "Página do CubeDesign no INPE", u: "https://www.gov.br/inpe/pt-br/eventos/cubedesign-2025" },
      { t: "Instagram @cubedesign.inpe", u: "https://www.instagram.com/cubedesign.inpe/" },
      { t: "cubedesign@inpe.br", u: "mailto:cubedesign@inpe.br" }
    ],
    verificado: "2026-11-25"
  },
  {
    id: "lasc-2027",
    nome: "LASC 2027: Latin American Space Challenge",
    edicao: "8ª edição (prevista)",
    organizador: "Latin American Space Challenge (LASC)",
    status: "prevista",
    inicio: "2027-09-01",
    fim: "2027-09-04",
    quando: "Previsão: início de setembro de 2027 (a 7ª edição foi de 2 a 5 de setembro de 2026)",
    local: "Provavelmente em Iacanga-SP (Sugarcane Launch Range), sede usada desde 2025",
    categorias: "Satellite Challenge: satélites em formato CubeSat ou PocketQube/CanSat. O evento também tem Rocket Challenge e Lander Challenge.",
    porque: "É realizado no Brasil, aceita CubeSats e reuniu 49 satélites de 12 países em 2026. É uma boa vitrine e um bom teste de integração antes do CubeDesign.",
    links: [
      { t: "lasc.space", u: "https://www.lasc.space/" },
      { t: "lasc@lasc.space", u: "mailto:lasc@lasc.space" }
    ],
    verificado: "2026-11-25"
  },
  {
    id: "obsat-4",
    nome: "OBSAT MCTI: 4ª Olimpíada Brasileira de Satélites",
    edicao: "4ª edição (prevista)",
    organizador: "MCTI, com organização da UFSCar",
    status: "prevista",
    inicio: "2027-02-24",
    quando: "Previsão de lançamento do edital: 1º semestre de 2027. A olimpíada é bienal, e a 3ª edição foi anunciada em 24/02/2025 e terminou em 30/11/2026.",
    local: "Fases on-line, lançamentos em etapas regionais em várias cidades (ex.: Inatel, Santa Rita do Sapucaí-MG) e etapa nacional",
    categorias: "Nível 3 (N3): ensino superior. Fases: treinamento, planejamento, construção e testes, lançamento regional e etapa nacional.",
    porque: "É nacional, tem nível universitário e leva os satélites à estratosfera. O ciclo é longo (cerca de 20 meses), então convém se inscrever logo no anúncio.",
    links: [
      { t: "obsat.org.br", u: "https://obsat.org.br/" },
      { t: "Wiki e editais da OBSAT", u: "https://wiki.obsat.org.br/shelves/editais" }
    ],
    alvoLabel: "a abertura prevista do edital",
    verificado: "2026-11-25"
  },
  {
    id: "cubedesign-2026",
    nome: "CubeDesign 2026",
    edicao: "5ª edição: primeira fora do Brasil",
    organizador: "Universidad Nacional de San Martín (UNSAM), com a rede CubeDesign",
    status: "referencia",
    inicio: "2026-11-24",
    fim: "2026-11-27",
    quando: "Testes presenciais entre 24 e 27 de novembro de 2026",
    local: "Edifício ITS, Campus Miguelete, UNSAM, Buenos Aires (Argentina)",
    categorias: "CubeSat e CanSat",
    porque: "É a edição atual. Vale acompanhar os resultados e os regulamentos para antecipar as exigências de 2027.",
    links: [{ t: "cubedesign.unsam.edu.ar", u: "https://cubedesign.unsam.edu.ar/" }],
    verificado: "2026-11-25"
  },
  {
    id: "lasc-2026",
    nome: "LASC 2026",
    edicao: "7ª edição",
    organizador: "Latin American Space Challenge (LASC)",
    status: "referencia",
    inicio: "2026-09-02",
    fim: "2026-09-05",
    quando: "2 a 5 de setembro de 2026",
    local: "Iacanga-SP",
    categorias: "Rocket, Satellite e Lander Challenge · 157 projetos selecionados, sendo 49 satélites, de 12 países",
    porque: "É a edição usada como base para estimar a data de 2027.",
    links: [{ t: "Página da 7ª edição", u: "https://www.lasc.space/past-events/7th-lasc" }],
    verificado: "2026-11-25"
  }
];

/* Marcos internos sugeridos para a equipe, em dias antes do evento. */
window.ZB_MARCOS = [
  { d: 270, t: "Definir missão, requisitos e arquitetura" },
  { d: 180, t: "Protótipo de engenharia funcionando" },
  { d: 120, t: "Inscrição da equipe (confira o prazo oficial)" },
  { d: 60, t: "Integração completa e testes" },
  { d: 21, t: "Documentação final e ensaio da apresentação" },
  { d: 0, t: "Competição" }
];
