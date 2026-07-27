const CONTACT = {
  phone: "0750877175",
  phoneHref: "+40750877175",
  email: "proservicetmt@gmail.com",
  whatsapp: "40750877175"
};

const categories = [
  { id: "excavatoare", name: "Excavatoare", icon: "EX" },
  { id: "excavatoare-pe-roti", name: "Excavatoare pe roti", icon: "ER" },
  { id: "mini-excavatoare", name: "Mini excavatoare", icon: "ME" },
  { id: "buldoexcavatoare", name: "Buldoexcavatoare", icon: "BE" },
  { id: "buldozere", name: "Buldozere", icon: "BD" },
  { id: "configuratii-la-comanda", name: "Configuratii la comanda", icon: "CC" }
];

const products = [
  product({
    slug: "cat-d6g2-xl",
    category: "buldozere",
    brand: "Caterpillar",
    model: "D6G2 XL",
    title: "Buldozer CAT D6G2 XL",
    year: 2023,
    hours: 1000,
    price: 80000,
    condition: "Utilizat",
    status: "La comanda",
    availability: "Adus pe comanda in 40 zile cu 30% avans.",
    warranty: "Verificare tehnica la livrare",
    weight: "16,3-16,9 t",
    power: "119 kW / 160 CP",
    capacity: "Lama 3,3 m3",
    description:
      "Buldozer CAT D6G2 XL pentru lucrari grele, disponibil la comanda cu avans si livrare planificata.",
    specs: [
      ["Motor", "Caterpillar 3306, 6 cilindri turbo diesel"],
      ["Capacitate cilindrica", "10,5 litri"],
      ["Latime lama", "3,2-3,8 m"],
      ["Viteza maxima", "10,8 km/h"],
      ["Rezervor combustibil", "320 litri"]
    ],
    features: ["Senile metalice", "Lama frontala", "Ripper spate", "Configuratie XL"]
  }),
  product({
    slug: "doosan-dx225lca",
    category: "excavatoare",
    brand: "Doosan",
    model: "DX225LCA",
    title: "Doosan DX225LCA",
    year: 2024,
    hours: 0,
    price: 110000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie completa",
    weight: "22.000-23.500 kg",
    power: "115-124 kW / 156-168 CP",
    capacity: "1,0-1,2 m3",
    description:
      "Excavator Doosan DX225LCA cu echipare europeana, certificat CE si garantie completa.",
    specs: [
      ["Motor", "Doosan DL06, 6 cilindri turbo diesel"],
      ["Norma emisii", "Stage V / Euro V, DPF + SCR/AdBlue"],
      ["Adancime sapare", "6,6-6,7 m"],
      ["Raza sapare", "9,9-10 m"],
      ["Forta cupa", "149 kN"],
      ["Forta brat", "107 kN"],
      ["Rezervor combustibil", "400 litri"],
      ["Sistem hidraulic", "2 x 206 l/min, 343 bar"]
    ],
    features: ["AC si incalzire", "Camera spate", "Monitor LCD", "Instalatie picon", "Joystick-uri proportionale", "Certificat CE"]
  }),
  product({
    slug: "cat-336d2l",
    category: "excavatoare",
    brand: "Caterpillar",
    model: "336D2L",
    title: "Caterpillar 336D2L",
    year: 2025,
    hours: 0,
    price: 180000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie producator/importator",
    weight: "36.000-37.500 kg",
    power: "205 kW / 275 CP",
    capacity: "1,6-2,1 m3",
    description:
      "Excavator CAT 336D2L nou, versiune europeana Stage V, pregatit pentru lucrari grele.",
    specs: [
      ["Motor", "Caterpillar C7.1 Turbo Diesel, 6 cilindri"],
      ["Emisii", "Stage V, AdBlue/DEF, DPF, CE"],
      ["Adancime sapare", "pana la 7,4 m"],
      ["Raza sapare", "11 m"],
      ["Forta cupa", "230 kN"],
      ["Rezervor combustibil", "aprox. 620 litri"],
      ["Debit pompe", "2 x 280 l/min"],
      ["Presiune hidraulica", "pana la 350 bar"]
    ],
    features: ["Cabina ROPS/FOPS", "AC", "Camera spate", "Monitor color", "Scaun pneumatic", "Instalatie picon/foarfeca", "LED"]
  }),
  product({
    slug: "cat-336-gc",
    category: "excavatoare",
    brand: "Caterpillar",
    model: "336 GC",
    title: "Caterpillar 336 GC",
    year: 2025,
    hours: 0,
    price: 175000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie producator/importator",
    weight: "35.500-37.500 kg",
    power: "225 kW / 302 CP",
    capacity: "1,54-2,20 m3",
    description:
      "CAT 336 GC nou, configuratie europeana Stage V, cu DPF, AdBlue si certificat CE.",
    specs: [
      ["Motor", "Caterpillar C7.1, 6 cilindri"],
      ["Lungime transport", "aprox. 11,2 m"],
      ["Adancime sapare", "aprox. 7,3 m"],
      ["Raza sapare", "aprox. 10,7 m"],
      ["Forta cupa", "aprox. 209 kN"],
      ["Rezervor combustibil", "aprox. 600 litri"],
      ["Rezervor AdBlue", "aprox. 80 litri"]
    ],
    features: ["ROPS/FOPS", "AC", "Monitor LCD", "Camera spate", "Scaun suspensie", "LED", "Power/Eco", "Ralanti automat"]
  }),
  product({
    slug: "cat-306e2",
    category: "mini-excavatoare",
    brand: "Caterpillar",
    model: "306E2",
    title: "Caterpillar 306E2",
    year: 2025,
    hours: 0,
    price: 48000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie producator/importator",
    weight: "6.000-6.200 kg",
    power: "41,7 kW / 56 CP",
    capacity: "0,18-0,25 m3",
    description:
      "Mini excavator CAT 306E2 nou, versiune europeana, potrivit pentru lucrari urbane si santiere compacte.",
    specs: [
      ["Motor", "Caterpillar C2.4 Turbo Diesel"],
      ["Emisii", "Stage V, DPF, AdBlue/SCR, CE"],
      ["Adancime sapare", "3.850 mm"],
      ["Raza sapare", "6.250 mm"],
      ["Forta cupa", "52 kN"],
      ["Latime utilaj", "1.980 mm"],
      ["Rezervor combustibil", "130 litri"]
    ],
    features: ["Cabina ROPS/FOPS", "AC si incalzire", "Afisaj digital", "Hidraulica auxiliara", "Senile otel", "LED", "Lama frontala"]
  }),
  product({
    slug: "cat-305-5e2",
    category: "mini-excavatoare",
    brand: "Caterpillar",
    model: "305.5E2",
    title: "Caterpillar 305.5E2",
    year: 2025,
    hours: 0,
    price: 48000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie producator/importator",
    weight: "5.540 kg",
    power: "34,1 kW / 45,7 CP",
    capacity: "0,18-0,22 m3",
    description:
      "Mini excavator CAT 305.5E2 nou, echipare europeana, cu linie hidraulica auxiliara si lama frontala.",
    specs: [
      ["Motor", "Caterpillar C2.4 DI Turbo Diesel"],
      ["Emisii", "Stage V, DPF, AdBlue/SCR, CE"],
      ["Adancime sapare", "3.720 mm"],
      ["Raza sapare", "6.000 mm"],
      ["Forta cupa", "43 kN"],
      ["Presiune hidraulica", "245 bar"],
      ["Debit pompa", "150 l/min"]
    ],
    features: ["ROPS/FOPS", "AC", "Joystick-uri ergonomice", "Monitor digital", "LED", "Senile cauciuc", "Compatibil picon/foreza/graifer"]
  }),
  product({
    slug: "develon-dx225lca",
    category: "excavatoare",
    brand: "DEVELON",
    model: "DX225LCA",
    title: "DEVELON DX225LCA",
    year: 2025,
    hours: 0,
    price: 98000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Prin dealer oficial european",
    weight: "22.500 kg",
    power: "127,9 kW / 174 CP",
    capacity: "0,92-1,28 m3",
    description:
      "DEVELON DX225LCA nou, 2025, cu PIN verificabil si echipare europeana cu DPF, SCR, DOC si AdBlue.",
    specs: [
      ["PIN", "DXCCEMB0K80026215"],
      ["Motor", "DEVELON DL06B-C3, 6 cilindri"],
      ["Cilindree", "aprox. 5,9 litri"],
      ["Debit hidraulic", "2 x 210 l/min"],
      ["Presiune", "343 bar / Power Boost 373 bar"],
      ["Adancime sapare", "6.620 mm"],
      ["Raza excavare", "9.730 mm"],
      ["Rezervor combustibil", "400 litri"]
    ],
    features: ["DPF", "SCR", "DOC", "AdBlue", "Control electronic hidraulic", "Dealer oficial european"]
  }),
  product({
    slug: "buldoexcavator-4x4-premium",
    category: "configuratii-la-comanda",
    brand: "Model Premium",
    model: "Buldoexcavator 4x4 2025",
    title: "Buldoexcavator 4x4 Premium 2025",
    year: 2025,
    hours: 0,
    price: 34000,
    fromPrice: true,
    condition: "Nou",
    status: "La comanda",
    availability: "Configuratie la comanda, pret in functie de motorizare si dotari.",
    warranty: "12-24 luni",
    weight: "8.000-9.500 kg",
    power: "100-120 CP",
    capacity: "1,0-1,2 m3",
    description:
      "Buldoexcavator 4x4 configurabil, cu motorizari Yuchai, Weichai, Cummins sau Perkins.",
    specs: [
      ["Origine", "China"],
      ["Certificare", "CE, declaratie de conformitate"],
      ["Transmisie", "4x4, Power Shuttle, 4 fata / 4 spate"],
      ["Debit hidraulic", "150-170 l/min"],
      ["Adancime excavare", "4.200-4.500 mm"],
      ["Raza maxima", "pana la 5.600 mm"],
      ["Latime", "2.250-2.350 mm"]
    ],
    features: ["Cupă 4 in 1 optional", "Picon", "Burghiu", "Furci paleti", "Camera 360 optional", "Joystick hidraulic"]
  }),
  product({
    slug: "jcb-3cx-4x4",
    category: "buldoexcavatoare",
    brand: "JCB",
    model: "3CX 4x4",
    title: "JCB 3CX Backhoe Loader 4x4",
    year: 2025,
    hours: 0,
    price: 45000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie importator",
    weight: "7.500-8.200 kg",
    power: "74-92 CP",
    capacity: "1,0 m3",
    description:
      "JCB 3CX 4x4 nou, made in China, configuratie CE pentru piata europeana.",
    specs: [
      ["Motor", "Diesel, 4 cilindri turbo"],
      ["Transmisie", "Powershift / Synchro Shuttle 4x4"],
      ["Viteza maxima", "40 km/h"],
      ["Sarcina frontala", "3.000-3.300 kg"],
      ["Adancime sapare", "4,2 m / pana la 5,5 m cu brat telescopic"],
      ["Emisii", "Stage V, DPF, AdBlue in functie de motor"]
    ],
    features: ["Cabina inchisa", "AC", "Incalzire", "LED", "Servocomenzi", "Certificat CE"]
  }),
  product({
    slug: "hyundai-hx60g",
    category: "mini-excavatoare",
    brand: "Hyundai",
    model: "HX60G",
    title: "Hyundai HX60G",
    year: 2025,
    hours: 0,
    price: 38000,
    fromPrice: true,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie importator",
    weight: "5.850 kg",
    power: "36,2 kW / 48,5 CP",
    capacity: "0,25 m3",
    description:
      "Mini excavator Hyundai HX60G nou, compact, cu certificare CE pentru versiunea europeana.",
    specs: [
      ["Motor", "Yanmar 4TNV94L"],
      ["Emisii", "Stage V, DPF, fara AdBlue/SCR"],
      ["Debit pompa", "151 l/min"],
      ["Adancime sapare", "3.812 mm"],
      ["Raza sapare", "5.946 mm"],
      ["Rezervor combustibil", "130 litri"],
      ["Rezervor hidraulic", "80 litri"]
    ],
    features: ["Cabina inchisa", "Incalzire", "AC in functie de configuratie", "Hidraulica auxiliara", "Lama frontala", "Joystick-uri servo", "LED"]
  }),
  product({
    slug: "mahindra-vx80",
    category: "buldoexcavatoare",
    brand: "Mahindra",
    model: "VX80",
    title: "Mahindra VX80",
    year: 2025,
    hours: 0,
    price: 48000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "12-24 luni",
    weight: "7.500-7.700 kg",
    power: "aprox. 80 CP / 59 kW",
    capacity: "1,0-1,1 m3",
    description:
      "Buldoexcavator Mahindra VX80 4x4, cu dotari moderne si configuratie europeana disponibila.",
    specs: [
      ["Motor", "Mahindra DITEC Turbo Diesel Common Rail"],
      ["Emisii", "Stage V, DPF, AdBlue/SCR pentru versiunea europeana"],
      ["Transmisie", "Powershuttle, 4 fata / 4 spate"],
      ["Cupă excavare", "0,27-0,30 m3"],
      ["Adancime sapare", "4.950 mm"],
      ["Capacitate ridicare", "3.400 kg"],
      ["Rezervor combustibil", "aprox. 130 litri"]
    ],
    features: ["ROPS/FOPS", "Incalzire si ventilatie", "LED", "Girofar", "Joystick", "Stabilizatoare", "Linie picon optionala"]
  }),
  product({
    slug: "hyundai-hw60-eco",
    category: "excavatoare-pe-roti",
    brand: "Hyundai",
    model: "HW60 Eco",
    title: "Hyundai HW60 Eco",
    year: 2025,
    hours: 0,
    price: 43000,
    fromPrice: true,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie importator",
    weight: "5.800-6.200 kg",
    power: "48-55 kW / 65-75 CP",
    capacity: "0,18-0,25 m3",
    description:
      "Excavator pe roti Hyundai HW60 Eco, compact si rapid, cu tractiune 4x4 si stabilizatoare.",
    specs: [
      ["Emisii", "EU Stage V, DPF, AdBlue/SCR"],
      ["Adancime sapare", "3.500-3.800 mm"],
      ["Raza excavare", "6.000-6.300 mm"],
      ["Viteza maxima", "25-30 km/h"],
      ["Debit hidraulic", "120-150 l/min"],
      ["Presiune maxima", "30-32 MPa"],
      ["Rezervor combustibil", "90-110 litri"]
    ],
    features: ["ROPS/FOPS", "AC", "Incalzire", "Scaun suspensie", "Joystick-uri servo", "4 stabilizatoare", "Instalatie picon", "LED"]
  }),
  product({
    slug: "hyundai-robex-hw210",
    category: "excavatoare-pe-roti",
    brand: "Hyundai",
    model: "Robex HW210",
    title: "Hyundai Robex HW210",
    year: 2025,
    hours: 0,
    price: 95000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie importator",
    weight: "aprox. 21.180 kg",
    power: "128 kW / 172 CP",
    capacity: "0,80-1,34 m3",
    description:
      "Excavator pe roti Hyundai Robex HW210, versiune europeana, potrivit pentru lucrari mobile si urbane.",
    specs: [
      ["Motor", "Cummins B6.7 Turbo Diesel, Stage V"],
      ["Adancime sapare", "6.430 mm"],
      ["Raza sapare", "9.970 mm"],
      ["Forta cupa", "167 kN"],
      ["Viteza deplasare", "38 km/h"],
      ["Debit hidraulic", "2 x 208 l/min"],
      ["Rezervor combustibil", "310 litri"],
      ["Rezervor AdBlue", "48 litri"]
    ],
    features: ["AC si incalzire", "Camera spate", "Joystick-uri proportionale", "LCD color", "Linie hidraulica", "Lama frontala", "Stabilizatoare", "LED"]
  }),
  product({
    slug: "hyundai-hx220l",
    category: "excavatoare",
    brand: "Hyundai",
    model: "HX220L",
    title: "Hyundai HX220L",
    year: 2025,
    hours: 0,
    price: 95000,
    condition: "Nou",
    status: "Disponibil",
    warranty: "Garantie importator",
    weight: "22.100-22.800 kg",
    power: "110-127 kW / 150-172 CP",
    capacity: "1,1-1,34 m3",
    description:
      "Excavator Hyundai HX220L nou, versiune europeana, cu dotari moderne si pregatire pentru picon.",
    specs: [
      ["Motor", "Hyundai HM 5.9, diesel, 6 cilindri"],
      ["Emisii", "Versiune europeana, CE, DPF, AdBlue Stage V"],
      ["Adancime sapare", "aprox. 6,2 m"],
      ["Raza sapare", "aprox. 9,3-9,9 m"],
      ["Viteza deplasare", "3,6-5,4 km/h"],
      ["Viteza rotire", "12,5 rpm"],
      ["Instalatie hidraulica", "pompa cu debit variabil, pregatire picon"]
    ],
    features: ["Climatizare", "Scaun pneumatic", "Camera video", "Monitor LCD", "Joystick-uri proportionale", "Instalatie picon"]
  })
];

