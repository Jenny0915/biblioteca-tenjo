// =========================================================
// noticias.js
// Interacciones exclusivas de la vista Noticias
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const animatedItems = document.querySelectorAll(
    ".noticia-card, .stat-item"
  );

  animatedItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.animation = "fadeUpNoticia 0.6s ease forwards";
    item.style.animationDelay = `${index * 0.05}s`;
  });
});

const noticiasAnimationStyle = document.createElement("style");

noticiasAnimationStyle.textContent = `
  @keyframes fadeUpNoticia {
    from {
      opacity: 0;
      transform: translateY(18px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .noticia-card,
    .stat-item {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
`;

document.head.appendChild(noticiasAnimationStyle);