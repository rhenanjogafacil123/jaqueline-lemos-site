/* Fotos da obra (enviadas pela Jaqueline em 29/12/2026). Para incluir uma, ponha em fotos/obra e acrescente uma linha. */
window.OBRA = {
  "antes": [
    {
      "foto": "fotos/obra/terreno.jpg",
      "legenda": "O corredor no começo",
      "pos": "50% 50%"
    },
    {
      "foto": "fotos/obra/teto-infiltrado.jpg",
      "legenda": "Teto com infiltração",
      "pos": "50% 35%"
    },
    {
      "foto": "fotos/obra/teto-reboco.jpg",
      "legenda": "Reboco caindo",
      "pos": "50% 30%"
    },
    {
      "foto": "fotos/obra/banheiro-antigo.jpg",
      "legenda": "Banheiro antigo",
      "pos": "50% 45%"
    },
    {
      "foto": "fotos/obra/cozinha.jpg",
      "legenda": "Cozinha antes da reforma",
      "pos": "50% 50%"
    },
    {
      "foto": "fotos/obra/entrada.jpg",
      "legenda": "Área de entrada",
      "pos": "50% 55%"
    }
  ],
  "andando": [
    {
      "foto": "fotos/obra/piso.jpg",
      "legenda": "Quebrando o piso",
      "pos": "50% 40%"
    },
    {
      "foto": "fotos/obra/entulho.jpg",
      "legenda": "Retirando o entulho",
      "pos": "50% 50%"
    },
    {
      "foto": "fotos/obra/material.jpg",
      "legenda": "Material chegando",
      "pos": "30% 60%"
    },
    {
      "foto": "fotos/obra/contrapiso.jpg",
      "legenda": "Reboco e contrapiso",
      "pos": "50% 55%"
    },
    {
      "foto": "fotos/obra/vigas.jpg",
      "legenda": "Levantando o telhado",
      "pos": "50% 40%"
    },
    {
      "foto": "fotos/obra/tapume.jpg",
      "legenda": "Fechando a passagem",
      "pos": "50% 50%"
    },
    {
      "foto": "fotos/obra/pia.jpg",
      "legenda": "Pia nova no lugar",
      "pos": "50% 50%"
    },
    {
      "foto": "fotos/obra/laje.jpg",
      "legenda": "Protegendo a laje",
      "pos": "55% 55%"
    },
    {
      "foto": "fotos/obra/laje-perto.jpg",
      "legenda": "Acabamento na laje",
      "pos": "50% 50%"
    },
    {
      "foto": "fotos/obra/pintura.jpg",
      "legenda": "Pintando as salas",
      "pos": "50% 40%"
    }
  ],
  "pronto": [
    {
      "foto": "fotos/obra/sala-nova.jpg",
      "legenda": "Sala nova",
      "pos": "40% 50%"
    },
    {
      "foto": "fotos/obra/atendimento.jpg",
      "legenda": "Sala de atendimento",
      "pos": "35% 60%"
    },
    {
      "foto": "fotos/obra/sala-de-aula.jpg",
      "legenda": "Sala de aula montada",
      "pos": "55% 60%"
    },
    {
      "foto": "fotos/obra/porta-vidro.jpg",
      "legenda": "Porta de vidro no banheiro",
      "pos": "50% 45%"
    }
  ]
};

(function () {
  var fontes = Object.assign({}, window.OBRA, window.FEITOS), albuns = {};
  document.querySelectorAll("[data-etapa]").forEach(function (el) {
    var sec = el.closest("section").id, lista = albuns[sec] = albuns[sec] || [];
    el.innerHTML = fontes[el.dataset.etapa].map(function (f) {
      var i = lista.push(f) - 1, r = f.r ? ' style="--r:' + f.r + '"' : '';
      return '<button class="obra-foto surge" data-i="' + i + '"' + r + ' aria-label="Ampliar: ' + f.legenda + '">' +
        '<img src="' + f.foto + '" alt="' + f.legenda + '" style="object-position:' + f.pos + '" loading="lazy"><span>' + f.legenda + '</span></button>';
    }).join("");
  });
  var dlg = document.getElementById("ampliada-obra"), atual = 0, todas = [];
  function mostrar(i) {
    atual = (i + todas.length) % todas.length;
    var f = todas[atual], img = dlg.querySelector("img");
    img.src = f.foto; img.alt = f.legenda;
    dlg.querySelector("p").textContent = f.legenda + " · " + (atual + 1) + " de " + todas.length;
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button.obra-foto"); if (!b) return;
    todas = albuns[b.closest("section").id];
    mostrar(+b.dataset.i); dlg.showModal();
  });
  dlg.querySelector(".fechar").onclick = function () { dlg.close(); };
  dlg.querySelector(".ant").onclick = function () { mostrar(atual - 1); };
  dlg.querySelector(".prox").onclick = function () { mostrar(atual + 1); };
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") mostrar(atual - 1); if (e.key === "ArrowRight") mostrar(atual + 1); });
})();
