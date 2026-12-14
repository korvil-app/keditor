// Executor do K-EDITOR: transforma comando em ação no foco (imagem, vídeo e edição)
const TAREFAS = ["editar foto", "montar vídeo", "animar imagem"];
async function executar(comando, dados = {}){
  if (!TAREFAS.includes(comando)) return {ok:false, motivo:'comando fora do foco; chamar a IA dona'};
  return {ok:true, comando, dados, quando:new Date().toISOString()};
}
if (typeof module !== 'undefined') module.exports = {executar, TAREFAS};
