// K-ONECTOR:motor:k-editor — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-EDITOR", "key": "k-editor", "motor": "Fabric.js + sharp", "licenca": "MIT / Apache-2.0", "fonte": "fabricjs/fabric.js + lovell/sharp", "uso": "edicao visual/imagem", "repo_dona": "keditor", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
