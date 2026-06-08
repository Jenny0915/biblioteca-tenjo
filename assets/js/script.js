// Carrusel automático
document.addEventListener("DOMContentLoaded", () => {
  const heroElement = document.querySelector("#heroCarousel");

  if (heroElement && typeof bootstrap !== "undefined") {
    new bootstrap.Carousel(heroElement, {
      interval: 6000,
      ride: "carousel",
      pause: "hover"
    });
  }
});

// Scroll horizontal libros
document.addEventListener("DOMContentLoaded", () => {
  const booksContainer = document.querySelector(".books");

  if (booksContainer) {
    booksContainer.addEventListener("wheel", (e) => {
      e.preventDefault();
      booksContainer.scrollLeft += e.deltaY;
    }, { passive: false });
  }
});

// Navbar + submenús
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-menu");
  const dropdowns = document.querySelectorAll(".nav-item-dropdown");
  const mobileBreakpoint = 992;

  const isMobileView = () => window.innerWidth <= mobileBreakpoint;

  const closeAllDropdowns = () => {
    dropdowns.forEach((dropdown) => {
      dropdown.classList.remove("is-open");
      const button = dropdown.querySelector(".nav-dropdown-toggle");
      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    });
  };

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");

      if (!menu.classList.contains("active")) {
        closeAllDropdowns();
      }
    });
  }

  dropdowns.forEach((dropdown) => {
    const button = dropdown.querySelector(".nav-dropdown-toggle");

    if (!button) return;

    button.addEventListener("click", (e) => {
      if (isMobileView()) {
        e.preventDefault();
        const isOpen = dropdown.classList.contains("is-open");

        closeAllDropdowns();

        if (!isOpen) {
          dropdown.classList.add("is-open");
          button.setAttribute("aria-expanded", "true");
        }
      }
    });

    button.addEventListener("keydown", (e) => {
      if (!isMobileView() && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        const isOpen = dropdown.classList.contains("is-open");

        closeAllDropdowns();

        if (!isOpen) {
          dropdown.classList.add("is-open");
          button.setAttribute("aria-expanded", "true");
        }
      }
    });

    dropdown.addEventListener("mouseenter", () => {
      if (!isMobileView()) {
        dropdown.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });

    dropdown.addEventListener("mouseleave", () => {
      if (!isMobileView()) {
        dropdown.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", (e) => {
    const clickedInsideMenu = e.target.closest(".nav-wrapper");
    if (!clickedInsideMenu) {
      if (menu) {
        menu.classList.remove("active");
      }
      closeAllDropdowns();
    }
  });

  window.addEventListener("resize", () => {
    if (!isMobileView()) {
      if (menu) {
        menu.classList.remove("active");
      }
      closeAllDropdowns();
    }
  });
});