const qs = (selector) => document.querySelector(selector);
const money = (value, fromPrice = false) => `${fromPrice ? "de la " : ""}${Number(value).toLocaleString("ro-RO")} EUR`;
let activeProductSlug = "";

window.PARALEL_CATALOG = {
  categories,
  products
};

function product(data) {
  return {
    availability: "Disponibil pentru oferta",
    features: [],
    specs: [],
    fromPrice: false,
    images: Array.from({ length: imageCount(data.slug) }, (_, index) => `assets/products/${data.slug}/${String(index + 1).padStart(2, "0")}.webp`),
    thumbs: Array.from({ length: imageCount(data.slug) }, (_, index) => `assets/products/${data.slug}/${String(index + 1).padStart(2, "0")}-thumb.webp`),
    ...data,
    popularity: Math.round(data.price / 1000) + data.year
  };
}

function imageCount(slug) {
  return {
    "cat-d6g2-xl": 8,
    "doosan-dx225lca": 4,
    "cat-336d2l": 4,
    "cat-336-gc": 3,
    "cat-306e2": 3,
    "cat-305-5e2": 3,
    "develon-dx225lca": 5,
    "buldoexcavator-4x4-premium": 2,
    "jcb-3cx-4x4": 5,
    "hyundai-hx60g": 2,
    "mahindra-vx80": 7,
    "hyundai-hw60-eco": 4,
    "hyundai-robex-hw210": 3,
    "hyundai-hx220l": 6
  }[slug] || 1;
}

