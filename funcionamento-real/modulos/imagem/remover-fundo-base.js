import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="remover-fundo-base",categoria="imagem",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:imagem:remover-fundo-base",[]);h.push(registro);salvar("keditor:imagem:remover-fundo-base",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"remover fundo base: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:imagem:remover-fundo-base",[])}
