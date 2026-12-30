import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="limpar-audio",categoria="audio",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:audio:limpar-audio",[]);h.push(registro);salvar("keditor:audio:limpar-audio",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"limpar audio: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:audio:limpar-audio",[])}
