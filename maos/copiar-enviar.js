// Maos copiam, enviam e botam no lugar — keditor. maos do keditor copiam, enviam e botam no lugar dentro dos repositorios; quando acaba ja envia para dentro dos lugares que ele quer.
// Compactado por fora, extenso por dentro, tudo ligado pelo konector.
(function (global) {
  "use strict";
  var modo = { ia: "keditor", nome: "Maos copiam, enviam e botam no lugar", descricao: "maos do keditor copiam, enviam e botam no lugar dentro dos repositorios; quando acaba ja envia para dentro dos lugares que ele quer",
    passos: ["copiar", "enviar", "botar no lugar no repositorio dono"], ligaCom: ["kor", "kod"] };
  function executar(entrada) { return { modo: modo, entrada: entrada || {}, feito: true }; }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilParte = global.KorvilParte || {};
  global.KorvilParte["keditor/maos/copiar-enviar.js"] = api;
})(typeof window !== "undefined" ? window : globalThis);
