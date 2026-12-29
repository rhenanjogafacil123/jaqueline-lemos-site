/* =========================================================
   CURSOS E ENCONTROS — edite aqui. O site inteiro lê esta lista.
   caminho: "cursos", "tratamento" ou "palestras" (é o filtro da página inicial)
   modalidade: "online" ou "presencial"
   breve: true  → aparece como "Em breve" e o botão vira "Entrar na lista"
   Tudo marcado "Consulte" ainda falta confirmar com a Jaqueline.
   ========================================================= */
window.ZAP = "5521981221802";
window.INSTA_PROJETO = "https://www.instagram.com/mulheres_emacaooficial/";
window.INSTA_JAQUE = "https://www.instagram.com/psicanalista_jaquelinelemos/";

window.CURSOS = [
  {
    id: "psicanalise-clinica",
    caminho: "cursos",
    modalidade: "online",
    area: "Curso",
    tipo: "Psicanálise",
    titulo: "Psicanálise Clínica",
    palavra: "Escuta",
    tema: "t-vinho",
    desenho: "circulos",
    chave: "PSI",
    resumo: "Estude o inconsciente e a escuta clínica, no seu ritmo.",
    meta: ["Aulas online", "No seu ritmo"],
    preco: "Consulte condições",
    paraQuem: [
      "Quem quer entender melhor a própria história e o próprio jeito de reagir.",
      "Quem já escuta pessoas no dia a dia e quer fazer isso com mais base.",
      "Quem pensa em seguir pelo caminho da psicanálise e quer começar com segurança.",
      "Quem busca crescer no pessoal e no profissional."
    ],
    temas: [ // TROCAR pela ementa oficial
      ["O inconsciente", "O que fica fora da nossa consciência e como isso aparece na vida."],
      ["A escuta clínica", "Escutar de verdade não é aconselhar. Como se escuta em psicanálise."],
      ["O pensamento analítico", "Ler o que se repete na fala e no comportamento."],
      ["Psicanálise na vida e no trabalho", "Como esse estudo muda o jeito de se relacionar."]
    ],
    ficha: [["Modalidade", "Online"], ["Duração", "Consulte"], ["Certificado", "Consulte"], ["Investimento", "Consulte condições"]]
  },
  {
    id: "neurociencia",
    caminho: "cursos",
    modalidade: "online",
    area: "Curso",
    tipo: "Neurociência",
    titulo: "Neurociência",
    palavra: "Cérebro",
    tema: "t-ameixa",
    desenho: "ondas",
    chave: "NEURO",
    resumo: "Entenda como o cérebro funciona e como isso muda o seu dia a dia.",
    meta: ["Aulas online", "No seu ritmo"],
    preco: "Consulte condições",
    paraQuem: [
      "Quem tem curiosidade sobre como a mente e o cérebro funcionam.",
      "Educadoras, mães e cuidadoras que querem entender melhor o comportamento.",
      "Quem quer estudar um tema sério, com linguagem simples.",
      "Quem busca crescer no pessoal e no profissional."
    ],
    temas: [ // TROCAR pela ementa oficial
      ["O cérebro e suas funções", "Como ele se organiza e o que cada parte faz."],
      ["Emoção e comportamento", "O que acontece por dentro quando sentimos."],
      ["Aprender e lembrar", "Como se forma a memória e o que ajuda a aprender."],
      ["Neurociência no dia a dia", "Levar o que se aprende para casa e para o trabalho."]
    ],
    ficha: [["Modalidade", "Online"], ["Duração", "Consulte"], ["Certificado", "Consulte"], ["Investimento", "Consulte condições"]]
  },
  {
    id: "maes-atipicas",
    caminho: "tratamento",
    modalidade: "presencial",
    area: "Tratamento",
    tipo: "Em grupo",
    titulo: "Grupo para Mães Atípicas",
    palavra: "Cuidar",
    tema: "t-dourado",
    desenho: "arcos",
    chave: "MAES",
    resumo: "Quatro encontros para ser ouvida e cuidar de quem cuida.",
    meta: ["4 encontros", "Em grupo"],
    preco: "Consulte valores",
    paraQuem: [
      "Mães de crianças atípicas que sentem que estão sempre por último.",
      "Quem precisa de um lugar para falar sem ser julgada.",
      "Quem quer conhecer outras mães que vivem algo parecido."
    ],
    temas: [
      ["Primeiro encontro", "Chegar, se apresentar e ser recebida."],
      ["Segundo encontro", "Falar do que pesa e ouvir outras histórias."],
      ["Terceiro encontro", "Olhar para si no meio da rotina de cuidado."],
      ["Quarto encontro", "Fechar o ciclo e levar a rede com você."]
    ],
    ficha: [["Modalidade", "Presencial"], ["Encontros", "4"], ["Local e datas", "Pelo WhatsApp"], ["Investimento", "Consulte"]]
  },
  {
    id: "rodas-de-conversa",
    caminho: "tratamento",
    modalidade: "presencial",
    area: "Acolhimento",
    tipo: "Em grupo",
    titulo: "Rodas de conversa",
    palavra: "Roda",
    tema: "t-rosa",
    desenho: "roda",
    chave: "RODA",
    resumo: "Um círculo seguro para falar e ouvir outras mulheres.",
    meta: ["Em grupo", "Datas no WhatsApp"],
    preco: "Consulte",
    paraQuem: [
      "Mulheres que querem falar e ser ouvidas.",
      "Quem está passando por um momento difícil e não quer passar sozinha.",
      "Quem quer fazer parte de uma rede de mulheres."
    ],
    temas: [
      ["Escuta", "Cada uma fala no seu tempo. Ninguém é obrigada a nada."],
      ["Troca", "Histórias que se cruzam e ajudam a enxergar a própria."],
      ["Rede", "Você sai conhecendo outras mulheres da comunidade."]
    ],
    ficha: [["Modalidade", "Presencial"], ["Formato", "Em grupo"], ["Local e datas", "Pelo WhatsApp"], ["Investimento", "Consulte"]]
  },
  {
    id: "atendimento",
    caminho: "tratamento",
    modalidade: "presencial",
    area: "Tratamento",
    tipo: "Individual",
    titulo: "Atendimento individual",
    palavra: "Você",
    tema: "t-creme",
    desenho: "porta",
    chave: "ATENDIMENTO",
    resumo: "Sessões individuais de psicanálise, só para você.",
    meta: ["Individual", "Com hora marcada"],
    preco: "Consulte valores",
    paraQuem: [
      "Quem sente que algo se repete e não sabe por quê.",
      "Quem carrega muito sozinha e quer um espaço só seu.",
      "Quem quer começar a se cuidar de verdade."
    ],
    temas: [
      ["Primeiro contato", "Você chama no WhatsApp e tira suas dúvidas."],
      ["Primeira sessão", "Um encontro para se conhecerem e combinarem como seguir."],
      ["Acompanhamento", "Sessões regulares, no ritmo combinado com você."]
    ],
    ficha: [["Modalidade", "Presencial"], ["Formato", "Individual"], ["Horários", "Pelo WhatsApp"], ["Investimento", "Consulte"]]
  },
  {
    id: "palestras",
    caminho: "palestras",
    modalidade: "presencial",
    area: "Para grupos",
    tipo: "Palestra",
    titulo: "Palestras e eventos",
    palavra: "Juntas",
    tema: "t-vinho",
    desenho: "estrela",
    chave: "PALESTRA",
    resumo: "Leve uma conversa sobre saúde emocional ao seu grupo.",
    meta: ["Para grupos", "Sob convite"],
    preco: "Consulte",
    paraQuem: [
      "Grupos de mulheres, escolas, igrejas e empresas.",
      "Eventos que querem falar de saúde emocional com cuidado.",
      "Quem quer trazer o Mulheres em Ação para perto."
    ],
    temas: [
      ["Autoestima", "Olhar para si com mais gentileza."],
      ["Saúde emocional", "Reconhecer limites e pedir ajuda."],
      ["Cuidar de quem cuida", "Quando a mulher cuida de todos menos dela."]
    ],
    ficha: [["Modalidade", "Presencial"], ["Formato", "Palestra ou roda"], ["Agenda", "Pelo WhatsApp"], ["Investimento", "Consulte"]]
  }
];

