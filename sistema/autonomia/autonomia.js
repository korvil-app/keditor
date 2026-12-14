// Autonomia do K-EDITOR: sugerir corte e efeito pelo conteúdo
function podeAgirSozinho(acao){
  const proibido = ['apagar','pagar','enviar para cliente sem aprovar'];
  return !proibido.some(p => acao.toLowerCase().includes(p));
}
if (typeof module !== 'undefined') module.exports = {podeAgirSozinho};
