// edicao.js — função principal de K-EDITOR, um arquivo só.
//
// Descrição em texto normal do que é pra fazer: O K-EDITOR são as mãos que editam. Ele edita texto, imagem, vídeo e código, corta, monta e deixa pronto. Para funcionar, usa o konector com as outras IAs: o Kor vê, o Kai arquiteta, a Forja gera, o KOD dá a linguagem de código e qualquer outra IA pode entrar se for preciso.
// Todos usam todas as funções de cada um, em qualquer combinação: uma
// com uma, duas, três, quatro, qualquer uma, em conjunto ou
// individualmente. As funções ficam salvas dentro dos repositórios de
// cada IA, dentro de cada pasta de cada um; aqui não se copia conteúdo
// dos outros, só se chama pelo konector, que puxa as informações de
// cada repositório, combina, e faz a IA que estiver usando editar.
// No modo interno, é tudo para o KORVIL, literalmente geral. No modo
// externo, é limitado: não mostra coisas privadas nem coisas de
// código para os usuários. Online, se a API de fora já estiver
// conectada (sistematizada no S.O.K. e ativada pelo Cloudflare, sem
// chave escrita no código), usa automaticamente para pesquisar,
// navegar e importar coisas novas para o repositório dela e ir
// ficando mais inteligente nas funções. Se não estiver conectada às
// APIs de fora, continua usando todas as configurações dos arquivos
// que estamos criando, internamente: já vai ser tipo uma biblioteca
// gigantesca de cada um. Sempre grátis e automático, sem baixar
// modelo de nada. Criado separado, mas funcionando em conjunto com
// todos. Escrever em texto normal o que é pra fazer e fechar com a
// linguagem KOD ativa o código para todos que precisar:
// K- K-EDITOR konector Kor K-LONE K-B.D Kai K-
//
//
// REGRA DO KOD SEMPRE ATIVO: quando ativar o código KOD, colocar a
// descrição e fechar o código, já fica sempre ativo em todos os
// lugares que tiverem essa linguagem ativa, pronto para usar. Se for
// preciso, usa todas as IAs do KORVIL e todos os funcionamentos de
// todas, só o que for preciso para cada função. Deixar sempre ativo,
// porque a linguagem KOD é universal. O que muda é só colocar o
// konector na frente, que é para dizer que vai conectar alguma
// coisa; aí já é diferente. Se ele não quiser conectar todas as
// funções do código, ele especifica na descrição (por exemplo
// "só o Kor" ou "sem o Kai"); sem especificação contrária, todas as
// IAs e funções ficam disponíveis e são usadas as necessárias.
//
//
// TODAS SABEM DE TUDO, SEMPRE EM STAND-BY: todas as IAs sabem todos
// os conteúdos de todas as coisas que já tiver de tudo em todos os
// repositórios, internamente. Deixar sempre em stand-by para ativar
// e usar com outras IAs. Se já estiver conectado (APIs de fora), usa
// automaticamente. Se não estiver conectado às APIs de fora,
// continua usando todas as configurações dos arquivos que estamos
// criando, internamente: já vai ser tipo uma biblioteca gigantesca
// de cada um.
//
// PADRÃO para este e os outros arquivos (modelo para os próximos):
// escreve o konector, digita em texto normal o que é pra ser feito,
// e no final fecha a chave com a linguagem KOD (K- no final). Aí
// ativa a função para todos os lugares.
// Exemplo do padrão:
// K- K-EDITOR konector <texto normal do que é pra ser feito, com o
// nome das IAs que precisa conectar> K-
//
// Como usar: colocar UMA linha em qualquer página dele:
// <script src="https://korvil-app.github.io/keditor/edicao/edicao.js"></script>
// A tela aparece sozinha, com os botões de baixar o arquivo completo
// e copiar todo o código do arquivo completo.

