// =========================================================
// eventos.js
// Interacciones exclusivas de la vista Eventos
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".evento-card, .stat-item, .highlight-item");

  cards.forEach((card, index) => {
    card.style.animation = `fadeUpEvento 0.6s ease forwards`;
    card.style.animationDelay = `${index * 0.06}s`;
    card.style.opacity = "0";
  });
});

const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeUpEvento {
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