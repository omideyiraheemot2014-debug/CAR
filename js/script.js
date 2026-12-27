/* ============================================================
   AUTO ELITE MOTORS — script.js
   Car data + rendering, search/filter, modal, forms, UI
   ============================================================ */

const WHATSAPP_NUMBER = "2348012345678"; // sample — replace with real number
const BUSINESS_NAME = "Auto Elite Motors";

/* ---------- Currency helper ---------- */
function formatNaira(n) {
  return "₦" + n.toLocaleString("en-NG");
}
function nairaShort(n) {
  if (n >= 1_000_000) return "₦" + (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  return formatNaira(n);
}

/* ---------- Inventory ----------
   Prices are illustrative Nigerian-market listing prices.
   condition: Foreign Used (Tokunbo) / Nigerian Used / Brand New
*/
const CARS = [
  {
    id: "toyota-corolla", brand: "Toyota", model: "Corolla", class: "Affordable",
    category: "Hatchback", year: 2021, price: 9800000, image: "images/toyota-corolla.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "45,000 km", engine: "1.8L 4-Cylinder", power: "139 hp", drivetrain: "FWD", seats: 5, color: "Silver",
    featured: true, badge: "Popular",
    desc: "The Toyota Corolla is a trusted compact hatchback — fuel-efficient, reliable, and easy to maintain. A smart first car or dependable daily driver with low running costs."
  },
  {
    id: "honda-accord", brand: "Honda", model: "Accord", class: "Affordable",
    category: "Sedan", year: 2020, price: 10500000, image: "images/honda-accord.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "52,000 km", engine: "2.0L 4-Cylinder", power: "192 hp", drivetrain: "FWD", seats: 5, color: "Black",
    featured: false, badge: "Popular",
    desc: "A refined midsize sedan with a spacious cabin, smooth CVT transmission and strong resale value. The Accord blends comfort, technology and Honda's legendary dependability."
  },
  {
    id: "toyota-camry", brand: "Toyota", model: "Camry", class: "Affordable",
    category: "Sedan", year: 2022, price: 17500000, image: "images/toyota-camry.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "38,000 km", engine: "2.5L 4-Cylinder", power: "203 hp", drivetrain: "FWD", seats: 5, color: "White",
    featured: true, badge: "Popular",
    desc: "Nigeria's favourite executive sedan. The Camry delivers a quiet, plush ride, a roomy interior and bulletproof reliability — the gold standard for comfort on Nigerian roads."
  },
  {
    id: "hyundai-elantra", brand: "Hyundai", model: "Elantra", class: "Affordable",
    category: "Sedan", year: 2021, price: 9000000, image: "images/hyundai-elantra.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "41,000 km", engine: "2.0L 4-Cylinder", power: "147 hp", drivetrain: "FWD", seats: 5, color: "Graphite",
    featured: false, badge: "Value",
    desc: "Stylish, tech-packed and budget-friendly. The Elantra offers impressive fuel economy, modern safety features and a striking design at an accessible price point."
  },
  {
    id: "ford-explorer", brand: "Ford", model: "Explorer", class: "Affordable",
    category: "SUV", year: 2021, price: 22000000, image: "images/ford-explorer.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "49,000 km", engine: "2.3L EcoBoost", power: "300 hp", drivetrain: "AWD", seats: 7, color: "Carbon Gray",
    featured: false, badge: "Family",
    desc: "A capable three-row American SUV with strong turbo power, ample cargo space and confident all-wheel-drive handling — ideal for family road trips."
  },
  {
    id: "toyota-highlander", brand: "Toyota", model: "Highlander", class: "Affordable",
    category: "SUV", year: 2021, price: 32000000, image: "images/toyota-highlander.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "44,000 km", engine: "3.5L V6", power: "295 hp", drivetrain: "AWD", seats: 7, color: "Pearl White",
    featured: false, badge: "Family",
    desc: "A versatile 7-seater SUV blending Toyota reliability with premium comfort. Spacious, safe and refined — a favourite for large families and long-distance travel."
  },
  {
    id: "bmw-3series", brand: "BMW", model: "3 Series", class: "Luxury",
    category: "Sedan", year: 2020, price: 14000000, image: "images/bmw-3series.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "47,000 km", engine: "2.0L TwinPower Turbo", power: "255 hp", drivetrain: "RWD", seats: 5, color: "Alpine White",
    featured: true, badge: "Luxury",
    desc: "The benchmark sports sedan. The BMW 3 Series serves up sharp steering, a turbocharged punch and a class-leading cabin — driving pleasure with everyday usability."
  },
  {
    id: "lexus-rx350", brand: "Lexus", model: "RX 350", class: "Luxury",
    category: "SUV", year: 2021, price: 28800000, image: "images/lexus-rx350.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "40,000 km", engine: "3.5L V6", power: "295 hp", drivetrain: "AWD", seats: 5, color: "Silver",
    featured: true, badge: "Luxury",
    desc: "Lexus comfort meets SUV practicality. The RX 350 is whisper-quiet, sumptuously built and famously reliable — a luxury crossover you can live with effortlessly."
  },
  {
    id: "mercedes-gle", brand: "Mercedes-Benz", model: "GLE", class: "Luxury",
    category: "SUV", year: 2021, price: 50000000, image: "images/mercedes-gle.webp",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "36,000 km", engine: "3.0L Inline-6 Turbo", power: "362 hp", drivetrain: "AWD", seats: 5, color: "Obsidian Black",
    featured: true, badge: "Luxury",
    desc: "A statement of prestige. The Mercedes-Benz GLE pairs a serene cabin, cutting-edge MBUX tech and effortless V6 power for first-class SUV travel."
  },
  {
    id: "range-rover-velar", brand: "Range Rover", model: "Velar", class: "Luxury",
    category: "SUV", year: 2020, price: 69500000, image: "images/range-rover-velar.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "33,000 km", engine: "2.0L Turbo / 3.0L", power: "247 hp", drivetrain: "AWD", seats: 5, color: "Firenze Red",
    featured: true, badge: "Luxury",
    desc: "The most design-led Range Rover. The Velar turns heads with its minimalist interior, floating touchscreens and poised on-road refinement."
  },
  {
    id: "lexus-lx570", brand: "Lexus", model: "LX 570", class: "Luxury",
    category: "SUV", year: 2019, price: 78000000, image: "images/lexus-lx570.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "58,000 km", engine: "5.7L V8", power: "383 hp", drivetrain: "4WD", seats: 8, color: "Pearl White",
    featured: false, badge: "Luxury",
    desc: "A body-on-frame V8 giant built for both boardroom and bush. The LX 570 is virtually indestructible, supremely comfortable and hugely respected."
  },
  {
    id: "mercedes-g63", brand: "Mercedes-Benz", model: "G63 AMG", class: "Luxury",
    category: "SUV", year: 2021, price: 75000000, image: "images/mercedes-g63.jpg",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Petrol",
    mileage: "29,000 km", engine: "4.0L V8 Biturbo", power: "577 hp", drivetrain: "4WD", seats: 5, color: "Magno Night Black",
    featured: false, badge: "Icon",
    desc: "An automotive icon. The G63 AMG wraps hand-built V8 thunder in a boxy, unmistakable silhouette — the ultimate flex of wealth and capability."
  },
  {
    id: "toyota-prado", brand: "Toyota", model: "Land Cruiser Prado", class: "Luxury",
    category: "SUV", year: 2020, price: 95000000, image: "images/toyota-prado.webp",
    condition: "Foreign Used (Tokunbo)", transmission: "Automatic", fuel: "Diesel",
    mileage: "61,000 km", engine: "2.8L Turbo Diesel", power: "204 hp", drivetrain: "4WD", seats: 7, color: "Bronze",
    featured: false, badge: "Icon",
    desc: "The legendary off-roader. The Prado conquers any terrain while coddling its passengers in a quiet, durable cabin — equally at home in the city or the savanna."
  }
];

/* ---------- Render a single car card ---------- */
function carCardHTML(car) {
  return `
  <article class="car-card" data-id="${car.id}">
    <div class="media">
      <span class="tag ${car.class === "Luxury" ? "tag-lux" : "tag-pop"}">${car.badge}</span>
      <button class="fav" title="Save" aria-label="Save"><i class="fa-regular fa-heart"></i></button>
      <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
    </div>
    <div class="car-body">
      <span class="car-brand">${car.brand}</span>
      <h3 class="car-name">${car.model}</h3>
      <div class="car-specs">
        <span><i class="fa-solid fa-calendar"></i> ${car.year}</span>
        <span><i class="fa-solid fa-road"></i> ${car.mileage}</span>
        <span><i class="fa-solid fa-gas-pump"></i> ${car.fuel}</span>
      </div>
      <div class="car-foot">
        <div class="car-price">
          <span class="amt">${formatNaira(car.price)}</span>
          <span class="note">${car.condition}</span>
        </div>
        <div class="card-actions">
          <button class="mini-btn mini-detail" data-detail="${car.id}">Details</button>
          <a class="mini-btn mini-enquire" href="${waLink(car)}" target="_blank" rel="noopener" data-wa-car="${car.id}">Enquire</a>
        </div>
      </div>
    </div>
  </article>`;
}

/* ============================================================
   NAVBAR + SCROLL + MOBILE MENU
   ============================================================ */
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  window.addEventListener("scroll", () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 30);
    const toTop = document.querySelector(".to-top");
    if (toTop) toTop.classList.toggle("show", window.scrollY > 500);
  });

  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
  }

  // active link
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === page || (page === "" && href === "index.html") ||
        (page === "index.html" && href === "index.html")) a.classList.add("active");
  });

  // highlight "CARS" on products
  if (page === "products.html") {
    document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
    const carsLink = document.querySelector('.nav-links a[href="products.html"]');
    if (carsLink) carsLink.classList.add("active");
  }
}

