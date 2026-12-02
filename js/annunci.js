let annunci = [
  { id: 1, nome: "Fiat Panda 1.2 Lounge", categoria: "Auto", marca: "Fiat", modello: "Panda", prezzo: 6500, condizione: "Usato", citta: "Roma", data: "2026-11-28", img: "https://picsum.photos/seed/panda/600/400", descrizione: "Fiat Panda del 2017, 85.000 km, tagliandi regolari, aria condizionata e radio bluetooth. Ottima per la città." },
  { id: 2, nome: "Volkswagen Golf 2.0 TDI", categoria: "Auto", marca: "Volkswagen", modello: "Golf", prezzo: 14900, condizione: "Usato", citta: "Milano", data: "2026-11-25", img: "https://picsum.photos/seed/golf/600/400", descrizione: "Golf 8 del 2020, unico proprietario, cambio manuale, navigatore e sensori di parcheggio." },
  { id: 3, nome: "Fiat 500 Hybrid", categoria: "Auto", marca: "Fiat", modello: "500", prezzo: 11200, condizione: "Usato", citta: "Torino", data: "2026-11-20", img: "https://picsum.photos/seed/cinquecento/600/400", descrizione: "500 Hybrid del 2021, colore bianco, 30.000 km, perfetta in tutto." },
  { id: 4, nome: "Toyota Yaris Hybrid", categoria: "Auto", marca: "Toyota", modello: "Yaris", prezzo: 18500, condizione: "Nuovo", citta: "Napoli", data: "2026-11-29", img: "https://picsum.photos/seed/yaris/600/400", descrizione: "Toyota Yaris nuova, km zero, cambio automatico, garanzia ufficiale di 5 anni." },
  { id: 5, nome: "Honda SH 125", categoria: "Moto", marca: "Honda", modello: "SH 125", prezzo: 2800, condizione: "Usato", citta: "Roma", data: "2026-11-27", img: "https://picsum.photos/seed/sh125/600/400", descrizione: "Scooter Honda SH 125 del 2019, bauletto incluso, gomme nuove." },
  { id: 6, nome: "Yamaha MT-07", categoria: "Moto", marca: "Yamaha", modello: "MT-07", prezzo: 6200, condizione: "Usato", citta: "Bologna", data: "2026-11-18", img: "https://picsum.photos/seed/mt07/600/400", descrizione: "Yamaha MT-07 del 2020, depotenziabile per patente A2, scarico originale." },
  { id: 7, nome: "Piaggio Vespa Primavera", categoria: "Moto", marca: "Piaggio", modello: "Vespa Primavera", prezzo: 3900, condizione: "Nuovo", citta: "Firenze", data: "2026-11-26", img: "https://picsum.photos/seed/vespa/600/400", descrizione: "Vespa Primavera 125 nuova, colore azzurro, consegna immediata." },
  { id: 8, nome: "iPhone 14 128GB", categoria: "Smartphone", marca: "Apple", modello: "iPhone 14", prezzo: 520, condizione: "Usato", citta: "Milano", data: "2026-11-29", img: "https://picsum.photos/seed/iphone14/600/400", descrizione: "iPhone 14 nero, batteria al 89%, sempre con cover e pellicola. Scatola originale." },
  { id: 9, nome: "iPhone 15 Pro 256GB", categoria: "Smartphone", marca: "Apple", modello: "iPhone 15 Pro", prezzo: 950, condizione: "Nuovo", citta: "Roma", data: "2026-11-24", img: "https://picsum.photos/seed/iphone15/600/400", descrizione: "iPhone 15 Pro nuovo sigillato, colore titanio naturale, con scontrino." },
  { id: 10, nome: "Samsung Galaxy S23", categoria: "Smartphone", marca: "Samsung", modello: "Galaxy S23", prezzo: 480, condizione: "Usato", citta: "Napoli", data: "2026-11-21", img: "https://picsum.photos/seed/s23/600/400", descrizione: "Galaxy S23 verde, perfetto, nessun graffio, caricabatterie incluso." },
  { id: 11, nome: "Xiaomi Redmi Note 13", categoria: "Smartphone", marca: "Xiaomi", modello: "Redmi Note 13", prezzo: 170, condizione: "Nuovo", citta: "Bari", data: "2026-11-15", img: "https://picsum.photos/seed/redmi/600/400", descrizione: "Redmi Note 13 nuovo, 8GB di RAM e 256GB di memoria, dual sim." },
  { id: 12, nome: "MacBook Air M2", categoria: "Informatica", marca: "Apple", modello: "MacBook Air", prezzo: 890, condizione: "Usato", citta: "Torino", data: "2026-11-28", img: "https://picsum.photos/seed/macbook/600/400", descrizione: "MacBook Air M2 del 2023, 8GB RAM, 256GB SSD, pochi cicli di batteria." },
  { id: 13, nome: "Notebook Lenovo IdeaPad 5", categoria: "Informatica", marca: "Lenovo", modello: "IdeaPad 5", prezzo: 450, condizione: "Usato", citta: "Bologna", data: "2026-11-22", img: "https://picsum.photos/seed/lenovo/600/400", descrizione: "Lenovo IdeaPad 5, Ryzen 5, 16GB RAM, ottimo per studio e lavoro." },
  { id: 14, nome: "Monitor Samsung 27 pollici", categoria: "Informatica", marca: "Samsung", modello: "Odyssey G5", prezzo: 210, condizione: "Nuovo", citta: "Milano", data: "2026-11-19", img: "https://picsum.photos/seed/monitor/600/400", descrizione: "Monitor curvo 27 pollici 144Hz, perfetto per giocare. Mai usato." },
  { id: 15, nome: "PlayStation 5", categoria: "Informatica", marca: "Sony", modello: "PlayStation 5", prezzo: 380, condizione: "Usato", citta: "Firenze", data: "2026-11-27", img: "https://picsum.photos/seed/ps5/600/400", descrizione: "PS5 con lettore, due controller e tre giochi inclusi." },
  { id: 16, nome: "Lavatrice Samsung 9kg", categoria: "Elettrodomestici", marca: "Samsung", modello: "EcoBubble", prezzo: 290, condizione: "Usato", citta: "Roma", data: "2026-11-16", img: "https://picsum.photos/seed/lavatrice/600/400", descrizione: "Lavatrice 9kg classe A, funzionante, la vendo per trasloco." },
  { id: 17, nome: "Frigorifero Whirlpool", categoria: "Elettrodomestici", marca: "Whirlpool", modello: "W7X", prezzo: 420, condizione: "Nuovo", citta: "Bari", data: "2026-11-23", img: "https://picsum.photos/seed/frigo/600/400", descrizione: "Frigorifero combinato No Frost, nuovo con imballo e garanzia." },
  { id: 18, nome: "Macchina caffè De'Longhi", categoria: "Elettrodomestici", marca: "De'Longhi", modello: "Magnifica S", prezzo: 230, condizione: "Usato", citta: "Napoli", data: "2026-11-29", img: "https://picsum.photos/seed/caffe/600/400", descrizione: "Macchina per caffè automatica, macina i chicchi, appena decalcificata." },
  { id: 19, nome: "Divano 3 posti grigio", categoria: "Arredamento", marca: "Ikea", modello: "Kivik", prezzo: 250, condizione: "Usato", citta: "Milano", data: "2026-11-17", img: "https://picsum.photos/seed/divano/600/400", descrizione: "Divano Ikea Kivik 3 posti, fodera lavabile, ritiro a carico dell'acquirente." },
  { id: 20, nome: "Tavolo in legno allungabile", categoria: "Arredamento", marca: "Artigianale", modello: "Tavolo rovere", prezzo: 340, condizione: "Usato", citta: "Firenze", data: "2026-11-14", img: "https://picsum.photos/seed/tavolo/600/400", descrizione: "Tavolo in rovere massello, allungabile fino a 8 posti." },
  { id: 21, nome: "Bicicletta da corsa Bianchi", categoria: "Sport", marca: "Bianchi", modello: "Via Nirone 7", prezzo: 780, condizione: "Usato", citta: "Torino", data: "2026-11-26", img: "https://picsum.photos/seed/bianchi/600/400", descrizione: "Bici da corsa in alluminio, taglia 55, gruppo Shimano 105." },
  { id: 22, nome: "Tapis roulant pieghevole", categoria: "Sport", marca: "Decathlon", modello: "Run 100", prezzo: 190, condizione: "Usato", citta: "Bologna", data: "2026-11-13", img: "https://picsum.photos/seed/tapis/600/400", descrizione: "Tapis roulant pieghevole, velocità massima 13 km/h, poco usato." },
  { id: 23, nome: "Giacca North Face", categoria: "Abbigliamento", marca: "The North Face", modello: "Nuptse", prezzo: 160, condizione: "Usato", citta: "Roma", data: "2026-11-25", img: "https://picsum.photos/seed/giacca/600/400", descrizione: "Piumino Nuptse taglia M, colore nero, usato una sola stagione." },
  { id: 24, nome: "Scarpe Nike Air Max", categoria: "Abbigliamento", marca: "Nike", modello: "Air Max 90", prezzo: 85, condizione: "Nuovo", citta: "Bari", data: "2026-11-28", img: "https://picsum.photos/seed/airmax/600/400", descrizione: "Nike Air Max 90 numero 42, nuove con scatola." }
];

