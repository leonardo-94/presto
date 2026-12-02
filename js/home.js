let categorie = [];

annunci.forEach((annuncio) => {
  if (!categorie.includes(annuncio.categoria)) {
    categorie.push(annuncio.categoria);
  }
});

let menuCategorie = document.querySelector("#menuCategorie");
let selectHero = document.querySelector("#selectHero");
let listaCategorie = document.querySelector("#listaCategorie");

categorie.forEach((categoria) => {
  menuCategorie.innerHTML += `<li><a class="dropdown-item" href="annunci.html?categoria=${categoria}">${categoria}</a></li>`;

  selectHero.innerHTML += `<option value="${categoria}">${categoria}</option>`;

  let quanti = annunci.filter((annuncio) => annuncio.categoria == categoria).length;

  listaCategorie.innerHTML += `
    <div class="col-6 col-md-4 col-lg-3">
      <a href="annunci.html?categoria=${categoria}" class="card-categoria">
        <i class="bi ${icone[categoria]}"></i>
        <p>${categoria}</p>
        <small class="text-muted">${quanti} annunci</small>
      </a>
    </div>
  `;
});

let ordinati = [...annunci].sort((a, b) => new Date(b.data) - new Date(a.data));
let ultimi = ordinati.slice(0, 8);

let ultimiAnnunci = document.querySelector("#ultimiAnnunci");

ultimi.forEach((annuncio) => {
  ultimiAnnunci.innerHTML += creaCard(annuncio);
});

let contatori = document.querySelectorAll(".contatore");
let partito = false;

function avviaContatori() {
  contatori.forEach((contatore) => {
    let finale = Number(contatore.getAttribute("data-numero"));
    let attuale = 0;
    let passo = Math.ceil(finale / 100);

    let intervallo = setInterval(() => {
      attuale += passo;
      if (attuale >= finale) {
        attuale = finale;
        clearInterval(intervallo);
      }
      contatore.innerHTML = attuale.toLocaleString("it-IT");
    }, 20);
  });
}

let osservatore = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && partito == false) {
      partito = true;
      avviaContatori();
    }
  });
});

osservatore.observe(document.querySelector(".numeri"));
