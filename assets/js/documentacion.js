// =========================================================
// documentacion.js
// Interacciones exclusivas de la vista Documentación Pública
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("documentacionSearchForm");
  const searchInput = document.getElementById("documentacionSearchInput");
  const cards = Array.from(document.querySelectorAll(".doc-card"));
  const emptyState = document.getElementById("documentacionEmpty");
  const animatedElements = document.querySelectorAll(
    ".doc-card, .featured-item"
  );

  animatedElements.forEach((element, index) => {
    element.style.opacity = "0";
    element.style.animation = "documentacionFadeUp 0.55s ease forwards";
    element.style.animationDelay = `${index * 0.07}s`;
  });

  if (!searchInput || !cards.length) {
    return;
  }

  const normalizarTexto = (texto) => {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  };

  const filtrarDocumentos = () => {
    const termino = normalizarTexto(searchInput.value);
    let visibles = 0;

    cards.forEach((card) => {
      const contenido = normalizarTexto(
        `${card.textContent} ${card.dataset.search ?? ""}`
      );

      const coincide = !termino || contenido.includes(termino);

      card.hidden = !coincide;

      if (coincide) {
        visibles += 1;
      }
    });

    if (emptyState) {
      emptyState.hidden = visibles > 0;
    }
  };

  searchInput.addEventListener("input", filtrarDocumentos);

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    filtrarDocumentos();
  });

  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
});

const documentacionAnimationStyle = document.createElement("style");

documentacionAnimationStyle.textContent = `
  @keyframes documentacionFadeUp {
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

document.head.appendChild(documentacionAnimationStyle);