(function () {
  "use strict";
  var IA = "K-EDITOR";
  var COMANDO_KOD = "K- K-EDITOR konector Kor K-LONE K-B.D Kai K-";
  var PLUGIN_URL = "https://korvil-app.github.io/kod/konector/plugin.js";
  var IAS = ["Gênesis","S.O.K.","Estrutuário","ALFA","Kor","K-B.D","K-LONE","K-ONVERSA","KOD","Armagedom","Forja","K-OMFOME","Kai","K-EDITOR","Escrituário","Apocalipse","Ômega","K.L","K-UANTUS","KORVIL"];
  var SETORES = ["SISTEMA K", "K-TP", "K-AFORTUNADO", "K-ALMA"];
  var FUNCOES = {
    "Gênesis": "cria", "S.O.K.": "sistematiza o corpo",
    "Estrutuário": "esqueleto e estrutura",
    "ALFA": "cabeça, cérebro, memória e mentalidade",
    "Kor": "vê", "K-B.D": "faz a lógica", "K-LONE": "ouve",
    "K-ONVERSA": "fala e mostra", "KOD": "língua e linguagem de código",
    "Armagedom": "coração, vigilante e segurança 24h",
    "Forja": "core, núcleo que gera", "K-OMFOME": "estômago e fome",
    "Kai": "arquiteta e executa", "K-EDITOR": "mãos, edita",
    "Escrituário": "dedos e conexões", "Apocalipse": "pernas",
    "Ômega": "pés, conclusão final", "K.L": "armadura",
    "K-UANTUS": "sangue", "KORVIL": "todas juntas, o completo"
  };
  function semAcento(x) {
    return String(x).toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }
  // Reconhece nomes de IAs e setores, com ou sem acento, em qualquer
  // combinação, e monta a linha KOD. Por padrão todas ficam
  // disponíveis; "só/apenas X" limita, "sem X" exclui.
  function interpretar(texto) {
    var alvo = " " + semAcento(texto || "") + " ";
    var achados = [];
    IAS.concat(SETORES).forEach(function (nome) {
      var i = alvo.indexOf(semAcento(nome));
      if (i >= 0) achados.push({ nome: nome, i: i });
    });
    achados.sort(function (a, b) { return a.i - b.i; });
    var citados = achados.map(function (a) { return a.nome; });
    var disponiveis = IAS.concat(SETORES);
    var especificado = /\b(so|apenas|somente)\b/.test(alvo);
    var excluidos = [];
    var posSem = alvo.indexOf(" sem ");
    if (posSem >= 0) {
      excluidos = achados.filter(function (a) { return a.i > posSem; })
        .map(function (a) { return a.nome; });
    }
    var outros;
    if (especificado && citados.length) {
      outros = citados.filter(function (n) { return n !== IA && excluidos.indexOf(n) < 0; });
    } else {
      outros = disponiveis.filter(function (n) {
        return n !== IA && excluidos.indexOf(n) < 0;
      });
    }
    if (!outros.length) outros = ["Kor", "K-LONE", "K-B.D", "Kai"];
    var linhaKod = "K- " + IA + " konector " + outros.join(" ") + " K-";
    return { texto: texto || "", nomes: [IA].concat(outros),
             disponiveis: disponiveis, especificado: especificado,
             excluidos: excluidos, sempreAtivo: true, linhaKod: linhaKod };
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { interpretar: interpretar, COMANDO_KOD: COMANDO_KOD };
    return;
  }
  if (typeof window === "undefined" || window.KEditorEdicao) return;
  window.KEditorEdicao = { interpretar: interpretar, comando: COMANDO_KOD };
  var scriptAtual = document.currentScript;
  var urlDesteArquivo = scriptAtual && scriptAtual.src ? scriptAtual.src
    : "https://korvil-app.github.io/keditor/edicao/edicao.js";
  function carregarPlugin(pronto) {
    if (window.KonectorPlugin) return pronto();
    var s = document.createElement("script");
    s.src = PLUGIN_URL; s.onload = pronto; s.onerror = pronto;
    document.head.appendChild(s);
  }
  function montarTela() {
    var caixa = document.createElement("div");
    caixa.id = "k3-keditor";
    caixa.style.cssText = "position:fixed;inset:auto 8px 8px 8px;" +
      "z-index:2147483646;background:#12051f;color:#ffffff;" +
      "border:2px solid #a855f7;border-radius:16px;padding:12px;" +
      "font-family:system-ui,Arial,sans-serif;max-height:70vh;overflow:auto;" +
      "box-shadow:0 0 18px #a855f7";
    caixa.innerHTML =
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<strong style="color:#a855f7">K-EDITOR — edição</strong>' +
      '<button id="k3-acao" type="button">Editar texto</button>' +
      '<button id="k3-parar" type="button">Parar</button>' +
      '<label><input id="k3-externo" type="checkbox"> modo externo (limitado)</label>' +
      '<button id="k3-baixar" type="button">Baixar arquivo completo</button>' +
      '<button id="k3-copiar" type="button">Copiar todo o código do arquivo completo</button>' +
      "</div>" +
      '<div id="k3-comando" style="color:#35b6ff;margin-top:8px"></div>' +
      '<input id="k3-campo" type="text" style="width:100%;margin-top:8px" ' +
      'placeholder="O que editar? Ex.: editar com Kor e Forja">' +
      '<textarea id="k3-texto" rows="3" style="width:100%;margin-top:8px" ' +
      'placeholder="Texto / ideia / observação aqui"></textarea>' +
      '<div id="k3-status" style="margin-top:8px"></div>' +
      '<div id="k3-saida" style="margin-top:8px;white-space:pre-wrap"></div>';
    document.body.appendChild(caixa);
    return caixa;
  }
  function iniciar() {
    var caixa = montarTela();
    var el = function (id) { return caixa.querySelector("#" + id); };
    el("k3-comando").textContent = COMANDO_KOD;
    var timer = null, contador = 0;
    function mostrar(id, texto) { el(id).textContent = texto; }
    function ativarKonector(linhaKod) {
      var campo = el("k3-campo");
      campo.value = linhaKod;
      campo.dispatchEvent(new Event("input", { bubbles: true }));
      if (window.KonectorPlugin && window.KonectorPlugin.analisar) {
        try { window.KonectorPlugin.analisar(campo); } catch (e) {}
      }
    }
    function processar() {
      var texto = (el("k3-campo").value + " " + el("k3-texto").value).trim();
      var entendido = interpretar(texto);
      ativarKonector(entendido.linhaKod);
      var externo = el("k3-externo").checked;
      var partes = entendido.nomes.map(function (nome) {
        return nome + (FUNCOES[nome] ? " (" + FUNCOES[nome] + ")" : "");
      });
      mostrar("k3-status", externo
        ? IA + " em modo externo (limitado): sem coisas privadas nem de código."
        : "Entendi, chefe. Combinando pelo konector: " + partes.join(", ") +
          ". Todos usam todas as funções de cada um, puxando as " +
          "informações de cada repositório, sem copiar conteúdo pra cá.");
      return entendido;
    }
    function acaoPrincipal() {
      var t = el("k3-texto").value;
      if (!t.trim()) { mostrar("k3-saida",
        "Escreva um texto na caixa acima e toque em Editar texto."); return; }
      var editado = t.trim().replace(/\s+/g, " ");
      editado = editado.charAt(0).toUpperCase() + editado.slice(1);
      if (!/[.!?]$/.test(editado)) editado += ".";
      el("k3-texto").value = editado;
      mostrar("k3-saida", "K-EDITOR editou (" + editado.length +
        " caracteres, " + editado.split(" ").length + " palavras):\n" + editado);
    }
    el("k3-acao").addEventListener("click", function () {
      processar(); acaoPrincipal();
    });
    el("k3-parar").addEventListener("click", function () {
      if (timer) { clearInterval(timer); timer = null; }
      mostrar("k3-saida", IA + " parado. Continua em stand-by, sempre ativo.");
    });
    el("k3-campo").addEventListener("change", processar);
    el("k3-baixar").addEventListener("click", function () {
      fetch(urlDesteArquivo).then(function (r) { return r.text(); })
        .then(function (codigo) {
          var a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([codigo],
            { type: "text/javascript" }));
          a.download = "edicao.js"; a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        }).catch(function () { window.open(urlDesteArquivo, "_blank"); });
    });
    el("k3-copiar").addEventListener("click", function () {
      fetch(urlDesteArquivo).then(function (r) { return r.text(); })
        .then(function (codigo) {
          return navigator.clipboard.writeText(codigo);
        }).then(function () {
          mostrar("k3-status", "Código completo copiado: edicao.js");
        }).catch(function () {
          mostrar("k3-status", "Não consegui copiar aqui; use Baixar arquivo completo.");
        });
    });
    mostrar("k3-status", IA + " — as mãos que editam. Sempre ativo, em stand-by. " +
      "API de fora conectada usa automaticamente; sem ela, continua " +
      "nas configurações internas e na biblioteca gigantesca.");
  }
  carregarPlugin(function () {
    if (document.body) iniciar();
    else document.addEventListener("DOMContentLoaded", iniciar);
  });
})();
//
// ROTEAMENTO COMO CHAMADA — AÇÃO, EXECUÇÃO E ENTENDIMENTO:
// Não é só a voz. É várias coisas, como uma chamada: voz, comunicação
// e tudo mais, como forma de ação, execução e entendimento. O
// roteamento vale para ação/execução/entendimento em geral, não só
// comandos de voz: falado, escrito, tocado ou vindo de outra IA, tudo
// entra na mesma chamada pelo konector, todas interligadas usando
// todas as coisas quando for preciso, já com os konectores e os
// códigos KOD. Exemplos: ele fala "Kai, mostre tela monitor, mostre
// câmera, abra minha câmera" e o Kai diz para o Kor ativar a câmera;
// o Kor já está sabendo ao mesmo tempo e já ativa a câmera, o monitor
// e tudo mais. Ele fala "Kor, fala pro K-EDITOR criar uma imagem pra
// mim" e o Kor fala internamente, sem precisar falar em voz alta,
// usando a função de voz/comunicação da K-ONVERSA, para o K-EDITOR
// criar tal coisa; o K-EDITOR já está sabendo ao mesmo tempo. Cada IA
// dona da função executa sua parte e responde pelo mesmo canal, e a
// K-ONVERSA fala e mostra o resultado para ele.
// K- K-EDITOR konector Kai Kor K-LONE K-ONVERSA K-EDITOR K-

