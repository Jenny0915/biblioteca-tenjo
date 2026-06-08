// =========================================================
// sedes.js
// Interacciones exclusivas de la vista Sedes
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".sedes-intro-box, .sede-card, .sedes-highlight-box");

  items.forEach((item, index) => {
    item.style.animation = `fadeUpSedes 0.55s ease forwards`;
    item.style.animationDelay = `${index * 0.08}s`;
    item.style.opacity = "0";
  });
});

const style = document.createElement("style");
style.innerHTML = `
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
document.head.appendChild(style);