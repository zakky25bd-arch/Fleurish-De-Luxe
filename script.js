// Fleurish De Luxe - shared navigation, catalog filters and WhatsApp contact.
const WHATSAPP_NUMBER = "6281234567890"; // Ganti dengan nomor WhatsApp bisnis yang benar (format internasional, tanpa +).
const INSTAGRAM_URL = "#"; // Ganti dengan URL Instagram resmi.
const FACEBOOK_URL = "#";  // Ganti dengan URL Facebook resmi.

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
      <a class="brand" href="index.html" aria-label="Fleurish De Luxe - Beranda">
        <span class="brand-mark">FD</span>
        <span>FLEURISH<small>— DE LUXE —</small></span>
      </a>
      <button class="menu-toggle" aria-label="Buka menu" aria-expanded="false">☰</button>
      <nav class="main-nav" aria-label="Navigasi utama">
        ${links.map(([url,label]) => `<a href="${url}" ${current===url?'aria-current="page"':''}>${label}</a>`).join("")}
      </nav>
    </header>`;
  const toggle = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
}

const footer = document.getElementById("site-footer");
if (footer) {
  footer.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <a class="brand footer-brand" href="index.html"><span class="brand-mark">FD</span><span>FLEURISH<small>— DE LUXE —</small></span></a>
        <nav class="footer-nav" aria-label="Navigasi footer">
          <a href="index.html">Beranda</a><span>|</span><a href="tentang.html">Tentang</a><span>|</span><a href="katalog.html">Katalog</a><span>|</span><a href="kontak.html">Kontak</a>
        </nav>
      </div>
      <p class="copyright">© ${new Date().getFullYear()} Fleurish De Luxe. All Rights Reserved.</p>
    </footer>`;
}

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".catalog-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
document.querySelectorAll(".order-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp(`Halo Fleurish De Luxe, saya tertarik memesan ${link.dataset.product}. Mohon informasi lebih lanjut.`);
  });
});
["whatsapp-contact","whatsapp-social"].forEach(id => {
  const element = document.getElementById(id);
  if (element) element.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp("Halo Fleurish De Luxe, saya ingin bertanya mengenai produk dan pemesanan.");
  });
});

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(contactForm);
    const message = `Halo Fleurish De Luxe!\nNama: ${form.get("name")}\nEmail: ${form.get("email")}\nPesan: ${form.get("message")}`;
    openWhatsApp(message);
  });
}

// Add social URLs when they are provided in the configuration above.
document.querySelectorAll('.social-links a[aria-label="Instagram"]').forEach(a => a.href = INSTAGRAM_URL);
document.querySelectorAll('.social-links a[aria-label="Facebook"]').forEach(a => a.href = FACEBOOK_URL);