function init() {
  hydrateContactLinks();
  markActiveNav();
  adjustCatalogHeader();
  bindMenu();
  if (qs("#homeSearchForm")) {
    fillHomeSearch();
    bindHomeSearch();
  }
  if (qs("#offerMachineSelect")) fillOfferSelects();
  if (qs("#categoryGrid")) renderCategories();
  if (qs("#categoryFilter")) {
    fillFilters();
    bindCatalog();
    renderProducts();
  }
  if (qs("#configType")) {
    fillConfigTypes();
    bindCalculator();
    updateCalculator();
  }
  if (qs("#offerForm")) bindOfferForm();
}

function hydrateContactLinks() {
  const whatsappText = encodeURIComponent("Buna ziua, doresc o oferta pentru un utilaj.");
  const emailSubject = encodeURIComponent("Cerere oferta Paralel Machinery");
  const emailBody = encodeURIComponent("Buna ziua,\n\nDoresc o oferta pentru un utilaj.\n\nMultumesc.");

  document
    .querySelectorAll('a[href^="tel:"], [data-contact-action="phone"]')
    .forEach((link) => (link.href = `tel:${CONTACT.phone}`));

  document
    .querySelectorAll('a[href^="https://wa.me/"], a[href^="https://api.whatsapp.com/"], [data-contact-action="whatsapp"]')
    .forEach((link) => {
      link.href = `https://api.whatsapp.com/send?phone=${CONTACT.whatsapp}&text=${whatsappText}`;
      link.target = "_blank";
      link.rel = "noopener";
    });

  document
    .querySelectorAll('a[href^="mailto:"], a[href^="https://mail.google.com/"], [data-contact-action="email"]')
    .forEach((link) => {
      link.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}&su=${emailSubject}&body=${emailBody}`;
      link.target = "_blank";
      link.rel = "noopener";
    });
}

function markActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const rawHref = link.getAttribute("href");
    const linkHref = rawHref.split("#")[0] || currentPage;
    const linkUrl = new URL(linkHref, window.location.href);
    const linkPage = linkUrl.pathname.split("/").pop() || "index.html";
    const samePage = linkPage === currentPage;
    const sameState = !linkUrl.search || linkUrl.search === window.location.search;
    const linkHash = rawHref.includes("#") ? `#${rawHref.split("#")[1]}` : "";
    const hashMatches = window.location.hash ? linkHash === window.location.hash : !linkHash;
    if (samePage && sameState && hashMatches) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function adjustCatalogHeader() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  if (currentPage !== "utilaje.html") return;
  const state = new URLSearchParams(window.location.search).get("stare");
  if (state !== "nou" && state !== "second-hand") return;

  const label = state === "nou" ? "Utilaje Noi" : "Utilaje second hand";
  const nav = qs(".main-nav");
  const actions = qs(".header-actions");
  nav.innerHTML = `<a href="utilaje.html?stare=${state}#utilaje" aria-current="page">${label}</a>`;
  actions.innerHTML = `<a class="btn btn-gold" href="index.html#cerere-oferta">CERERE OFERTA</a>`;
}

function renderCategories() {
  qs("#categoryGrid").innerHTML = categories
    .map((category) => {
      const firstProduct = products.find((item) => item.category === category.id) || products[0];
      const count = products.filter((item) => item.category === category.id).length;
      return `
        <button class="category-card" style="--cat-image: url('${firstProduct.images[0]}')" data-category="${category.id}">
          <span>${category.icon}</span>
          <strong>${category.name} (${count})</strong>
        </button>
      `;
    })
    .join("");
}

function fillHomeSearch() {
  const categorySelect = qs("#homeCategoryFilter");
  const brandSelect = qs("#homeBrandFilter");
  const modelSelect = qs("#homeModelFilter");
  const yearSelect = qs("#homeYearFilter");
  const brands = [...new Set(products.map((item) => item.brand))].sort();
  const models = [...new Set(products.map((item) => item.model))].sort();
  const years = [...new Set(products.map((item) => item.year))].sort((a, b) => b - a);

  categorySelect.innerHTML = optionList("Toate categoriile", categories.map((category) => [category.id, category.name]));
  brandSelect.innerHTML = optionList("Toate mărcile", brands.map((brand) => [brand, brand]));
  modelSelect.innerHTML = optionList("Toate modelele", models.map((model) => [model, model]));
  yearSelect.innerHTML = optionList("Toate", years.map((year) => [year, year]));
}

function fillOfferSelects() {
  const categorySelect = qs("#offerMachineSelect");
  const modelSelect = qs("#offerModelSelect");
  const yearSelect = qs("#offerYearSelect");
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2010 + 1 }, (_, index) => currentYear - index);

  categorySelect.innerHTML = `<option value="">Selecteaza categoria</option>${categories
    .map((category) => `<option value="${category.id}">${category.name}</option>`)
    .join("")}`;
  yearSelect.innerHTML = `<option value="">Selecteaza anul</option>${years.map((year) => `<option value="${year}">${year}</option>`).join("")}`;

  const updateOfferModels = () => {
    const selectedCategory = categorySelect.value;
    const rows = products.filter((item) => !selectedCategory || item.category === selectedCategory);
    modelSelect.innerHTML = `<option value="">Selecteaza marca si modelul</option>${rows
      .map((item) => `<option value="${item.brand} ${item.model}">${item.brand} ${item.model}</option>`)
      .join("")}`;
  };

  updateOfferModels();
  categorySelect.addEventListener("change", updateOfferModels);
}

