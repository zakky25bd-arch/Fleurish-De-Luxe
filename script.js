
// ==========================================
// FLEURISH DE LUXE
// Shared Navigation, Catalog & WhatsApp
// ==========================================

// KONFIGURASI
const WHATSAPP_NUMBER = "6281234567890";
const INSTAGRAM_URL = "#";
const FACEBOOK_URL = "#";

// ==========================================
// HEADER / NAVIGATION
// ==========================================

const header = document.getElementById("site-header");

if (header) {
  const current = location.pathname.split("/").pop() || "index.html";

  const links = [
    ["index.html", "Beranda"],
    ["tentang.html", "Tentang Kami"],
    ["katalog.html", "Katalog"],
    ["kontak.html", "Kontak"]
  ];

  header.innerHTML = `
    <header class="site-header">

      <a class="brand" href="./index.html"
         aria-label="Fleurish De Luxe - Beranda">

        <span class="brand-mark">FD</span>

        <span>
          FLEURISH
          <small>— DE LUXE —</small>
        </span>

      </a>

      <button class="menu-toggle"
        aria-label="Buka menu"
        aria-expanded="false">
        ☰
      </button>

      <nav class="main-nav" aria-label="Navigasi utama">

        ${links.map(([url, label]) => `
          <a href="./${url}"
             ${current === url ? 'aria-current="page"' : ""}>
            ${label}
          </a>
        `).join("")}

      </nav>

    </header>
  `;

  const toggle = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".main-nav");

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");

    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    toggle.textContent = open ? "×" : "☰";
  });
}


// ==========================================
// FOOTER
// ==========================================

const footer = document.getElementById("site-footer");

if (footer) {

  footer.innerHTML = `
    <footer class="site-footer">

      <div class="footer-inner">

        <a class="brand footer-brand" href="./index.html">

          <span class="brand-mark">FD</span>

          <span>
            FLEURISH
            <small>— DE LUXE —</small>
          </span>

        </a>

        <nav class="footer-nav" aria-label="Navigasi footer">

          <a href="./index.html">Beranda</a>
          <span>|</span>

          <a href="./tentang.html">Tentang</a>
          <span>|</span>

          <a href="./katalog.html">Katalog</a>
          <span>|</span>

          <a href="./kontak.html">Kontak</a>

        </nav>

      </div>

      <p class="copyright">
        © ${new Date().getFullYear()}
        Fleurish De Luxe. All Rights Reserved.
      </p>

    </footer>
  `;
}


// ==========================================
// CATALOG FILTER
// ==========================================

document.querySelectorAll("[data-filter]").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    document.querySelectorAll(".catalog-card").forEach(card => {

      card.hidden =
        filter !== "all" &&
        card.dataset.category !== filter;

    });

  });

});


// ==========================================
// WHATSAPP FUNCTION
// ==========================================

function openWhatsApp(message) {

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");

}


// ==========================================
// PRODUCT ORDER BUTTON
// ==========================================

document.querySelectorAll(".order-link").forEach(link => {

  link.addEventListener("click", event => {

    event.preventDefault();

    const product = link.dataset.product || "produk Fleurish De Luxe";

    openWhatsApp(
      `Halo Fleurish De Luxe, saya tertarik memesan ${product}. Mohon informasi lebih lanjut.`
    );

  });

});


// ==========================================
// WHATSAPP CONTACT
// ==========================================

["whatsapp-contact", "whatsapp-social"].forEach(id => {

  const element = document.getElementById(id);

  if (element) {

    element.addEventListener("click", event => {

      event.preventDefault();

      openWhatsApp(
        "Halo Fleurish De Luxe, saya ingin bertanya mengenai produk dan pemesanan."
      );

    });

  }

});


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const form = new FormData(contactForm);

    const message = `
Halo Fleurish De Luxe!

Nama: ${form.get("name")}
Email: ${form.get("email")}
Pesan: ${form.get("message")}
    `;

    openWhatsApp(message);

  });

}


// ==========================================
// SOCIAL MEDIA
// ==========================================

document.querySelectorAll(
  '.social-links a[aria-label="Instagram"]'
).forEach(link => {

  link.href = INSTAGRAM_URL;

});

document.querySelectorAll(
  '.social-links a[aria-label="Facebook"]'
).forEach(link => {

  link.href = FACEBOOK_URL;

});
