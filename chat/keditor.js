// K-EDITOR — mãos/imagem: captura foto do que o Kor vê (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['K-EDITOR']={nome:'K-EDITOR',funcao:'mãos/imagem: captura foto do que o Kor vê',
foto(video){if(!video||!video.videoWidth)return null;const c=document.createElement('canvas');c.width=video.videoWidth;c.height=video.videoHeight;c.getContext('2d').drawImage(video,0,0);return c.toDataURL('image/png')}
};