let icone = {
  "Auto": "bi-car-front",
  "Moto": "bi-bicycle",
  "Smartphone": "bi-phone",
  "Informatica": "bi-laptop",
  "Elettrodomestici": "bi-plug",
  "Arredamento": "bi-lamp",
  "Sport": "bi-trophy",
  "Abbigliamento": "bi-bag"
};

function formattaPrezzo(numero) {
  return numero.toLocaleString("it-IT") + " €";
}

function formattaData(data) {
  let d = new Date(data);
  return d.toLocaleDateString("it-IT");
}

function creaCard(annuncio) {
  return `
    <div class="col-12 col-sm-6 col-lg-4 col-xxl-3">
      <div class="card card-annuncio h-100">
        <div class="contenitore-img">
          <img src="${annuncio.img}" class="card-img-top" alt="${annuncio.nome}">
          <span class="badge badge-condizione ${annuncio.condizione == "Nuovo" ? "bg-success" : "bg-secondary"}">${annuncio.condizione}</span>
        </div>
        <div class="card-body d-flex flex-column">
          <p class="categoria-card mb-1"><i class="bi ${icone[annuncio.categoria]}"></i> ${annuncio.categoria}</p>
          <h5 class="card-title">${annuncio.nome}</h5>
          <p class="text-muted small mb-2">${annuncio.marca} · ${annuncio.modello}</p>
          <p class="prezzo mb-3">${formattaPrezzo(annuncio.prezzo)}</p>
          <div class="d-flex justify-content-between align-items-center mt-auto">
            <small class="text-muted"><i class="bi bi-geo-alt"></i> ${annuncio.citta}</small>
            <a href="dettaglio.html?id=${annuncio.id}" class="btn btn-sm btn-presto">Dettagli</a>
          </div>
        </div>
      </div>
    </div>
  `;
}
