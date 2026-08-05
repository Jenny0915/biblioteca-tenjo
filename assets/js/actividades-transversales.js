// =========================================================
// actividades-transversales.js
// Interacciones exclusivas de la vista Actividades Transversales
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".actividad-card");

  cards.forEach((card, index) => {
    card.style.animation = "fadeUpCard 0.55s ease forwards";
    card.style.animationDelay = `${index * 0.08}s`;
    card.style.opacity = "0";
  });
});

const style = document.createElement("style");

style.textContent = `
  @keyframes fadeUpCard {
    from {
      opacity: 0;
      transform: translateY(18px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

document.head.appendChild(style);

document.addEventListener("DOMContentLoaded", () => {
  const abrirModal = document.getElementById("abrirPodcastModal");
  const modal = document.getElementById("podcastModal");
  const cerrarModal = document.getElementById("podcastModalClose");
  const overlay = document.getElementById("podcastModalOverlay");

  if (!abrirModal || !modal) return;

  const abrir = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const cerrar = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    modal.querySelectorAll("audio").forEach((audio) => {
      audio.pause();
    });
  };

  abrirModal.addEventListener("click", abrir);

  if (cerrarModal) {
    cerrarModal.addEventListener("click", cerrar);
  }

  if (overlay) {
    overlay.addEventListener("click", cerrar);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      cerrar();
    }
  });
});