/* =========================================================
   EQUIPE — quem trabalha no Mulheres em Ação.
   foto: nome do arquivo da foto dentro da pasta "equipe" (ex.: "equipe/ana.jpg").
         Deixe "" enquanto não tiver foto: aparece a inicial do nome.
   texto: curto, até umas 2 linhas.
   instagram: opcional, link completo. Deixe "" se não tiver.
   TROCAR: os quatro abaixo são exemplos.
   ========================================================= */
window.EQUIPE = [
  { nome: "Nome da profissional", funcao: "Psicanalista", foto: "", texto: "Conduz atendimentos individuais e rodas de conversa. Acredita que toda mulher merece ser ouvida.", instagram: "" },
  { nome: "Nome da profissional", funcao: "Psicóloga", foto: "", texto: "Acompanha o grupo de mães atípicas e cuida de quem cuida.", instagram: "" },
  { nome: "Nome da profissional", funcao: "Professora", foto: "", texto: "Dá aulas nos cursos online e ajuda as alunas a tirar dúvidas.", instagram: "" },
  { nome: "Nome da profissional", funcao: "Ações sociais", foto: "", texto: "Organiza as ações na comunidade e recebe as voluntárias.", instagram: "" }
];

window.cardPessoa = function (p, i) {
  if (!p.foto && p.nome === "Nome da profissional") {
    return '<article class="pessoa funcao-equipe surge"><div class="pessoa-corpo"><h3>' + p.funcao + '</h3><p>' + p.texto + '</p></div></article>';
  }
  var temas = ["t-vinho", "t-rosa", "t-dourado", "t-ameixa"];
  var inicial = p.nome.trim().charAt(0).toUpperCase();
  var foto = p.foto
    ? '<img src="' + p.foto + '" alt="' + p.nome + '" loading="lazy">'
    : '<span class="inicial">' + inicial + '</span>';
  var insta = p.instagram
    ? '<a class="insta" href="' + p.instagram + '" target="_blank" rel="noopener" aria-label="Instagram de ' + p.nome + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>'
    : '';
  return '<article class="pessoa surge">' +
    '<div class="pessoa-foto ' + (p.foto ? '' : temas[i % temas.length]) + '">' + foto + '</div>' +
    '<div class="pessoa-corpo"><span class="funcao">' + p.funcao + '</span>' +
    '<h3>' + p.nome + '</h3><p>' + p.texto + '</p>' + insta + '</div></article>';
};

