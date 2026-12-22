// Combinacoes das maos — keditor. todas as combinacoes: cada funcao usa as partes que precisar, cerebro, olhos, maos e todas as outras.
// Compactado por fora, extenso por dentro, tudo ligado pelo konector.
(function (global) {
  "use strict";
  var modo = { ia: "keditor", nome: "Combinacoes das maos", descricao: "todas as combinacoes: cada funcao usa as partes que precisar, cerebro, olhos, maos e todas as outras",
    passos: ["combinar", "executar junto"], ligaCom: ["alfa", "kor", "forja"] };
  function executar(entrada) { return { modo: modo, entrada: entrada || {}, feito: true }; }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilParte = global.KorvilParte || {};
  global.KorvilParte["keditor/maos/combinacoes.js"] = api;
})(typeof window !== "undefined" ? window : globalThis);