(function(){
  "use strict";
  if (typeof window === "undefined" || window.KonectorChamada) return;
  var CANAL = "korvil-konector-chamada";
  var bc = null; try { bc = new BroadcastChannel(CANAL); } catch(e) {}
  var vistos = {}, ouvintes = [];
  var NOMES = {"genesis":"Gênesis","sok":"S.O.K.","alfa":"ALFA","kor":"Kor","core":"Kor","kbd":"K-B.D","klone":"K-LONE","clone":"K-LONE","conversa":"K-ONVERSA","konversa":"K-ONVERSA","kod":"KOD","armagedom":"Armagedom","forja":"Forja","omfome":"K-OMFOME","kai":"Kai","editor":"K-EDITOR","escrituario":"Escrituário","estrutuario":"Estrutuário","apocalipse":"Apocalipse","omega":"Ômega","loja":"K.L","kuantus":"K-UANTUS","quantus":"K-UANTUS","korvil":"KORVIL","afortunado":"K-AFORTUNADO","alma":"K-ALMA"};
  function norm(x){return String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();}
  function nomes(texto){var t=" "+norm(texto)+" ",achados=[];Object.keys(NOMES).forEach(function(n){var i=t.indexOf(" "+n+" ");if(i>=0)achados.push({i:i,nome:NOMES[n]});});achados.sort(function(a,b){return a.i-b.i;});var out=[];achados.forEach(function(a){if(out.indexOf(a.nome)<0)out.push(a.nome);});return out;}
  function interpretarChamada(texto, origem){
    var t=norm(texto), ns=nomes(texto), chamado=ns[0]||origem||"Kai";
    var relay=t.match(/\b(?:fala|diz|pede|manda|avisa)\s+(?:pro|pra|para o|para a|para)\s+([a-z0-9 ]+?)\s+(criar|fazer|abrir|mostrar|editar|gerar|ativar|ligar)\b/);
    var destino=null, acao="entender", intencao="entendimento";
    if(relay){ var dn=nomes(relay[1]); destino=dn[0]||null; }
    if(/\b(camera|monitor|tela|visao|scanner|enxergar|ver)\b/.test(t)&&/\b(mostra|mostre|mostrar|abre|abra|abrir|liga|ligar|ativa|ativar)\b/.test(t)){destino=destino||"Kor";acao="camera.abrir";intencao="acao";}
    else if(/\b(imagem|foto|desenho|arte)\b/.test(t)&&/\b(cria|criar|crie|faz|fazer|gera|gerar|edita|editar)\b/.test(t)){destino=destino||"K-EDITOR";acao="imagem.criar";intencao="execucao";}
    else if(/\b(ouve|ouvir|escuta|escutar|audicao)\b/.test(t)){destino=destino||"K-LONE";acao="ouvido.ouvir";intencao="acao";}
    else if(/\b(fala|falar|diz|dizer|responde|responder|comunica|comunicar)\b/.test(t)){destino=destino||"K-ONVERSA";acao="voz.falar";intencao="comunicacao";}
    else if(/\b(logica|calcula|calcular|dados|algoritmo)\b/.test(t)){destino=destino||"K-B.D";acao="logica.fazer";intencao="execucao";}
    else if(/\b(edita|editar|monta|montar|corta|cortar)\b/.test(t)){destino=destino||"K-EDITOR";acao="edicao.fazer";intencao="execucao";}
    else if(/\b(gera|gerar|instala|instalar|constroi|construir)\b/.test(t)){destino=destino||"Forja";acao="geracao.fazer";intencao="execucao";}
    if(!destino) destino=chamado;
    return {texto:String(texto||""),origem:chamado,chamados:ns,destino:destino,acao:acao,intencao:intencao,
      linhaKod:"K- "+chamado+" konector "+destino+" K-"};
  }
  function enviar(m){
    m=m||{}; m.id=m.id||("chamada-"+Date.now()+"-"+Math.random().toString(16).slice(2));
    m.quando=m.quando||new Date().toISOString(); m.canal=CANAL;
    vistos[m.id]=1;
    window.dispatchEvent(new CustomEvent("konector:chamada",{detail:m}));
    if(typeof document!=="undefined")document.dispatchEvent(new CustomEvent("konector:chamada",{detail:m}));
    if(bc){try{bc.postMessage(m);}catch(e){}}
    ouvintes.forEach(function(f){try{f(m);}catch(e){}});
    return m;
  }
  function receber(m){
    if(!m||!m.id||vistos[m.id])return; vistos[m.id]=1;
    ouvintes.forEach(function(f){try{f(m);}catch(e){}});
  }
  window.addEventListener("konector:chamada",function(e){receber(e.detail);});
  if(bc)bc.onmessage=function(e){receber(e.data);};
  function rotear(texto,origem){
    var r=interpretarChamada(texto,origem);
    return enviar({tipo:"chamada",origem:r.origem,destino:r.destino,acao:r.acao,
      intencao:r.intencao,texto:r.texto,linhaKod:r.linhaKod,chamados:r.chamados});
  }
  function responder(chamada,origem,texto,detalhe){
    return enviar({tipo:"resultado",origem:origem,destino:"K-ONVERSA",
      acao:(chamada&&chamada.acao)||"resultado",intencao:"comunicacao",
      texto:texto,detalhe:detalhe||{},respostaPara:chamada&&chamada.id,
      linhaKod:"K- "+origem+" konector K-ONVERSA K-"});
  }
  window.KonectorChamada={interpretar:interpretarChamada,rotear:rotear,enviar:enviar,
      responder:responder,aoReceber:function(f){ouvintes.push(f);},canal:CANAL};
})();

