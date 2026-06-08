// =========================================================
// actividades-transversales.js
// Interacciones exclusivas de la vista Actividades Transversales
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".actividad-card");

  cards.forEach((card, index) => {
    card.style.animation = `fadeUpCard 0.55s ease forwards`;
    card.style.animationDelay = `${index * 0.08}s`;
    card.style.opacity = "0";
  });
});

const style = document.createElement("style");
style.innerHTML = `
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