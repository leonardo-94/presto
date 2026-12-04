let cerca = document.querySelector("#cerca");
let cercaNav = document.querySelector("#cercaNav");
let formNav = document.querySelector("#formNav");
let filtroCategorie = document.querySelector("#filtroCategorie");
let filtroMarca = document.querySelector("#filtroMarca");
let filtroModello = document.querySelector("#filtroModello");
let prezzoMin = document.querySelector("#prezzoMin");
let prezzoMax = document.querySelector("#prezzoMax");
let rangePrezzo = document.querySelector("#rangePrezzo");
let valoreRange = document.querySelector("#valoreRange");
let checkCondizione = document.querySelectorAll(".filtro-condizione");
let filtroCitta = document.querySelector("#filtroCitta");
let ordina = document.querySelector("#ordina");
let resetFiltri = document.querySelector("#resetFiltri");
let listaAnnunci = document.querySelector("#listaAnnunci");
let numeroRisultati = document.querySelector("#numeroRisultati");
let menuCategorie = document.querySelector("#menuCategorie");

let categorie = [];
let citta = [];

annunci.forEach((annuncio) => {
  if (!categorie.includes(annuncio.categoria)) {
    categorie.push(annuncio.categoria);
  }
  if (!citta.includes(annuncio.citta)) {
    citta.push(annuncio.citta);
  }
});

citta.sort();

let prezzi = annunci.map((annuncio) => annuncio.prezzo);
let prezzoMassimo = Math.ceil(Math.max(...prezzi) / 100) * 100;

rangePrezzo.max = prezzoMassimo;
rangePrezzo.value = prezzoMassimo;
valoreRange.innerHTML = formattaPrezzo(prezzoMassimo);

filtroCategorie.innerHTML = `
  <div class="form-check">
    <input class="form-check-input" type="radio" name="categoria" id="tutte" value="" checked>
    <label class="form-check-label" for="tutte">Tutte</label>
  </div>
`;

categorie.forEach((categoria) => {
  filtroCategorie.innerHTML += `
    <div class="form-check">
      <input class="form-check-input" type="radio" name="categoria" id="${categoria}" value="${categoria}">
      <label class="form-check-label" for="${categoria}">${categoria}</label>
    </div>
  `;
  menuCategorie.innerHTML += `<li><a class="dropdown-item" href="annunci.html?categoria=${categoria}">${categoria}</a></li>`;
});

citta.forEach((nome) => {
  filtroCitta.innerHTML += `<option value="${nome}">${nome}</option>`;
});

function categoriaScelta() {
  let scelta = document.querySelector('input[name="categoria"]:checked');
  return scelta.value;
}

function aggiornaMarche() {
  let categoria = categoriaScelta();
  let marche = [];

  annunci.forEach((annuncio) => {
    if ((categoria == "" || annuncio.categoria == categoria) && !marche.includes(annuncio.marca)) {
      marche.push(annuncio.marca);
    }
  });

  marche.sort();

  filtroMarca.innerHTML = `<option value="">Tutte le marche</option>`;
  marche.forEach((marca) => {
    filtroMarca.innerHTML += `<option value="${marca}">${marca}</option>`;
  });

  aggiornaModelli();
}

function aggiornaModelli() {
  let categoria = categoriaScelta();
  let marca = filtroMarca.value;
  let modelli = [];

  annunci.forEach((annuncio) => {
    if ((categoria == "" || annuncio.categoria == categoria) && (marca == "" || annuncio.marca == marca) && !modelli.includes(annuncio.modello)) {
      modelli.push(annuncio.modello);
    }
  });

  modelli.sort();

  filtroModello.innerHTML = `<option value="">Tutti i modelli</option>`;
  modelli.forEach((modello) => {
    filtroModello.innerHTML += `<option value="${modello}">${modello}</option>`;
  });
}