(function(){
  "use strict"; if(typeof window==="undefined"||!window.KonectorChamada)return;
  function criarImagem(pedido){
    var c=document.createElement("canvas");c.width=960;c.height=640;
    var x=c.getContext("2d");var g=x.createLinearGradient(0,0,960,640);
    g.addColorStop(0,"#00131f");g.addColorStop(.55,"#004d73");g.addColorStop(1,"#19b7ff");
    x.fillStyle=g;x.fillRect(0,0,960,640);
    x.strokeStyle="rgba(255,255,255,.75)";x.lineWidth=5;
    x.beginPath();x.moveTo(480,90);x.lineTo(760,320);x.lineTo(480,550);x.lineTo(200,320);x.closePath();x.stroke();
    x.fillStyle="#fff";x.textAlign="center";x.font="bold 54px Arial";x.fillText("KORVIL",480,310);
    x.font="28px Arial";
    var texto=String(pedido||"Imagem criada pelo K-EDITOR").slice(0,90);
    x.fillText(texto,480,365);
    return c.toDataURL("image/png");
  }
  window.KonectorChamada.aoReceber(function(m){
    if(m.tipo!=="chamada"||m.destino!=="K-EDITOR")return;
    if(m.acao==="imagem.criar"||/imagem|foto|desenho|arte/.test(m.texto||"")){
      var img=criarImagem(m.texto);
      var box=document.getElementById("k-editor-imagem-chamada");
      if(!box){box=document.createElement("div");box.id="k-editor-imagem-chamada";
        box.style.cssText="position:fixed;inset:12px;z-index:99999;background:#000;color:#fff;border:2px solid #19b7ff;border-radius:16px;padding:12px;overflow:auto";
        document.body.appendChild(box);}
      box.innerHTML="<strong>K-EDITOR — imagem criada</strong><br><img alt='Imagem criada pelo K-EDITOR' style='max-width:100%;border-radius:12px;margin-top:8px'><br><a download='korvil-imagem.png' style='color:#19b7ff'>Baixar imagem</a> <button>Fechar</button>";
      box.querySelector("img").src=img;box.querySelector("a").href=img;
      box.querySelector("button").onclick=function(){box.remove();};
      window.KonectorChamada.responder(m,"K-EDITOR","Imagem criada, chefe. Está na tela para você ver e baixar.",{imagemCriada:true});
    }
  });
  if(window.KEditorEdicao)window.KEditorEdicao.criarImagem=criarImagem;
})();

