// =========================================================
// sedes.js
// Interacciones exclusivas de la vista Sedes
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(
    ".sedes-intro-box, .sede-card, .sedes-highlight-box"
  );

  items.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.animation = "fadeUpSedes 0.55s ease forwards";
    item.style.animationDelay = `${index * 0.08}s`;
  });
});

const sedesAnimationStyle = document.createElement("style");

sedesAnimationStyle.textContent = `
  @keyframes fadeUpSedes {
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

document.head.appendChild(sedesAnimationStyle);