import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="filtrar-imagem",categoria="imagem",dona="K-EDITOR";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("keditor:imagem:filtrar-imagem",[]);h.push(registro);salvar("keditor:imagem:filtrar-imagem",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"filtrar imagem: "+(texto||"pronto"),registro}}
export function historico(){return ler("keditor:imagem:filtrar-imagem",[])}
