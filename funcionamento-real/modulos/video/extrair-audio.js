import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="extrair-audio",categoria="video",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:video:extrair-audio",[]);h.push(registro);salvar("keditor:video:extrair-audio",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"extrair audio: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:video:extrair-audio",[])}
