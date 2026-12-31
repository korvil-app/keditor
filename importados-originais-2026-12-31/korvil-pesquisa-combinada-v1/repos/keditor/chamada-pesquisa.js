// keditor — chamada leve, sem duplicar o motor. Nicho: edição de imagem e vídeo.
export function pedirPesquisa(assunto) {
  return { comando: 'pesquisa-combinada', iaPedido: 'keditor', nicho: 'edição de imagem e vídeo', assunto };
}
