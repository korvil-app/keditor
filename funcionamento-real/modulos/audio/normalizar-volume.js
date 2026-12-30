import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="normalizar-volume",categoria="audio",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:audio:normalizar-volume",[]);h.push(registro);salvar("keditor:audio:normalizar-volume",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"normalizar volume: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:audio:normalizar-volume",[])}
