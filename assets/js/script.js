// =========================================================
// script.js
// Interacciones globales del sitio
// =========================================================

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

// Scroll horizontal de recomendaciones literarias
document.addEventListener("DOMContentLoaded", () => {
  const booksContainer = document.querySelector(".books");

  if (booksContainer) {
    booksContainer.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

        event.preventDefault();
        booksContainer.scrollLeft += event.deltaY;
      },
      { passive: false }
    );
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
      const menuIsOpen = menu.classList.toggle("active");
      toggle.setAttribute("aria-expanded", String(menuIsOpen));

      if (!menuIsOpen) {
        closeAllDropdowns();
      }
    });

    toggle.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle.click();
      }
    });
  }

  dropdowns.forEach((dropdown) => {
    const button = dropdown.querySelector(".nav-dropdown-toggle");

    if (!button) return;

    button.addEventListener("click", (event) => {
      if (!isMobileView()) return;

      event.preventDefault();

      const isOpen = dropdown.classList.contains("is-open");
      closeAllDropdowns();

      if (!isOpen) {
        dropdown.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });

    button.addEventListener("keydown", (event) => {
      if (!isMobileView() && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();

        const isOpen = dropdown.classList.contains("is-open");
        closeAllDropdowns();

        if (!isOpen) {
          dropdown.classList.add("is-open");
          button.setAttribute("aria-expanded", "true");
        }
      }

      if (event.key === "Escape") {
        dropdown.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
        button.focus();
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

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = event.target.closest(".nav-wrapper");

    if (!clickedInsideMenu) {
      if (menu) {
        menu.classList.remove("active");
      }

      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
      }

      closeAllDropdowns();
    }
  });

  window.addEventListener("resize", () => {
    if (!isMobileView()) {
      if (menu) {
        menu.classList.remove("active");
      }

      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
      }

      closeAllDropdowns();
    }
  });
});

// Filtros del calendario de eventos
document.addEventListener("DOMContentLoaded", () => {
  const filtersForm = document.getElementById("calendarFilters");
  const searchInput = document.getElementById("eventSearch");
  const categorySelect = document.getElementById("eventCategory");
  const dateFromInput = document.getElementById("eventDateFrom");
  const dateToInput = document.getElementById("eventDateTo");
  const eventCards = Array.from(document.querySelectorAll(".calendar-card"));
  const emptyMessage = document.getElementById("calendarEmpty");

  if (
    !filtersForm ||
    !searchInput ||
    !categorySelect ||
    !dateFromInput ||
    !dateToInput ||
    !eventCards.length
  ) {
    return;
  }

  const normalizeText = (value) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const filterEvents = () => {
    const searchTerm = normalizeText(searchInput.value);
    const selectedCategory = categorySelect.value;
    const dateFrom = dateFromInput.value;
    const dateTo = dateToInput.value;

    let visibleEvents = 0;

    eventCards.forEach((card) => {
      const cardTitle = normalizeText(card.dataset.title || "");
      const cardCategory = card.dataset.category || "";
      const cardDate = card.dataset.date || "";

      const matchesSearch =
        searchTerm === "" || cardTitle.includes(searchTerm);

      const matchesCategory =
        selectedCategory === "" || cardCategory === selectedCategory;

      const matchesDateFrom =
        dateFrom === "" || (cardDate !== "" && cardDate >= dateFrom);

      const matchesDateTo =
        dateTo === "" || (cardDate !== "" && cardDate <= dateTo);

      const shouldShow =
        matchesSearch &&
        matchesCategory &&
        matchesDateFrom &&
        matchesDateTo;

      card.hidden = !shouldShow;

      if (shouldShow) {
        visibleEvents += 1;
      }
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleEvents !== 0;
    }
  };

  filtersForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterEvents();
  });

  searchInput.addEventListener("input", filterEvents);
  categorySelect.addEventListener("change", filterEvents);
  dateFromInput.addEventListener("change", filterEvents);
  dateToInput.addEventListener("change", filterEvents);
});