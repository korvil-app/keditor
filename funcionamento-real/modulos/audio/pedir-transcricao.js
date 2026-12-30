import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="pedir-transcricao",categoria="audio",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:audio:pedir-transcricao",[]);h.push(registro);salvar("keditor:audio:pedir-transcricao",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"pedir transcricao: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:audio:pedir-transcricao",[])}
