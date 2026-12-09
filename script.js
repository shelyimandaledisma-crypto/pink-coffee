
// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

hamburger.addEventListener("click", function (e) {
  e.preventDefault();
  navbarNav.classList.toggle("active");
});

// Klik di luar sidebar untuk menutup nav
document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

// Data varian rasa setiap menu Pink Coffee
const menuVariants = {
  strawberry: {
    name: "Strawberry Latte",
    desc: "Perpaduan susu creamy dengan rasa strawberry manis dan segar.",
    img: "img/strawberry.jpg",
    flavors: [
      { label: "Strawberry Original", price: 18000 },
      { label: "Strawberry Creamy", price: 20000 },
      { label: "Strawberry Vanilla", price: 22000 },
      { label: "Strawberry Cheese", price: 23000 }
    ]
  },

  matcha: {
    name: "Pink Matcha",
    desc: "Perpaduan matcha lembut dengan sentuhan rasa manis yang istimewa.",
    img: "img/matcha.jpg",
    flavors: [
      { label: "Matcha Original", price: 20000 },
      { label: "Strawberry Matcha", price: 22000 },
      { label: "Matcha Vanilla", price: 23000 },
      { label: "Creamy Matcha", price: 25000 }
    ]
  },

  vanilla: {
    name: "Vanilla Latte",
    desc: "Espresso lembut dengan susu creamy dan aroma vanilla.",
    img: "img/vanilla.jpg",
    flavors: [
      { label: "Vanilla Original", price: 18000 },
      { label: "Vanilla Caramel", price: 20000 },
      { label: "Vanilla Creamy", price: 22000 },
      { label: "Double Vanilla", price: 23000 }
    ]
  },

  caramel: {
    name: "Caramel Milk Coffee",
    desc: "Perpaduan kopi dan susu dengan manisnya saus caramel.",
    img: "img/caramel.jpg",
    flavors: [
      { label: "Caramel Original", price: 20000 },
      { label: "Salted Caramel", price: 22000 },
      { label: "Caramel Vanilla", price: 23000 },
      { label: "Double Caramel", price: 25000 }
    ]
  },

  taro: {
    name: "Taro Latte",
    desc: "Minuman taro lembut dengan perpaduan susu yang creamy.",
    img: "img/taro.jpg",
    flavors: [
      { label: "Taro Original", price: 18000 },
      { label: "Taro Vanilla", price: 20000 },
      { label: "Taro Creamy", price: 22000 },
      { label: "Taro Cheese", price: 23000 }
    ]
  },

  rose: {
    name: "Rose Coffee",
    desc: "Kopi susu dengan aroma bunga mawar yang lembut dan unik.",
    img: "img/rose.jpg",
    flavors: [
      { label: "Rose Original", price: 20000 },
      { label: "Rose Vanilla", price: 22000 },
      { label: "Rose Latte", price: 23000 },
      { label: "Rose Creamy", price: 25000 }
    ]
  }
};

// Elemen Modal
const modal = document.getElementById("varian-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const flavorOptionsEl = document.getElementById("flavor-options");
const modalPriceEl = document.getElementById("modal-price");
const addToCartBtn = document.getElementById("add-to-cart-btn");
const cartCountEl = document.getElementById("cart-count");

let selectedCoffee = "";
let selectedFlavor = "";
let selectedPrice = 0;
let selectedTemp = "Ice (Dingin)";
let selectedSugar = "Normal Sugar";
let cartCount = 0;

function formatRupiah(num) {
  return "IDR " + num.toLocaleString("id-ID");
}

// Buka modal saat kartu menu diklik
document.querySelectorAll(".menu-card").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.getAttribute("data-menu");
    const data = menuVariants[key];

    if (!data) return;

    selectedCoffee = data.name;
    modalImg.src = data.img;
    modalTitle.textContent = data.name;
    modalDesc.textContent = data.desc;

    flavorOptionsEl.innerHTML = "";

    data.flavors.forEach((item, index) => {
      const btn = document.createElement("button");

      btn.type = "button";
      btn.className = "chip" + (index === 0 ? " active" : "");
      btn.textContent = `${item.label} (${item.price / 1000}K)`;

      btn.addEventListener("click", () => {
        flavorOptionsEl.querySelectorAll(".chip").forEach((c) =>
          c.classList.remove("active")
        );

        btn.classList.add("active");
        selectedFlavor = item.label;
        selectedPrice = item.price;

        modalPriceEl.textContent = formatRupiah(selectedPrice);
      });

      flavorOptionsEl.appendChild(btn);
    });

    selectedFlavor = data.flavors[0].label;
    selectedPrice = data.flavors[0].price;

    modalPriceEl.textContent = formatRupiah(selectedPrice);

    modal.classList.add("show");
  });
});

// Pilihan suhu
document.querySelectorAll("#temp-options .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#temp-options .chip").forEach((c) =>
      c.classList.remove("active")
    );

    chip.classList.add("active");
    selectedTemp = chip.getAttribute("data-val");
  });
});

// Pilihan tingkat gula
document.querySelectorAll("#sugar-options .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#sugar-options .chip").forEach((c) =>
      c.classList.remove("active")
    );

    chip.classList.add("active");
    selectedSugar = chip.getAttribute("data-val");
  });
});

// Tambah pesanan
addToCartBtn.addEventListener("click", () => {
  cartCount++;

  cartCountEl.textContent = cartCount;
  modal.classList.remove("show");

  alert(
    `Ditambahkan ke pesanan:\n` +
    `• Menu: ${selectedCoffee}\n` +
    `• Varian: ${selectedFlavor}\n` +
    `• Penyajian: ${selectedTemp} | ${selectedSugar}\n` +
    `• Harga: ${formatRupiah(selectedPrice)}`
  );
});

// Tutup modal
closeModalBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
});

// Form kontak
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Terima kasih! Pesanmu untuk Pink Coffee sudah terkirim.");

    contactForm.reset();
  });
}
