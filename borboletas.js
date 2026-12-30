/* borboletas do testemunho: voam de um lado pro outro e pousam na borda do card */
(function () {
  var card = document.querySelector(".testemunho");
  if (!card) return;
  // pontos de pouso na borda (% da largura, % da altura)
  var pousos = [[14, 0], [34, 0], [56, 0], [100, 18], [100, 52], [100, 78], [66, 100], [38, 100], [12, 100], [0, 76], [0, 46], [0, 22]];
  var cores = [["#f6b08a", "#e98a9b"], ["#e98a9b", "#a83058"], ["#f2b84b", "#f6b08a"], ["#f4a6b8", "#d8697f"]];
  var parado = matchMedia("(prefers-reduced-motion: reduce)").matches, ocupados = [], visivel = false, lista = [];

  function asa(c) {
    return '<path d="M1 -2C8 -24 30 -22 25 -6C23 2 10 4 1 0Z" fill="' + c[0] + '"/><path d="M1 1C14 0 24 10 16 17C9 23 2 12 1 3Z" fill="' + c[1] + '"/><circle cx="16" cy="-9" r="3" fill="#fff" opacity=".85"/>';
  }
  function vaga() {
    var livres = pousos.map(function (p, i) { return i; }).filter(function (i) { return ocupados.indexOf(i) < 0; });
    return livres[Math.floor(Math.random() * livres.length)];
  }
  function por(b, i) { b.el.style.left = pousos[i][0] + "%"; b.el.style.top = pousos[i][1] + "%"; b.em = i; }

  cores.forEach(function (c, n) {
    var el = document.createElement("span");
    el.className = "bicho";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<svg viewBox="-30 -26 60 52"><g transform="scale(-1 1)"><g class="asa">' + asa(c) + '</g></g><g class="asa">' + asa(c) +
      '</g><path d="M0 -8V12" stroke="#3a1020" stroke-width="3" stroke-linecap="round"/><path d="M0 -8Q-3 -16 -8 -18M0 -8Q3 -16 8 -18" stroke="#3a1020" stroke-width="1.3" fill="none"/></svg>';
    card.appendChild(el);
    var b = { el: el, em: 0 }, i = [1, 4, 8, 10][n];
    ocupados[n] = i; por(b, i);
    el.style.rotate = [-18, 20, 12, -22][n] + "deg";
    lista.push(b);
  });
  if (parado || !card.animate) return;

  function voar(b, n) {
    if (!visivel || document.hidden) { b.espera = setTimeout(function () { voar(b, n); }, 800); return; }
    var de = pousos[b.em], i = vaga(), para = pousos[i];
    ocupados[n] = i;
    // ponto do meio do voo, para a curva nao ser uma linha reta
    var meio = [(de[0] + para[0]) / 2 + (Math.random() * 24 - 12), Math.max(-4, Math.min(104, (de[1] + para[1]) / 2 + (Math.random() * 36 - 18)))];
    var lado = para[0] >= de[0] ? 1 : -1, tempo = 3200 + Math.random() * 1800;
    b.el.classList.add("voando");
    var v = b.el.animate([
      { left: de[0] + "%", top: de[1] + "%", rotate: "0deg" },
      { left: meio[0] + "%", top: meio[1] + "%", rotate: (lado * 34) + "deg", offset: .5 },
      { left: para[0] + "%", top: para[1] + "%", rotate: (lado * -16) + "deg" }
    ], { duration: tempo, easing: "ease-in-out" });
    por(b, i);
    b.el.style.rotate = (lado * -16) + "deg";
    v.onfinish = function () {
      b.el.classList.remove("voando");
      setTimeout(function () { voar(b, n); }, 3500 + Math.random() * 5000);
    };
  }
  new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; }).observe(card);
  lista.forEach(function (b, n) { setTimeout(function () { voar(b, n); }, 900 + n * 1100); });
})();