function optionList(defaultLabel, entries) {
  const options = entries.map(([value, label]) => `<option value="${value}">${label}</option>`).join("");
  return `<option value="toate">${defaultLabel}</option>${options}`;
}

function productYears(rows) {
  return [...new Set(rows.map((item) => item.year))].sort((a, b) => b - a);
}

function bindHomeSearch() {
  qs("#homeSearchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    const mapping = [
      ["homeCategoryFilter", "categorie"],
      ["homeBrandFilter", "marca"],
      ["homeModelFilter", "model"],
      ["homeYearFilter", "an"],
      ["homePriceFilter", "pret"]
    ];

    mapping.forEach(([id, key]) => {
      const value = qs(`#${id}`).value;
      if (value && value !== "toate") params.set(key, value);
    });

    const target = params.toString() ? `utilaje.html?${params.toString()}` : "utilaje.html";
    window.location.href = target;
  });
}

function fillFilters() {
  qs("#categoryFilter").innerHTML = `<option value="toate">Toate categoriile</option>${categories
    .map((category) => `<option value="${category.id}">${category.name}</option>`)
    .join("")}`;

  qs("#brandFilter").innerHTML = `<option value="toate">Toate marcile</option>`;
  qs("#modelFilter").innerHTML = `<option value="toate">Toate modelele</option>`;

  const years = productYears(products);
  qs("#yearFilter").innerHTML = `<option value="toate">Toti anii</option>${years.map((year) => `<option value="${year}">${year}</option>`).join("")}`;

  const accessories = ["Cupa", "Picon", "Furci", "Lama", "Stabilizatoare", "Camera", "AdBlue", "Cupla rapida", "LED"];
  qs("#accessoryFilter").innerHTML = `<option value="toate">Toate accesoriile</option>${accessories
    .map((accessory) => `<option>${accessory}</option>`)
    .join("")}`;

  const minPrice = 30000;
  const maxPrice = Math.max(...products.map((item) => item.price));
  const roundedMax = Math.ceil(maxPrice / 5000) * 5000;
  qs("#priceFilter").min = String(minPrice);
  qs("#priceFilter").max = String(roundedMax);
  qs("#priceFilter").value = String(roundedMax);
  qs("#priceMinInput").value = String(minPrice);
  qs("#priceMaxInput").value = String(roundedMax);
  qs("#priceMinInput").max = String(roundedMax);
  qs("#priceMaxInput").max = String(roundedMax);
  qs("#priceMinInput").min = String(minPrice);
  qs("#priceMaxInput").min = String(minPrice);

  applyCatalogUrlState();
  updateCatalogDependentFilters();
}