/* ============================================================
   BACK TO TOP
   ============================================================ */
function initBackToTop() {
  const btn = document.querySelector(".to-top");
  if (btn) btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ============================================================
   FAVORITE (heart) toggle — delegated
   ============================================================ */
document.addEventListener("click", (e) => {
  const fav = e.target.closest(".fav");
  if (fav) {
    fav.classList.toggle("on");
    fav.querySelector("i").className = fav.classList.contains("on") ? "fa-solid fa-heart" : "fa-regular fa-heart";
  }
});

/* ============================================================
   CAR DETAIL MODAL
   ============================================================ */
function initModal() {
  let overlay = document.querySelector(".modal-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `<div class="modal"><button class="modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button><div class="modal-body" id="modalBody"></div></div>`;
    document.body.appendChild(overlay);
  }
  const closeBtn = overlay.querySelector(".modal-close");

  function openModal(id) {
    const car = CARS.find(c => c.id === id);
    if (!car) return;
    document.getElementById("modalBody").innerHTML = `
      <div class="modal-media"><img src="${car.image}" alt="${car.brand} ${car.model}"></div>
      <div class="modal-info">
        <span class="car-brand">${car.brand}</span>
        <h2>${car.model}</h2>
        <div class="modal-price">${formatNaira(car.price)} <span style="font-size:.8rem;color:var(--text-muted);font-weight:500;">/ ${car.condition}</span></div>
        <div class="spec-grid">
          <div class="sp"><i class="fa-solid fa-calendar"></i><span>Year <b>${car.year}</b></span></div>
          <div class="sp"><i class="fa-solid fa-tag"></i><span>Class <b>${car.class}</b></span></div>
          <div class="sp"><i class="fa-solid fa-car-side"></i><span>Body <b>${car.category}</b></span></div>
          <div class="sp"><i class="fa-solid fa-gear"></i><span>Transmission <b>${car.transmission}</b></span></div>
          <div class="sp"><i class="fa-solid fa-gas-pump"></i><span>Fuel <b>${car.fuel}</b></span></div>
          <div class="sp"><i class="fa-solid fa-road"></i><span>Mileage <b>${car.mileage}</b></span></div>
          <div class="sp"><i class="fa-solid fa-gauge-high"></i><span>Engine <b>${car.engine}</b></span></div>
          <div class="sp"><i class="fa-solid fa-bolt"></i><span>Power <b>${car.power}</b></span></div>
          <div class="sp"><i class="fa-solid fa-key"></i><span>Drivetrain <b>${car.drivetrain}</b></span></div>
          <div class="sp"><i class="fa-solid fa-couch"></i><span>Seats <b>${car.seats}</b></span></div>
        </div>
        <p class="modal-desc">${car.desc}</p>
        <div class="modal-actions">
          <a class="btn btn-gold" href="${waLink(car)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Enquire on WhatsApp</a>
          <a class="btn btn-outline" href="contact.html#testdrive"><i class="fa-solid fa-steering-wheel"></i> Book Test Drive</a>
        </div>
      </div>`;
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // delegated trigger for the details modal; Enquire links open WhatsApp directly
  document.addEventListener("click", (e) => {
    const det = e.target.closest("[data-detail]");
    if (det) openModal(det.getAttribute("data-detail"));
  });

  // open from URL hash e.g. products.html#car=toyota-camry
  const m = location.hash.match(/car=([\w-]+)/);
  if (m) setTimeout(() => openModal(m[1]), 400);

  window.__openCarModal = openModal;
}

/* ============================================================
   WHATSAPP HELPERS
   ============================================================ */
function waLink(car) {
  const msg = car
    ? `Hello ${BUSINESS_NAME}, I'm interested in the ${car.brand} ${car.model} (${car.year}) listed at ${formatNaira(car.price)}. Please share more details.`
    : `Hello ${BUSINESS_NAME}, I'd like to make an enquiry about your vehicles.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
function setWhatsAppLinks() {
  document.querySelectorAll("[data-wa]").forEach(el => {
    el.setAttribute("href", waLink(null));
  });
  document.querySelectorAll("[data-wa-car]").forEach(el => {
    const car = CARS.find(c => c.id === el.getAttribute("data-wa-car"));
    if (car) el.setAttribute("href", waLink(car));
  });
}

/* ============================================================
   PRODUCTS PAGE — render + search + filters
   ============================================================ */
function initProducts() {
  const grid = document.getElementById("carGrid");
  if (!grid) return;

  const state = { q: "", brand: "All", cls: "All", price: "all" };
  const brands = ["All", ...Array.from(new Set(CARS.map(c => c.brand)))];

  // build brand chips
  const brandWrap = document.getElementById("brandFilters");
  if (brandWrap) {
    brandWrap.innerHTML = brands.map(b =>
      `<button class="chip ${b === "All" ? "active" : ""}" data-brand="${b}">${b}</button>`).join("");
  }
  const classWrap = document.getElementById("classFilters");
  if (classWrap) {
    ["All", "Affordable", "Luxury"].forEach(c =>
      classWrap.insertAdjacentHTML("beforeend",
        `<button class="chip ${c === "All" ? "active" : ""}" data-cls="${c}">${c}</button>`));
  }

  function priceMatch(p, range) {
    if (range === "all") return true;
    if (range === "u15") return p < 15_000_000;
    if (range === "15-40") return p >= 15_000_000 && p < 40_000_000;
    if (range === "40-70") return p >= 40_000_000 && p < 70_000_000;
    if (range === "o70") return p >= 70_000_000;
    return true;
  }

  function render() {
    const list = CARS.filter(c =>
      (state.brand === "All" || c.brand === state.brand) &&
      (state.cls === "All" || c.class === state.cls) &&
      priceMatch(c.price, state.price) &&
      (`${c.brand} ${c.model} ${c.category} ${c.class}`.toLowerCase().includes(state.q))
    );
    const count = document.getElementById("resultCount");
    if (count) count.textContent = `${list.length} vehicle${list.length !== 1 ? "s" : ""} available`;

    if (!list.length) {
      grid.innerHTML = `<div class="no-results" style="grid-column:1/-1">
        <i class="fa-solid fa-car-side"></i>
        <h3>No vehicles match your search</h3>
        <p>Try a different brand, price range or keyword.</p></div>`;
      return;
    }
    // sort by price ascending
    list.sort((a, b) => a.price - b.price);
    grid.innerHTML = list.map(carCardHTML).join("");
  }

  // events
  const search = document.getElementById("carSearch");
  if (search) search.addEventListener("input", (e) => { state.q = e.target.value.toLowerCase().trim(); render(); });

  const priceSel = document.getElementById("priceFilter");
  if (priceSel) priceSel.addEventListener("change", (e) => { state.price = e.target.value; render(); });

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-brand]");
    const c = e.target.closest("[data-cls]");
    if (b) {
      state.brand = b.getAttribute("data-brand");
      document.querySelectorAll("[data-brand]").forEach(x => x.classList.remove("active"));
      b.classList.add("active"); render();
    }
    if (c) {
      state.cls = c.getAttribute("data-cls");
      document.querySelectorAll("[data-cls]").forEach(x => x.classList.remove("active"));
      c.classList.add("active"); render();
    }
  });

  render();
}

/* ============================================================
   INDEX — featured cars
   ============================================================ */
function initFeatured() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;
  const list = CARS.filter(c => c.featured).slice(0, 6);
  grid.innerHTML = list.map(carCardHTML).join("");
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initFAQ() {
  document.querySelectorAll(".faq-item").forEach(item => {
    const q = item.querySelector(".faq-q");
    q.addEventListener("click", () => {
      const open = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(i => {
        i.classList.remove("open");
        i.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!open) {
        item.classList.add("open");
        const a = item.querySelector(".faq-a");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });
}

/* ============================================================
   FORMS — validation + toast
   ============================================================ */
function showToast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<i class="fa-solid fa-circle-check"></i><span></span>`;
    document.body.appendChild(t);
  }
  t.querySelector("span").textContent = msg;
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => t.classList.remove("show"), 3800);
}

