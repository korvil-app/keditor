import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="legendar-video",categoria="video",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:video:legendar-video",[]);h.push(registro);salvar("keditor:video:legendar-video",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"legendar video: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:video:legendar-video",[])}