function selectOptions(defaultLabel, values) {
  return `<option value="toate">${defaultLabel}</option>${values.map((value) => `<option value="${value}">${value}</option>`).join("")}`;
}

function updateCatalogDependentFilters(changed = "") {
  const categorySelect = qs("#categoryFilter");
  const brandSelect = qs("#brandFilter");
  const modelSelect = qs("#modelFilter");
  const yearSelect = qs("#yearFilter");
  const selectedCategory = categorySelect.value;
  const selectedCondition = qs("#conditionFilter")?.value || "toate";
  const previousBrand = changed === "category" ? "toate" : brandSelect.value;
  const categoryRows = products.filter(
    (item) => (selectedCategory === "toate" || item.category === selectedCategory) && conditionMatches(item, selectedCondition)
  );
  const brands = [...new Set(categoryRows.map((item) => item.brand))].sort();

  brandSelect.innerHTML = selectOptions("Toate marcile", brands);
  brandSelect.value = brands.includes(previousBrand) ? previousBrand : "toate";

  const previousModel = changed === "category" || changed === "brand" ? "toate" : modelSelect.value;
  const modelRows = categoryRows.filter((item) => brandSelect.value === "toate" || item.brand === brandSelect.value);
  const models = [...new Set(modelRows.map((item) => item.model))].sort();
  modelSelect.innerHTML = selectOptions("Toate modelele", models);
  modelSelect.value = models.includes(previousModel) ? previousModel : "toate";

  const previousYear = yearSelect.value;
  const yearRows = modelRows.filter((item) => modelSelect.value === "toate" || item.model === modelSelect.value);
  const years = productYears(yearRows);
  yearSelect.innerHTML = selectOptions("Toti anii", years);
  yearSelect.value = years.map(String).includes(String(previousYear)) ? String(previousYear) : "toate";
}