function initForms() {
  // generic enquiry / contact form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
      const name = contactForm.querySelector("#cName").value.trim();
      contactForm.reset();
      showToast(`Thank you ${name || "valued customer"}! Our team will contact you shortly.`);
    });
  }

  // test drive form
  const tdForm = document.getElementById("testDriveForm");
  if (tdForm) {
    const tdCar = tdForm.querySelector("#tdCar");
    if (tdCar && tdCar.options.length === 1) {
      [...CARS]
        .sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model))
        .forEach(car => {
          tdCar.insertAdjacentHTML("beforeend", `<option value="${car.brand} ${car.model}">${car.brand} ${car.model} — ${formatNaira(car.price)}</option>`);
        });
    }
    const tdDate = tdForm.querySelector("#tdDate");
    if (tdDate) tdDate.min = new Date().toISOString().split("T")[0];

    tdForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!tdForm.checkValidity()) { tdForm.reportValidity(); return; }
      const name = tdForm.querySelector("#tdName").value.trim();
      const car = tdForm.querySelector("#tdCar").value;
      tdForm.reset();
      showToast(`Test drive requested${car ? ` for ${car}` : ""}! We'll confirm the schedule with ${name || "you"} shortly.`);
    });
  }

  // newsletter
  const news = document.getElementById("newsletterForm");
  if (news) {
    news.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!news.checkValidity()) { news.reportValidity(); return; }
      news.reset();
      showToast("Subscribed! Watch your inbox for new arrivals and offers.");
    });
  }
}

/* ============================================================
   FOOTER YEAR
   ============================================================ */
function initYear() {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
}

/* ============================================================
   BOOT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initBackToTop();
  initModal();
  initProducts();
  initFeatured();
  initFAQ();
  initForms();
  setWhatsAppLinks();
  initYear();
});
