// =========================================================
// equipo.js
// Interacciones exclusivas de la vista Equipo
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const animatedItems = document.querySelectorAll(
    ".equipo-intro-box, .equipo-card, .equipo-cta-box"
  );

  animatedItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.animation = "equipoFadeUp 0.55s ease forwards";
    item.style.animationDelay = `${index * 0.055}s`;
  });
});

const equipoAnimationStyle = document.createElement("style");

equipoAnimationStyle.textContent = `
  @keyframes equipoFadeUp {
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
    .equipo-intro-box,
    .equipo-card,
    .equipo-cta-box {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
`;

document.head.appendChild(equipoAnimationStyle);