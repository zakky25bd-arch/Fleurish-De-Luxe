(function () {
  const WHATSAPP_NUMBER = "6282287195287";

  function buildWhatsAppUrl(messageText) {
    const encoded = encodeURIComponent(messageText);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }

  // Toggle navigasi mobile
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Filter kategori & pesan WhatsApp per produk di halaman Katalog
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selectedFilter = btn.dataset.filter || "all";

        filterButtons.forEach((item) => {
          const isActive = item === btn;
          item.classList.toggle("active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });

        productCards.forEach((card) => {
          const categories = (card.dataset.category || "").split(/\s+/);
          const shouldShow = selectedFilter === "all" || categories.includes(selectedFilter);
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  const cartOrderButtons = document.querySelectorAll(".cart-order-btn");
  cartOrderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const productName = btn.dataset.product || "produk katalog";
      const message = `Halo Fleurish De Luxe, saya ingin memesan ${productName}. Apakah masih tersedia?`;
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    });
  });

  const customOrderBtn = document.getElementById("custom-order-wa-btn");
  if (customOrderBtn) {
    customOrderBtn.addEventListener("click", (event) => {
      event.preventDefault();
      const activeFilterBtn = document.querySelector(".filter-btn.active");
      const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : "all";
      const contextLabel =
        activeFilter && activeFilter !== "all"
          ? ` (kategori: ${activeFilterBtn.textContent.trim()})`
          : "";
      const message = `Halo Fleurish De Luxe, saya ingin konsultasi Custom Order${contextLabel}. Mohon info lebih lanjut ya.`;
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    });
  }

  // Kirim form Kontak ke WhatsApp
  const contactForm = document.getElementById("contact-message-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("sender-name");
      const emailInput = document.getElementById("sender-email");
      const messageInput = document.getElementById("sender-message");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const msg = messageInput ? messageInput.value.trim() : "";

      const waMessage = [
        "Halo Fleurish De Luxe, saya ingin mengirim pesan:",
        `Nama: ${name}`,
        `Email: ${email}`,
        `Pesan: ${msg}`
      ].join("\n");

      window.open(buildWhatsAppUrl(waMessage), "_blank", "noopener,noreferrer");
    });
  }
})();