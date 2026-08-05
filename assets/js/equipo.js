// =========================================================
// equipo.js
// Interacciones exclusivas de la vista Equipo
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const profiles = {
    coordinacion: {
      role: "Coordinación general",
      name: "Nombre de ejemplo",
      description:
        "Perfil demostrativo para la persona responsable de orientar la planeación general de la biblioteca y articular sus servicios, programas, proyectos y alianzas.",
      function:
        "Función principal: coordinar procesos, acompañar al equipo y realizar seguimiento a la programación institucional.",
      focus:
        "Enfoque de trabajo: liderazgo, gestión pública, articulación comunitaria y fortalecimiento bibliotecario.",
      className: "equipo-avatar-primary"
    },
    bibliotecologia: {
      role: "Servicios bibliotecarios",
      name: "Nombre de ejemplo",
      description:
        "Perfil demostrativo para la persona encargada de acompañar la consulta, organización, circulación y aprovechamiento de las colecciones bibliográficas.",
      function:
        "Función principal: orientar usuarios, apoyar préstamos, organizar colecciones y facilitar el acceso a la información.",
      focus:
        "Enfoque de trabajo: servicio al usuario, gestión de colecciones, referencia y alfabetización informacional.",
      className: "equipo-avatar-secondary"
    },
    promocion: {
      role: "Promoción de lectura",
      name: "Nombre de ejemplo",
      description:
        "Perfil demostrativo para quien diseña y acompaña experiencias de lectura, escritura y oralidad con públicos de distintas edades.",
      function:
        "Función principal: desarrollar talleres, clubes, lecturas compartidas y procesos de mediación.",
      focus:
        "Enfoque de trabajo: formación de lectores, creatividad, literatura infantil y participación familiar.",
      className: "equipo-avatar-accent"
    },
    cultura: {
      role: "Gestión cultural",
      name: "Nombre de ejemplo",
      description:
        "Perfil demostrativo para la persona que apoya la planeación y realización de eventos, exposiciones y encuentros culturales.",
      function:
        "Función principal: acompañar la producción de actividades y la relación con artistas, colectivos y comunidad.",
      focus:
        "Enfoque de trabajo: memoria local, circulación cultural, participación y apropiación del territorio.",
      className: "equipo-avatar-green"
    },
    tecnologia: {
      role: "Apoyo digital",
      name: "Nombre de ejemplo",
      description:
        "Perfil demostrativo para quien facilita el acceso a recursos digitales y acompaña procesos de formación tecnológica.",
      function:
        "Función principal: orientar el uso de equipos, plataformas, contenidos digitales y herramientas de consulta.",
      focus:
        "Enfoque de trabajo: apropiación tecnológica, acceso a la información y competencias digitales.",
      className: "equipo-avatar-blue"
    },
    atencion: {
      role: "Atención a la comunidad",
      name: "Nombre de ejemplo",
      description:
        "Perfil demostrativo para la persona que recibe, orienta y acompaña a visitantes y usuarios en los diferentes servicios de la biblioteca.",
      function:
        "Función principal: brindar información, apoyar solicitudes y facilitar una experiencia cercana y amable.",
      focus:
        "Enfoque de trabajo: servicio, comunicación, orientación ciudadana e inclusión.",
      className: "equipo-avatar-warm"
    }
  };

  const cards = document.querySelectorAll(".equipo-card");
  const animatedItems = document.querySelectorAll(
    ".equipo-intro-box, .equipo-card, .equipo-cta-box"
  );

  const modal = document.getElementById("equipoModal");
  const modalAvatar = document.getElementById("equipoModalAvatar");
  const modalRole = document.getElementById("equipoModalRole");
  const modalTitle = document.getElementById("equipoModalTitle");
  const modalDescription = document.getElementById("equipoModalDescription");
  const modalFunction = document.getElementById("equipoModalFunction");
  const modalFocus = document.getElementById("equipoModalFocus");
  const closeElements = document.querySelectorAll("[data-close-modal]");

  let lastFocusedElement = null;

  animatedItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.animation = "equipoFadeUp 0.55s ease forwards";
    item.style.animationDelay = `${index * 0.07}s`;
  });

  const openModal = (profileId, trigger) => {
    const profile = profiles[profileId];

    if (!profile || !modal) {
      return;
    }

    lastFocusedElement = trigger;

    if (modalRole) modalRole.textContent = profile.role;
    if (modalTitle) modalTitle.textContent = profile.name;
    if (modalDescription) modalDescription.textContent = profile.description;
    if (modalFunction) modalFunction.textContent = profile.function;
    if (modalFocus) modalFocus.textContent = profile.focus;

    if (modalAvatar) {
      modalAvatar.className = `equipo-modal-avatar ${profile.className}`;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("equipo-modal-open");

    modal.querySelector(".equipo-modal-close")?.focus();
  };

  const closeModal = () => {
    if (!modal) {
      return;
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("equipo-modal-open");

    lastFocusedElement?.focus();
  };

  cards.forEach((card) => {
    const profileId = card.dataset.profile;

    card.addEventListener("click", () => {
      openModal(profileId, card);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(profileId, card);
      }
    });
  });

  closeElements.forEach((element) => {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeModal();
    }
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
`;

document.head.appendChild(equipoAnimationStyle);