/* =========================================================
   GALERIA — fotos de passeios, cursos presenciais e palestras.
   foto: arquivo dentro da pasta "galeria" (ex.: "galeria/passeio-1.jpg").
         Deixe "" para ocultar o item até ter uma foto.
   tipo: "cursos", "rodas", "passeios" ou "palestras"
   legenda: curta. Ex.: "Turma de Psicanálise, 2026"
   TROCAR: os abaixo são exemplos sem foto.
   ========================================================= */
window.GALERIA_TIPOS = { cursos: "Cursos", rodas: "Rodas e grupos", passeios: "Convivência", palestras: "Palestras" };
window.GALERIA = [
  { foto: "", tipo: "cursos", legenda: "Turma em sala de aula" },
  { foto: "galeria/passeio-em-grupo.jpg", tipo: "passeios", legenda: "Passeio em grupo" },
  { foto: "", tipo: "palestras", legenda: "Palestra sobre saúde emocional" },
  { foto: "", tipo: "cursos", legenda: "Encerramento da turma" },
  { foto: "", tipo: "passeios", legenda: "Dia de convivência" },
  { foto: "", tipo: "rodas", legenda: "Roda de conversa" },
  { foto: "", tipo: "cursos", legenda: "Alunas em atividade" },
  { foto: "", tipo: "passeios", legenda: "Foto da turma no passeio" }
];
/* ---------- ajudantes ---------- */
window.zap = function (texto) {
  return "https://wa.me/" + window.ZAP + "?text=" + encodeURIComponent(texto);
};
window.zapCurso = function (c) {
  var t = c.breve
    ? "Olá! Vim pelo site e quero entrar na lista de interesse de " + c.titulo + ". [" + c.chave + "]"
    : "Olá! Vim pelo site e quero saber mais sobre " + c.titulo + ". [" + c.chave + "]";
  return window.zap(t);
};

window.ICONES = {
  seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  volta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
  relogio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pessoas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.6c2.3.3 4 2.1 4.5 5"/></svg>',
  tela: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  lugar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28z"/></svg>'
};

