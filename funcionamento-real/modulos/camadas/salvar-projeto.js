import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="salvar-projeto",categoria="camadas",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:camadas:salvar-projeto",[]);h.push(registro);salvar("keditor:camadas:salvar-projeto",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"salvar projeto: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:camadas:salvar-projeto",[])}