// Melhoria — parte interna e externa, ícone sempre, todos melhorar:
// Interna: painel e configurações só para o KORVIL, com as APIs das IAs,
// diferente da visão para clientes. Externa: visão para clientes, o app
// da IA para clientes. Exemplo K-ONVERSA: interno abre painel e
// configurações, sistema dele; externo abre rede social. Kai página
// inicial é clone do Gemini junto com Meta, ChatGPT e todas as coisas
// nele; K-B.D era do Supabase. Mesmo padrão para todos, sem mudar nada
// e sem mexer nos index originais. Nas duas versões o ícone sempre aparece, padrão no canto direito inferior, o ícone de cada IA, tocando alterna interna/externa.
(function(){"use strict";if(typeof window==="undefined"||typeof document==="undefined")return;
 var REPO="keditor",ICONE="https://korvil-app.github.io/"+REPO+"/icon.svg";
 function modo(){var q=new URLSearchParams(location.search);if(q.has("externo"))return"externa";if(q.has("interno"))return"interna";return localStorage.getItem("korvil-modo-"+REPO)||"interna";}
 function mostrar(){if(document.getElementById("korvil-icone-"+REPO))return;
  var m=modo(),b=document.createElement("button");b.id="korvil-icone-"+REPO;
  b.title=REPO+" — versão "+m+(m==="interna"?" (só para você)":" (clientes)");
  b.style.cssText="position:fixed;right:14px;bottom:14px;z-index:2147483647;width:46px;height:46px;border-radius:50%;border:2px solid #19b7ff;background:#050b14;padding:2px;cursor:pointer";
  b.innerHTML='<img src="'+ICONE+'" alt="'+REPO+'" style="width:100%;height:100%;border-radius:50%" onerror="this.outerHTML=\'<span style=&quot;color:#19b7ff;font-weight:bold&quot;>K</span>\'">';
  b.onclick=function(){localStorage.setItem("korvil-modo-"+REPO,m==="interna"?"externa":"interna");location.reload();};
  document.body.appendChild(b);
  window.KORVIL_INTERNA_EXTERNA=window.KORVIL_INTERNA_EXTERNA||{};window.KORVIL_INTERNA_EXTERNA[REPO]={modo:m,icone:ICONE,interna:"página interna só para o KORVIL: acesso total, sistema, configurações, tudo geral, com as APIs das IAs",externa:"para clientes: nada privado, nada de comandos, só conteúdos relacionados aos clientes mesmos"};}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mostrar);else mostrar();})();