function filtra() {
  let testo = cerca.value.toLowerCase().trim();
  let categoria = categoriaScelta();
  let marca = filtroMarca.value;
  let modello = filtroModello.value;
  let minimo = Number(prezzoMin.value) || 0;
  let massimo = Number(prezzoMax.value) || Number(rangePrezzo.value);
  let cittaScelta = filtroCitta.value;

  let condizioni = [];
  checkCondizione.forEach((check) => {
    if (check.checked) {
      condizioni.push(check.value);
    }
  });

  let risultati = annunci.filter((annuncio) => {
    let testoAnnuncio = (annuncio.nome + " " + annuncio.marca + " " + annuncio.modello).toLowerCase();

    if (testo != "" && !testoAnnuncio.includes(testo)) return false;
    if (categoria != "" && annuncio.categoria != categoria) return false;
    if (marca != "" && annuncio.marca != marca) return false;
    if (modello != "" && annuncio.modello != modello) return false;
    if (annuncio.prezzo < minimo || annuncio.prezzo > massimo) return false;
    if (condizioni.length > 0 && !condizioni.includes(annuncio.condizione)) return false;
    if (cittaScelta != "" && annuncio.citta != cittaScelta) return false;

    return true;
  });

  if (ordina.value == "recenti") {
    risultati.sort((a, b) => new Date(b.data) - new Date(a.data));
  } else if (ordina.value == "prezzoCrescente") {
    risultati.sort((a, b) => a.prezzo - b.prezzo);
  } else if (ordina.value == "prezzoDecrescente") {
    risultati.sort((a, b) => b.prezzo - a.prezzo);
  } else if (ordina.value == "az") {
    risultati.sort((a, b) => a.nome.localeCompare(b.nome));
  } else if (ordina.value == "za") {
    risultati.sort((a, b) => b.nome.localeCompare(a.nome));
  }

  mostraAnnunci(risultati);
}

function mostraAnnunci(lista) {
  listaAnnunci.innerHTML = "";

  if (lista.length == 1) {
    numeroRisultati.innerHTML = "1 annuncio trovato";
  } else {
    numeroRisultati.innerHTML = lista.length + " annunci trovati";
  }

  if (lista.length == 0) {
    listaAnnunci.innerHTML = `
      <div class="col-12 nessun-risultato">
        <i class="bi bi-emoji-frown"></i>
        <h5 class="mt-3">Nessun annuncio trovato</h5>
        <p>Prova a cambiare i filtri o a cercare un'altra parola.</p>
      </div>
    `;
    return;
  }

  lista.forEach((annuncio) => {
    listaAnnunci.innerHTML += creaCard(annuncio);
  });
}

function leggiUrl() {
  let parametri = new URLSearchParams(window.location.search);
  let testo = parametri.get("cerca");
  let categoria = parametri.get("categoria");

  if (testo) {
    cerca.value = testo;
    cercaNav.value = testo;
  }

  if (categoria) {
    let radio = document.querySelector(`input[name="categoria"][value="${categoria}"]`);
    if (radio) {
      radio.checked = true;
    }
  }
}

filtroCategorie.addEventListener("change", () => {
  aggiornaMarche();
  filtra();
});

filtroMarca.addEventListener("change", () => {
  aggiornaModelli();
  filtra();
});

filtroModello.addEventListener("change", filtra);
cerca.addEventListener("input", () => {
  cercaNav.value = cerca.value;
  filtra();
});
prezzoMin.addEventListener("input", filtra);
prezzoMax.addEventListener("input", () => {
  if (prezzoMax.value != "") {
    rangePrezzo.value = prezzoMax.value;
    valoreRange.innerHTML = formattaPrezzo(Number(prezzoMax.value));
  }
  filtra();
});
rangePrezzo.addEventListener("input", () => {
  prezzoMax.value = rangePrezzo.value;
  valoreRange.innerHTML = formattaPrezzo(Number(rangePrezzo.value));
  filtra();
});
checkCondizione.forEach((check) => {
  check.addEventListener("change", filtra);
});
filtroCitta.addEventListener("change", filtra);
ordina.addEventListener("change", filtra);

formNav.addEventListener("submit", (event) => {
  event.preventDefault();
  cerca.value = cercaNav.value;
  filtra();
});

resetFiltri.addEventListener("click", () => {
  cerca.value = "";
  cercaNav.value = "";
  document.querySelector("#tutte").checked = true;
  prezzoMin.value = "";
  prezzoMax.value = "";
  rangePrezzo.value = prezzoMassimo;
  valoreRange.innerHTML = formattaPrezzo(prezzoMassimo);
  checkCondizione.forEach((check) => {
    check.checked = false;
  });
  filtroCitta.value = "";
  ordina.value = "recenti";
  aggiornaMarche();
  filtra();
});

leggiUrl();
aggiornaMarche();
filtra();
