import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="exportar-imagem",categoria="imagem",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:imagem:exportar-imagem",[]);h.push(registro);salvar("keditor:imagem:exportar-imagem",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"exportar imagem: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:imagem:exportar-imagem",[])}
