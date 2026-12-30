import {buscarGithubAberto} from "./nucleo.js";
export async function procurar(){return (await buscarGithubAberto("imagem e video")).filter(x=>x.aprovado)}
// Importar ao repo exige token so no aparelho/PC ou Actions; nunca chave no codigo.
