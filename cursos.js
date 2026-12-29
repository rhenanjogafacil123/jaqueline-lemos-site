/* =========================================================
   CURSOS E ENCONTROS — edite aqui. O site inteiro lê esta lista.
   caminho: "cursos", "tratamento" ou "palestras" (é o filtro da página inicial)
   modalidade: "online", "presencial" ou "" (quando ainda não foi confirmada)
   preco: valor do curso, ex.: "12x de R$ 00,00". Vazio mostra "Valor pelo WhatsApp".
   comprar: link de pagamento. Com ele, o botão vira "Comprar agora"; sem ele, a inscrição vai para o WhatsApp.
   breve: true  → aparece como "Em breve" e o botão vira "Entrar na lista"
   Tudo marcado "Consulte" ainda falta confirmar com a Jaqueline.
   ========================================================= */
window.ZAP = "5521981221802";
window.INSTA_PROJETO = "https://www.instagram.com/mulheres_emacaooficial/";
window.INSTA_JAQUE = "https://www.instagram.com/psicanalista_jaquelinelemos/";

window.CURSOS = [
  {
    id: "psicanalise-clinica",
    foto: "fotos/aula.jpg", fotoAlt: "Turma da aula de psicanálise ao redor da mesa", fotoPos: "50% 60%",
    caminho: "cursos",
    modalidade: "online",
    area: "Curso",
    tipo: "Psicanálise",
    titulo: "Psicanálise Clínica",
    chave: "PSI",
    resumo: "Estude o inconsciente e a escuta clínica, no seu ritmo. Para crescer na vida pessoal e na profissão.",
    meta: ["Aulas online", "No seu ritmo"],
    preco: "",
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
    ficha: [["Modalidade", "Online"], ["Duração", "Consulte"], ["Certificado", "Consulte"]]
  },
  {
    id: "neurociencia",
    foto: "fotos/neurociencia.jpg", fotoAlt: "Mulher estudando e escrevendo num caderno", fotoPos: "50% 40%",
    caminho: "cursos",
    modalidade: "online",
    area: "Curso",
    tipo: "Neurociência",
    titulo: "Neurociência",
    chave: "NEURO",
    resumo: "Entenda como o cérebro funciona, com linguagem simples, e use isso em casa e no trabalho.",
    meta: ["Aulas online", "No seu ritmo"],
    preco: "",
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
    ficha: [["Modalidade", "Online"], ["Duração", "Consulte"], ["Certificado", "Consulte"]]
  },
  /* os três abaixo vieram do artigo e do áudio da Jaqueline (29/12/2026).
     FALTA confirmar: programa, formato, duração, certificado e valor. */
  {
    id: "lideranca-feminina",
    foto: "fotos/lideranca.jpg", fotoAlt: "Mulher caminha sorrindo, confiante", fotoPos: "50% 40%",
    caminho: "cursos", modalidade: "", area: "Curso", tipo: "Liderança",
    titulo: "Liderança Feminina", chave: "LIDERANCA",
    resumo: "Para a mulher que quer ganhar voz, decidir com segurança e conduzir outras pessoas.",
    meta: ["Turmas pelo WhatsApp"],
    preco: "",
    paraQuem: ["Quem quer se posicionar com mais segurança.", "Quem já conduz um grupo, uma equipe ou um projeto.", "Quem quer dar o primeiro passo para liderar."],
    temas: [],
    ficha: [["Formato", "Consulte"], ["Duração", "Consulte"], ["Certificado", "Consulte"]]
  },
  {
    id: "independencia-emocional",
    foto: "fotos/independencia.jpg", fotoAlt: "Mulher pensativa no sofá, com um caderno no colo", fotoPos: "50% 40%",
    caminho: "cursos", modalidade: "", area: "Curso", tipo: "Emoções",
    titulo: "Independência Emocional", chave: "EMOCIONAL",
    resumo: "Entenda o que você sente e aprenda a não depender da aprovação dos outros.",
    meta: ["Turmas pelo WhatsApp"],
    preco: "",
    paraQuem: ["Quem vive para agradar e esquece de si.", "Quem quer entender melhor as próprias emoções.", "Quem está recomeçando e quer se fortalecer."],
    temas: [],
    ficha: [["Formato", "Consulte"], ["Duração", "Consulte"], ["Certificado", "Consulte"]]
  },
  {
    id: "unhas",
    foto: "fotos/unhas.jpg", fotoAlt: "Mulher é atendida na mesa de manicure", fotoPos: "50% 50%",
    caminho: "cursos", modalidade: "", area: "Curso", tipo: "Profissão",
    titulo: "Design de Unhas", chave: "UNHAS",
    resumo: "Aprenda uma profissão e comece a ter a sua própria renda.",
    meta: ["Turmas pelo WhatsApp"],
    preco: "",
    paraQuem: ["Quem quer aprender uma profissão.", "Quem busca uma renda própria.", "Quem já faz unhas e quer melhorar."],
    temas: [],
    ficha: [["Formato", "Consulte"], ["Duração", "Consulte"], ["Certificado", "Consulte"]]
  },
  {
    id: "maes-atipicas",
    foto: "fotos/maes.jpg", fotoAlt: "Mãe abraçada com o filho, que usa fones de ouvido", fotoPos: "50% 30%",
    caminho: "tratamento",
    modalidade: "presencial",
    area: "Tratamento",
    tipo: "Em grupo",
    titulo: "Mães atípicas",
    chave: "MAES",
    resumo: "Quatro encontros para ser ouvida, trocar com outras mães e cuidar de quem cuida.",
    meta: ["4 encontros", "Em grupo"],
    preco: "",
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
    ficha: [["Modalidade", "Presencial"], ["Encontros", "4"], ["Local e datas", "Pelo WhatsApp"]]
  },
  {
    id: "rodas-de-conversa",
    foto: "fotos/roda.jpg", fotoAlt: "Duas mulheres conversam diante do painel do Mulheres em Ação", fotoPos: "50% 45%",
    caminho: "tratamento",
    modalidade: "presencial",
    area: "Acolhimento",
    tipo: "Em grupo",
    titulo: "Rodas de conversa",
    chave: "RODA",
    resumo: "Um círculo seguro para falar e ouvir outras mulheres. Cada uma no seu tempo.",
    meta: ["Em grupo", "Datas no WhatsApp"],
    preco: "",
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
    ficha: [["Modalidade", "Presencial"], ["Formato", "Em grupo"], ["Local e datas", "Pelo WhatsApp"]]
  },
  {
    id: "atendimento",
    foto: "fotos/atendimento.jpg", fotoAlt: "Poltrona ao lado de um abajur aceso", fotoPos: "50% 70%",
    caminho: "tratamento",
    modalidade: "presencial",
    area: "Tratamento",
    tipo: "Individual",
    titulo: "Atendimento individual",
    chave: "ATENDIMENTO",
    resumo: "Sessões de psicanálise só para você, com hora marcada e no seu ritmo.",
    meta: ["Individual", "Com hora marcada"],
    preco: "",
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
    ficha: [["Modalidade", "Presencial"], ["Formato", "Individual"], ["Horários", "Pelo WhatsApp"]]
  },
  {
    id: "palestras",
    foto: "fotos/palestra.jpg", fotoAlt: "Palestra do Mulheres em Ação, com a marca do projeto no telão", fotoPos: "50% 30%",
    caminho: "palestras",
    modalidade: "presencial",
    area: "Para grupos",
    tipo: "Palestra",
    titulo: "Palestras e eventos",
    chave: "PALESTRA",
    resumo: "Leve uma conversa sobre saúde emocional ao seu grupo.",
    meta: ["Para grupos", "Sob convite"],
    preco: "",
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
    ficha: [["Modalidade", "Presencial"], ["Formato", "Palestra ou roda"], ["Agenda", "Pelo WhatsApp"]]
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
  { nome: "Nome da profissional", funcao: "Professora", foto: "", texto: "Dá aulas nos cursos e ajuda as alunas a tirar dúvidas.", instagram: "" },
  { nome: "Nome da profissional", funcao: "Ações sociais", foto: "", texto: "Organiza as ações na comunidade e recebe as voluntárias.", instagram: "" }
];

window.cardPessoa = function (p, i) {
  if (p.nome === "Nome da profissional") return '<article class="pessoa papel surge"><h3>' + p.funcao + '</h3><p>' + p.texto + '</p></article>';
  var inicial = p.nome.trim().charAt(0).toUpperCase();
  var foto = p.foto
    ? '<img src="' + p.foto + '" alt="' + p.nome + '" loading="lazy">'
    : '<span class="inicial">' + inicial + '</span>';
  var insta = p.instagram
    ? '<a class="insta" href="' + p.instagram + '" target="_blank" rel="noopener" aria-label="Instagram de ' + p.nome + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>'
    : '';
  return '<article class="pessoa surge">' +
    '<div class="pessoa-foto ' + '' + '">' + foto + '</div>' +
    '<div class="pessoa-corpo"><span class="funcao">' + p.funcao + '</span>' +
    '<h3>' + p.nome + '</h3><p>' + p.texto + '</p>' + insta + '</div></article>';
};

/* =========================================================
   GALERIA — só fotos de atividades do próprio projeto, aprovadas pela Jaqueline.
   Ponha o arquivo na pasta "fotos" e acrescente uma linha.
   ========================================================= */
window.GALERIA = [
  { foto: "fotos/acao-social.jpg", legenda: "Juntas" },
  { foto: "fotos/encontro.jpg", legenda: "Encontro do projeto" },
  { foto: "fotos/piquenique.jpg", legenda: "Piquenique no Parque Lage" },
  { foto: "fotos/roda.jpg", legenda: "Roda de conversa" }
];
/* ---------- ajudantes ---------- */
window.zap = function (texto) {
  return "https://wa.me/" + window.ZAP + "?text=" + encodeURIComponent(texto);
};
window.zapCurso = function (c) {
  var t = c.breve ? "quero entrar na lista de interesse de " + c.titulo
    : c.caminho === "cursos" ? "quero me inscrever no curso " + c.titulo + ". Pode me passar o valor e a próxima turma?"
    : "quero saber mais sobre " + c.titulo + ". Pode me passar valor e datas?";
  return window.zap("Olá! Vim pelo site e " + t + " [" + c.chave + "]");
};
/* botão principal: compra direta quando houver link de pagamento */
window.acaoCurso = function (c) {
  if (c.comprar) return { texto: "Comprar agora", link: c.comprar };
  return { texto: c.breve ? "Entrar na lista" : c.caminho === "cursos" ? "Quero me inscrever" : c.id === "atendimento" ? "Quero agendar" : c.caminho === "palestras" ? "Quero levar ao meu grupo" : "Quero participar", link: window.zapCurso(c) };
};
window.modalidadeCurso = function (c) { return { online: "Online", presencial: "Presencial" }[c.modalidade] || ""; };

window.ICONES = {
  seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  volta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
  relogio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pessoas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.6c2.3.3 4 2.1 4.5 5"/></svg>',
  tela: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  lugar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28z"/></svg>'
};

window.fotoCurso = function (c) {
  return '<img src="' + c.foto + '" alt="' + c.fotoAlt + '" style="object-position:' + c.fotoPos + '" loading="lazy">';
};
window.cardCurso = function (c) {
  var I = window.ICONES, mod = window.modalidadeCurso(c), acao = window.acaoCurso(c), pag = "curso.html?c=" + c.id;
  return '<article class="card surge"><a class="card-foto" href="' + pag + '" tabindex="-1" aria-hidden="true">' + window.fotoCurso(c) + (mod ? '<span class="selo">' + mod + '</span>' : '') + '</a>' +
    '<div class="card-corpo"><h3><a href="' + pag + '">' + c.titulo + '</a></h3><p>' + c.resumo + '</p>' +
    '<ul class="meta">' + c.meta.map(function (m) { return '<li>' + m + '</li>'; }).join("") + '</ul>' +
    '<p class="preco">' + (c.preco || "Valor pelo WhatsApp") + '</p>' +
    '<div class="card-acoes"><a class="btn btn-cheio btn-pequeno" href="' + acao.link + '" target="_blank" rel="noopener">' + acao.texto + '</a>' +
    '<a class="seta" href="' + pag + '" aria-label="Detalhes de ' + c.titulo + '">Detalhes ' + I.seta + '</a></div></div></article>';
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