function fillConfigTypes() {
  qs("#configType").innerHTML = categories.map((category) => `<option value="${category.name}">${category.name}</option>`).join("");
}

function bindMenu() {
  const toggle = qs(".menu-toggle");
  if (!toggle) return;
  const header = qs(".site-header");
  toggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".main-nav a, .header-actions a").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function bindCatalog() {
  qs("#categoryFilter").addEventListener("input", () => {
    updateCatalogDependentFilters("category");
    renderProducts();
  });

  qs("#brandFilter").addEventListener("input", () => {
    updateCatalogDependentFilters("brand");
    renderProducts();
  });

  qs("#modelFilter").addEventListener("input", () => {
    updateCatalogDependentFilters("model");
    renderProducts();
  });

  qs("#conditionFilter").addEventListener("input", () => {
    updateCatalogDependentFilters("condition");
    renderProducts();
  });

  ["yearFilter", "maxHoursInput", "accessoryFilter", "searchInput"].forEach((id) => {
    qs(`#${id}`).addEventListener("input", renderProducts);
  });

  qs("#priceFilter").addEventListener("input", () => {
    qs("#priceMaxInput").value = qs("#priceFilter").value;
    renderProducts();
  });

  ["priceMinInput", "priceMaxInput"].forEach((id) => {
    qs(`#${id}`).addEventListener("input", () => {
      syncPriceInputs();
      renderProducts();
    });
  });

  qs("#searchButton").addEventListener("click", renderProducts);
}

