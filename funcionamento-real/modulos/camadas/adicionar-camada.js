import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="adicionar-camada",categoria="camadas",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:camadas:adicionar-camada",[]);h.push(registro);salvar("keditor:camadas:adicionar-camada",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"adicionar camada: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:camadas:adicionar-camada",[])}
