let menuCategorie = document.querySelector("#menuCategorie");
let contenuto = document.querySelector("#contenuto");
let correlati = document.querySelector("#correlati");

let categorie = [];

annunci.forEach((annuncio) => {
  if (!categorie.includes(annuncio.categoria)) {
    categorie.push(annuncio.categoria);
    menuCategorie.innerHTML += `<li><a class="dropdown-item" href="annunci.html?categoria=${annuncio.categoria}">${annuncio.categoria}</a></li>`;
  }
});

let parametri = new URLSearchParams(window.location.search);
let id = Number(parametri.get("id"));

let annuncio = annunci.find((elemento) => elemento.id == id);

if (!annuncio) {
  contenuto.innerHTML = `
    <div class="nessun-risultato">
      <i class="bi bi-exclamation-circle"></i>
      <h4 class="mt-3">Annuncio non trovato</h4>
      <a href="annunci.html" class="btn btn-presto mt-3">Torna agli annunci</a>
    </div>
  `;
} else {
  document.title = annuncio.nome + " - Presto Leonardo Voglino";

  contenuto.innerHTML = `
    <nav class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="index.html">Home</a></li>
        <li class="breadcrumb-item"><a href="annunci.html?categoria=${annuncio.categoria}">${annuncio.categoria}</a></li>
        <li class="breadcrumb-item active">${annuncio.nome}</li>
      </ol>
    </nav>
    <div class="row g-4">
      <div class="col-12 col-lg-7">
        <img src="${annuncio.img.replace("600/400", "1000/700")}" class="img-dettaglio" alt="${annuncio.nome}">
      </div>
      <div class="col-12 col-lg-5">
        <div class="box-dettaglio">
          <span class="badge ${annuncio.condizione == "Nuovo" ? "bg-success" : "bg-secondary"} mb-2">${annuncio.condizione}</span>
          <h1 class="h3 fw-bold">${annuncio.nome}</h1>
          <p class="prezzo fs-2">${formattaPrezzo(annuncio.prezzo)}</p>
          <ul class="list-unstyled">
            <li class="mb-2"><i class="bi ${icone[annuncio.categoria]}"></i> <strong>Categoria:</strong> ${annuncio.categoria}</li>
            <li class="mb-2"><i class="bi bi-tag"></i> <strong>Marca:</strong> ${annuncio.marca}</li>
            <li class="mb-2"><i class="bi bi-box"></i> <strong>Modello:</strong> ${annuncio.modello}</li>
            <li class="mb-2"><i class="bi bi-geo-alt"></i> <strong>Città:</strong> ${annuncio.citta}</li>
            <li class="mb-2"><i class="bi bi-calendar"></i> <strong>Pubblicato il:</strong> ${formattaData(annuncio.data)}</li>
          </ul>
          <h5 class="mt-4">Descrizione</h5>
          <p>${annuncio.descrizione}</p>
          <button class="btn btn-presto w-100 py-2" data-bs-toggle="modal" data-bs-target="#modaleContatto">
            <i class="bi bi-chat-dots"></i> Contatta il venditore
          </button>
        </div>
      </div>
    </div>
  `;

  let simili = annunci.filter((elemento) => elemento.categoria == annuncio.categoria && elemento.id != annuncio.id).slice(0, 4);

  if (simili.length > 0) {
    correlati.innerHTML = `<h2 class="titolo-sezione">Annunci simili</h2><div class="row g-4" id="listaSimili"></div>`;
    let listaSimili = document.querySelector("#listaSimili");
    simili.forEach((elemento) => {
      listaSimili.innerHTML += creaCard(elemento);
    });
  }
}

let formContatto = document.querySelector("#formContatto");
let messaggioInviato = document.querySelector("#messaggioInviato");

formContatto.addEventListener("submit", (event) => {
  event.preventDefault();
  formContatto.classList.add("d-none");
  messaggioInviato.classList.remove("d-none");
});
