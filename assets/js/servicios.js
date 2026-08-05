// =========================================================
// servicios.js
// Interacciones exclusivas de la vista Servicios
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const formBusqueda = document.querySelector(".search-servicios");
  const inputBusqueda = document.querySelector(".search-servicios input");
  const tarjetas = document.querySelectorAll(".servicio-card");

  const modal = document.getElementById("modalServicio");
  const modalOverlay = document.getElementById("modalServicioOverlay");
  const modalClose = document.getElementById("modalServicioClose");
  const modalTitulo = document.getElementById("modalServicioTitulo");
  const modalResumen = document.getElementById("modalServicioResumen");
  const modalDetalle = document.getElementById("modalServicioDetalle");

  // =========================
  // BÚSQUEDA
  // =========================
  if (formBusqueda && inputBusqueda && tarjetas.length) {
    const filtrarTarjetas = () => {
      const termino = inputBusqueda.value.trim().toLowerCase();

      tarjetas.forEach((tarjeta) => {
        const texto = tarjeta.innerText.toLowerCase();
        const coincide = texto.includes(termino);

        tarjeta.style.display =
          coincide || termino === "" ? "block" : "none";
      });
    };

    formBusqueda.addEventListener("submit", (e) => {
      e.preventDefault();
      filtrarTarjetas();
    });

    inputBusqueda.addEventListener("input", filtrarTarjetas);
  }

  // =========================
  // MODAL
  // =========================
  const abrirModal = (tarjeta) => {
    if (!modal || !tarjeta) return;

    const titulo = tarjeta.dataset.titulo || "";
    const descripcion = tarjeta.dataset.descripcion || "";
    const detalle = tarjeta.dataset.detalle || "";

    if (modalTitulo) modalTitulo.textContent = titulo;
    if (modalResumen) modalResumen.textContent = descripcion;
    if (modalDetalle) modalDetalle.textContent = detalle;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const cerrarModal = () => {
    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  tarjetas.forEach((tarjeta) => {
    tarjeta.setAttribute("tabindex", "0");

    tarjeta.addEventListener("click", () => abrirModal(tarjeta));

    tarjeta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        abrirModal(tarjeta);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", cerrarModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", cerrarModal);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("is-open")) {
      cerrarModal();
    }
  });
});