function bindCalculator() {
  ["advanceInput", "paymentSelect", "transportCheck"].forEach((id) => {
    qs(`#${id}`).addEventListener("input", updateCalculator);
  });
}

function bindOfferForm() {
  const form = qs("#offerForm");
  const message = qs("#formMessage");
  const button = form.querySelector("button[type='submit']");
  const initialButtonText = button.textContent;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    message.textContent = "";
    button.disabled = true;
    button.textContent = "Se trimite...";

    try {
      if (window.location.protocol !== "file:") {
        const body = new URLSearchParams(new FormData(form)).toString();
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body
        });
        if (!response.ok) throw new Error("Lead form submit failed");
      }

      message.textContent =
        "Cererea ta a fost trimisa. Echipa Paralel Machinery te va contacta in cel mai scurt timp.";
      form.reset();
    } catch (error) {
      message.textContent =
        "Cererea nu a putut fi trimisa automat. Te rugam sa folosesti WhatsApp, telefon sau email.";
    } finally {
      button.disabled = false;
      button.textContent = initialButtonText;
    }
  });
}

function renderProducts() {
  const selectedCategory = qs("#categoryFilter").value;
  const selectedBrand = qs("#brandFilter").value;
  const selectedModel = qs("#modelFilter").value;
  const selectedYear = qs("#yearFilter").value;
  const selectedCondition = qs("#conditionFilter").value;
  const maxHours = qs("#maxHoursInput").value ? Number(qs("#maxHoursInput").value) : Infinity;
  const minPrice = Number(qs("#priceMinInput").value || 0);
  const maxPrice = Number(qs("#priceMaxInput").value || qs("#priceFilter").max);
  const selectedAccessory = qs("#accessoryFilter").value;
  const search = qs("#searchInput").value.trim().toLowerCase();

  qs("#priceOutput").textContent = `${money(minPrice)} - ${money(maxPrice)}`;

  let result = products.filter((item) => {
    const specText = item.specs.map(([term, value]) => `${term} ${value}`).join(" ");
    const text = `${item.title} ${item.brand} ${item.model} ${item.category} ${item.capacity} ${item.features.join(" ")} ${specText}`.toLowerCase();
    return (
      (selectedCategory === "toate" || item.category === selectedCategory) &&
      (selectedBrand === "toate" || item.brand === selectedBrand) &&
      (selectedModel === "toate" || item.model === selectedModel) &&
      (selectedYear === "toate" || item.year === Number(selectedYear)) &&
      conditionMatches(item, selectedCondition) &&
      item.hours <= maxHours &&
      item.price >= minPrice &&
      item.price <= maxPrice &&
      (selectedAccessory === "toate" || text.includes(selectedAccessory.toLowerCase())) &&
      text.includes(search)
    );
  });

  result.sort((a, b) => {
    if (selectedCondition === "Second Hand") return a.price - b.price;
    return b.year - a.year || b.popularity - a.popularity;
  });

  const titleParts = [];
  if (selectedCondition !== "toate") titleParts.push(selectedCondition === "Nou" ? "Utilaje noi" : "Utilaje second hand");
  if (selectedCategory !== "toate") titleParts.push(labelFor(selectedCategory));
  if (selectedBrand !== "toate") titleParts.push(selectedBrand);
  const resultTitle = titleParts.length ? titleParts.join(" / ") : "Toate utilajele";
  qs("#resultsTitle").textContent = `${resultTitle} (${result.length})`;

  hideDetail();

  qs("#productGrid").innerHTML =
    result
      .map(
        (item) => `
          <article class="product-card">
            <div class="product-image" style="background-image: linear-gradient(0deg, rgba(7, 21, 33, 0.78), rgba(7, 21, 33, 0.04)), url('${item.images[0]}')">
              <span>${item.status}</span>
            </div>
            <div class="product-body">
              <h4>${item.title}</h4>
              <div class="meta-row">
                <span>${labelFor(item.category)}</span>
                <span>${item.year}</span>
                <span>${item.hours.toLocaleString("ro-RO")} h</span>
                <span>${conditionLabel(item)}</span>
              </div>
              <div class="product-footer">
                <strong>${money(item.price, item.fromPrice)}</strong>
                <button class="mini-btn" type="button" data-slug="${item.slug}">Detalii</button>
              </div>
            </div>
          </article>
        `
      )
      .join("") || `<p class="empty-state">Nu am gasit utilaje pentru filtrele selectate.</p>`;

  document.querySelectorAll(".mini-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const item = products.find((productItem) => productItem.slug === button.dataset.slug);
      updateDetail(item);
      qs("#detalii").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function updateDetail(item) {
  if (!item) return;
  const detailSection = qs("#detalii");
  if (detailSection) detailSection.hidden = false;
  activeProductSlug = item.slug;
  qs("#detailBadge").textContent = item.status;
  qs("#detailTitle").textContent = item.title;
  qs("#detailDescription").textContent = `${item.description} ${item.availability}`;
  qs("#detailPrice").textContent = money(item.price, item.fromPrice);
  const mainImage = qs(".detail-media img");
  mainImage.src = item.images[0];
  mainImage.alt = item.title;

  qs("#specList").innerHTML = [
    ["Marca", item.brand],
    ["Model", item.model],
    ["Stare", conditionLabel(item)],
    ["An fabricatie", item.year],
    ["Ore functionare", `${item.hours.toLocaleString("ro-RO")} h`],
    ["Greutate operationala", item.weight],
    ["Putere", item.power],
    ["Cupa / lama", item.capacity],
    ["Finantare", "Cash, leasing, credit"],
    ["Transport", "Disponibil"],
    ["Garantie", item.warranty],
    ...item.specs
  ]
    .map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`)
    .join("");

  qs("#detailThumbs").innerHTML = item.thumbs
    .map((thumb, index) => `<button type="button" class="thumb-button" data-image="${item.images[index]}"><img src="${thumb}" alt="${item.title} ${index + 1}" /></button>`)
    .join("");

  document.querySelectorAll(".thumb-button").forEach((button) => {
    button.addEventListener("click", () => {
      mainImage.src = button.dataset.image;
    });
  });
}

function hideDetail() {
  activeProductSlug = "";
  const detailSection = qs("#detalii");
  if (detailSection) detailSection.hidden = true;
}

function clearDetail() {
  hideDetail();
}

function applyCatalogUrlState() {
  const params = new URLSearchParams(window.location.search);
  const state = params.get("stare");
  if (state === "nou") qs("#conditionFilter").value = "Nou";
  if (state === "second-hand") qs("#conditionFilter").value = "Second Hand";
  const category = params.get("categorie");
  const brand = params.get("marca");
  const model = params.get("model");
  const year = params.get("an");
  const price = params.get("pret");
  const priceMin = params.get("pretMin");
  const search = params.get("cauta");
  if (search) {
    qs("#searchInput").value = search.replace(/-/g, " ");
  }
  if (category && [...qs("#categoryFilter").options].some((option) => option.value === category)) {
    qs("#categoryFilter").value = category;
    updateCatalogDependentFilters();
  }
  if (brand && [...qs("#brandFilter").options].some((option) => option.value === brand)) {
    qs("#brandFilter").value = brand;
    updateCatalogDependentFilters();
  }
  if (model && [...qs("#modelFilter").options].some((option) => option.value === model)) {
    qs("#modelFilter").value = model;
  }
  if (year && [...qs("#yearFilter").options].some((option) => option.value === year)) {
    qs("#yearFilter").value = year;
  }
  if (priceMin && Number(priceMin) >= 30000) {
    qs("#priceMinInput").value = priceMin;
  }
  if (price && Number(price) > 0) {
    qs("#priceMaxInput").value = price;
    syncPriceInputs();
  }
}

function syncPriceInputs() {
  let minPrice = Number(qs("#priceMinInput").value || qs("#priceMinInput").min);
  let maxPrice = Number(qs("#priceMaxInput").value || qs("#priceMaxInput").max);
  if (minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
    qs("#priceMinInput").value = String(minPrice);
    qs("#priceMaxInput").value = String(maxPrice);
  }
  qs("#priceFilter").value = String(maxPrice);
}

function conditionMatches(item, selectedCondition) {
  if (selectedCondition === "toate") return true;
  if (selectedCondition === "Nou") return item.condition === "Nou";
  return item.condition !== "Nou";
}

function conditionLabel(item) {
  return item.condition === "Nou" ? "Nou" : "Second Hand";
}

function updateCalculator() {
  const base = 80000;
  const advance = Number(qs("#advanceInput").value);
  const method = qs("#paymentSelect").value;
  const months = method === "Credit echipamente" ? 48 : method === "Leasing financiar" ? 60 : 1;
  const transport = qs("#transportCheck").checked ? 1800 : 0;
  const financed = base + transport - (base * advance) / 100;
  const rate = months === 1 ? financed : Math.round((financed * 1.11) / months);
  qs("#advanceOutput").textContent = `${advance}%`;
  qs("#rateOutput").textContent = money(rate);
}

function labelFor(id) {
  return categories.find((category) => category.id === id)?.name || id;
}

init();