/* desenhos de linha fina para as capas */
window.desenho = function (tipo) {
  var a = 'class="fundo-desenho" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"';
  var o = 'stroke-opacity=".45"';
  switch (tipo) {
    case "circulos":
      return '<svg ' + a + '><g ' + o + '><circle cx="100" cy="100" r="20"/><circle cx="100" cy="100" r="40"/><circle cx="100" cy="100" r="60"/><circle cx="100" cy="100" r="80"/><circle cx="100" cy="100" r="98"/></g></svg>';
    case "ondas":
      var s = "";
      for (var i = 0; i < 9; i++) { var y = 30 + i * 18; s += '<path d="M0 ' + y + ' C 40 ' + (y - 22) + ', 70 ' + (y + 22) + ', 100 ' + y + ' S 160 ' + (y - 22) + ', 200 ' + y + '"/>'; }
      return '<svg ' + a + '><g ' + o + '>' + s + '</g></svg>';
    case "arcos":
      return '<svg ' + a + '><g ' + o + '><path d="M20 200V110a80 80 0 0 1 160 0v90"/><path d="M45 200v-85a55 55 0 0 1 110 0v85"/><path d="M70 200v-80a30 30 0 0 1 60 0v80"/></g></svg>';
    case "roda":
      var d = "";
      for (var k = 0; k < 12; k++) { var ang = k * Math.PI / 6; d += '<circle cx="' + (100 + 70 * Math.cos(ang)).toFixed(1) + '" cy="' + (100 + 70 * Math.sin(ang)).toFixed(1) + '" r="12"/>'; }
      return '<svg ' + a + '><g ' + o + '><circle cx="100" cy="100" r="44"/>' + d + '</g></svg>';
    case "porta":
      return '<svg ' + a + '><g ' + o + '><rect x="50" y="20" width="100" height="170" rx="50"/><rect x="66" y="40" width="68" height="150" rx="34"/><circle cx="120" cy="120" r="4"/></g></svg>';
    default:
      var r = "";
      for (var j = 0; j < 12; j++) { var an = j * Math.PI / 12; r += '<line x1="' + (100 - 95 * Math.cos(an)).toFixed(1) + '" y1="' + (100 - 95 * Math.sin(an)).toFixed(1) + '" x2="' + (100 + 95 * Math.cos(an)).toFixed(1) + '" y2="' + (100 + 95 * Math.sin(an)).toFixed(1) + '"/>'; }
      return '<svg ' + a + '><g ' + o + '>' + r + '<circle cx="100" cy="100" r="30"/></g></svg>';
  }
};

window.capa = function (c) {
  var mod = c.modalidade === "online" ? "Online" : "Presencial";
  return '<div class="capa ' + c.tema + '">' + window.desenho(c.desenho) +
    '<span class="badge ' + c.modalidade + '"><i></i>' + mod + '</span>' +
    (c.breve ? '<span class="badge breve">Em breve</span>' : '') +
    '<span class="palavra">' + c.palavra + '</span></div>';
};

window.cardCurso = function (c) {
  var I = window.ICONES;
  var icoMod = c.modalidade === "online" ? I.tela : I.lugar;
  return '<article class="card surge" data-caminho="' + c.caminho + '">' +
    '<a href="curso.html?c=' + c.id + '" aria-label="Ver ' + c.titulo + '">' + window.capa(c) + '</a>' +
    '<div class="corpo">' +
      '<p class="area">' + c.area + ' · ' + c.tipo + '</p>' +
      '<h3><a href="curso.html?c=' + c.id + '">' + c.titulo + '</a></h3>' +
      '<p class="desc">' + c.resumo + '</p>' +
      '<div class="meta"><span>' + icoMod + c.meta[0] + '</span><span>' + (c.modalidade === "online" ? I.relogio : I.pessoas) + c.meta[1] + '</span></div>' +
      '<div class="rodape"><div class="preco">Investimento<b>' + c.preco + '</b></div>' +
      '<a class="btn btn-cheio btn-pequeno" href="curso.html?c=' + c.id + '">Ver detalhes ' + I.seta + '</a></div>' +
    '</div></article>';
};

/* ---------- comportamentos comuns ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var topo = document.querySelector(".topo");
  if (topo) {
    var contato = topo.querySelector(".btn-zap-topo");
    if (contato) contato.insertAdjacentHTML("afterbegin", ICONES.zap);
    var marca = function () { topo.classList.toggle("rolou", window.scrollY > 8); };
    marca(); window.addEventListener("scroll", marca, { passive: true });
    var bt = topo.querySelector(".abre-menu");
    if (bt) {
      bt.addEventListener("click", function () {
        var aberto = topo.classList.toggle("aberto");
        bt.setAttribute("aria-expanded", aberto);
      });
      topo.querySelectorAll(".menu a").forEach(function (a) {
        a.addEventListener("click", function () { topo.classList.remove("aberto"); bt.setAttribute("aria-expanded", false); });
      });
    }
  }
  document.querySelectorAll("[data-zap]").forEach(function (a) {
    a.href = window.zap(a.getAttribute("data-zap"));
    a.target = "_blank"; a.rel = "noopener";
  });
});

window.observarSurgir = function () {
  var els = document.querySelectorAll(".surge:not(.visto)");
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("visto"); }); return; }
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visto"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(function (e) { io.observe(e); });
};
