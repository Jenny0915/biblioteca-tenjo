// =========================================================
// programas.js
// Interacciones exclusivas de la vista Programas
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".programa-card");
  const actionButtons = document.querySelectorAll(".programa-card-action");

  const modal = document.getElementById("programaModal");
  const modalOverlay = document.getElementById("programaModalOverlay");
  const modalClose = document.getElementById("programaModalClose");

  const modalIcono = document.getElementById("programaModalIcono");
  const modalCategoria = document.getElementById("programaModalCategoria");
  const modalTitulo = document.getElementById("programaModalTitulo");
  const modalResumen = document.getElementById("programaModalResumen");
  const modalProposito = document.getElementById("programaModalProposito");
  const modalMetodologia = document.getElementById("programaModalMetodologia");
  const modalPublico = document.getElementById("programaModalPublico");
  const modalAprendizajes = document.getElementById(
    "programaModalAprendizajes"
  );

  const programas = {
    rooted: {
      icono: '<i class="bi bi-translate"></i>',
      categoria: "Inglés, cultura y territorio",
      titulo: "Rooted in English",
      resumen:
        "Una experiencia para aprender inglés desde lo cotidiano, reconociendo que el idioma también puede construirse a partir de la identidad, la memoria y las historias locales.",
      proposito:
        "Fortalecer las habilidades comunicativas en inglés mediante contenidos cercanos a la realidad de los participantes. El programa relaciona vocabulario, comprensión y expresión oral con elementos del patrimonio, la cultura y la vida cotidiana de Tenjo.",
      metodologia:
        "Se desarrolla mediante conversaciones guiadas, lecturas breves, juegos de vocabulario, ejercicios de escucha, recorridos temáticos y actividades creativas. Cada sesión propone usar el idioma en situaciones concretas y significativas, evitando que el aprendizaje se limite a la memorización.",
      publico:
        "Niños, jóvenes y adultos interesados en fortalecer su relación con el idioma inglés desde una metodología participativa y vinculada con el territorio.",
      aprendizajes:
        "Comprensión de expresiones básicas y progresivas, ampliación de vocabulario, confianza para comunicarse, reconocimiento del patrimonio local y capacidad para narrar experiencias cercanas en una segunda lengua."
    },

    herbario: {
      icono: '<i class="bi bi-flower1"></i>',
      categoria: "Naturaleza, lectura y memoria",
      titulo: "Herbario del conocimiento",
      resumen:
        "Un espacio de exploración donde las plantas, los paisajes y los saberes del territorio se convierten en recursos para observar, leer, registrar y comprender el entorno.",
      proposito:
        "Promover el reconocimiento de la biodiversidad local y la relación entre naturaleza, lenguaje y memoria colectiva. El programa invita a identificar especies, recuperar conocimientos comunitarios y documentar hallazgos mediante procesos de lectura y creación.",
      metodologia:
        "Integra recorridos de observación, clasificación de hojas y plantas, elaboración de fichas, escritura de descripciones, consulta de fuentes, conversaciones con la comunidad y construcción progresiva de un herbario físico o digital.",
      publico:
        "Niños, jóvenes, familias, docentes y personas interesadas en el conocimiento ambiental, la memoria rural y la documentación de los saberes del territorio.",
      aprendizajes:
        "Capacidad de observación, identificación y descripción del entorno; comprensión de relaciones ecológicas; producción de registros escritos y visuales; y valoración de los saberes asociados a la naturaleza."
    },

    ubuntu: {
      icono: '<i class="bi bi-cpu-fill"></i>',
      categoria: "STEM, creatividad e innovación",
      titulo: "Mentes Ubuntu",
      resumen:
        "Un programa formativo para todas las edades que promueve la ciencia, la tecnología, la ingeniería y las matemáticas mediante retos prácticos y trabajo colaborativo.",
      proposito:
        "Fortalecer el pensamiento crítico, la creatividad, la resolución de problemas y el trabajo en equipo a través de experiencias progresivas en robótica, electrónica y programación.",
      metodologia:
        "La formación se organiza en módulos que avanzan desde la comprensión de conceptos básicos hasta la construcción de prototipos y soluciones. Los participantes exploran componentes, programan comportamientos, realizan pruebas, documentan resultados y presentan sus proyectos.",
      publico:
        "Niños, jóvenes y adultos con interés en aprender tecnología mediante actividades prácticas. No se requiere experiencia previa, ya que los módulos se estructuran de forma progresiva.",
      aprendizajes:
        "Fundamentos de robótica, electrónica y programación; pensamiento lógico; diseño de soluciones; experimentación; documentación de procesos; comunicación de ideas y colaboración en proyectos."
    }
  };

  const abrirModal = (programaId) => {
    const programa = programas[programaId];

    if (!modal || !programa) {
      return;
    }

    modalIcono.innerHTML = programa.icono;
    modalCategoria.textContent = programa.categoria;
    modalTitulo.textContent = programa.titulo;
    modalResumen.textContent = programa.resumen;
    modalProposito.textContent = programa.proposito;
    modalMetodologia.textContent = programa.metodologia;
    modalPublico.textContent = programa.publico;
    modalAprendizajes.textContent = programa.aprendizajes;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (modalClose) {
      modalClose.focus();
    }
  };

  const cerrarModal = () => {
    if (!modal) {
      return;
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.animation = "programaCardIn 0.55s ease forwards";
    card.style.animationDelay = `${index * 0.10}s`;

    card.addEventListener("click", (event) => {
      if (event.target.closest(".programa-card-action")) {
        return;
      }

      abrirModal(card.dataset.programa);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        abrirModal(card.dataset.programa);
      }
    });
  });

  actionButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      abrirModal(button.dataset.programa);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", cerrarModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", cerrarModal);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      cerrarModal();
    }
  });
});

const programasAnimationStyle = document.createElement("style");

programasAnimationStyle.textContent = `
  @keyframes programaCardIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

document.head.appendChild(programasAnimationStyle);