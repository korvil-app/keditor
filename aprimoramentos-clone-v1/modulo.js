'use strict';
// K-EDITOR: edicao/geracao final de imagem e video. Sem camera, sem voz (donas: kor e konversa).
function clamp(v,min,max){return Math.min(max,Math.max(min,Number(v)||0));}
function filtroCSS(f){f=f||{};return 'brightness('+clamp(f.brilho==null?100:f.brilho,0,300)+'%) contrast('+clamp(f.contraste==null?100:f.contraste,0,300)+'%) saturate('+clamp(f.saturacao==null?100:f.saturacao,0,300)+'%) grayscale('+clamp(f.cinza||0,0,100)+'%)';}
function normalizarRecorte(r,largura,altura){var x=clamp(r.x,0,largura-1),y=clamp(r.y,0,altura-1);return{x:x,y:y,largura:clamp(r.largura,1,largura-x),altura:clamp(r.altura,1,altura-y)};}
function validarCena(c){if(!c||!String(c.texto||'').trim())throw new Error('cena sem texto');var t=Number(c.tempo);if(!(t>0))throw new Error('tempo da cena deve ser maior que zero');return{tempo:t,texto:String(c.texto).trim(),descricao:String(c.descricao||'').trim()};}
function roteiro(cenas){var lista=(cenas||[]).map(validarCena);var inicio=0;lista.forEach(function(c){c.inicio=inicio;inicio+=c.tempo;c.fim=inicio;});return{formato:'korvil-roteiro-video-v1',duracaoTotal:inicio,cenas:lista};}
function emitir(nome,detalhe){if(typeof window!=='undefined'&&window.dispatchEvent)window.dispatchEvent(new CustomEvent(nome,{detail:detalhe}));}
var api={clamp:clamp,filtroCSS:filtroCSS,normalizarRecorte:normalizarRecorte,validarCena:validarCena,roteiro:roteiro,emitir:emitir};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof window!=='undefined')window.KEditor=api;
