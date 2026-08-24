// =========================================================
// eventos.js
// Catálogo, filtros y modal de la vista Eventos
// Fuente de contenidos: CRONOGRAMA EVENTOS BIBLIOTECA 2026
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const eventos = [
  {
    "id": 1,
    "title": "Día Internacional de la Educación",
    "description": "Esta fecha reconoce la educación como un derecho humano y destaca su papel fundamental en la construcción de sociedades pacíficas, inclusivas y sostenibles. Para una biblioteca, es una oportunidad para desarrollar actividades que relacionen la lectura con el aprendizaje permanente, como clubes de lectura, jornadas de lectura en voz alta, talleres de escritura, encuentros con docentes o actividades que permitan reflexionar sobre el derecho de niños, niñas y jóvenes a aprender y acceder a la cultura.",
    "dateText": "24 de enero",
    "image": "assets/img/eventos/1.png",
    "category": "Educación y formación",
    "dateStart": "2026-01-24",
    "dateEnd": "2026-01-24"
  },
  {
    "id": 2,
    "title": "Día Internacional de Conmemoración en Memoria de las Víctimas del Holocausto.",
    "description": "Esta jornada busca mantener viva la memoria histórica y promover la educación sobre el Holocausto para prevenir el odio, la discriminación y la intolerancia. Desde la biblioteca puede abordarse mediante lecturas de memoria, literatura testimonial, exposiciones bibliográficas o actividades de reflexión sobre la importancia de conservar las historias y testimonios de las comunidades.",
    "dateText": "27 de enero",
    "image": "assets/img/eventos/2.png",
    "category": "Inclusión y derechos",
    "dateStart": "2026-01-27",
    "dateEnd": "2026-01-27"
  },
  {
    "id": 3,
    "title": "Día Mundial de la Radio.",
    "description": "La radio es un medio fundamental para la comunicación, la educación y la difusión cultural. Esta fecha puede vincularse con la biblioteca mediante talleres de creación de podcasts, lectura de cuentos para radio, narración oral, entrevistas a escritores o habitantes de la comunidad y ejercicios de creación de guiones, fortaleciendo la expresión oral y escrita",
    "dateText": "13 de febrero",
    "image": "assets/img/eventos/3.png",
    "category": "Comunicación e información",
    "dateStart": "2026-02-13",
    "dateEnd": "2026-02-13"
  },
  {
    "id": 4,
    "title": "Día Internacional de la Lengua Materna.",
    "description": "Esta fecha reconoce la importancia de la diversidad lingüística y cultural y promueve la preservación y transmisión de las lenguas como parte fundamental de la identidad de los pueblos. UNESCO destaca que las lenguas permiten transmitir conocimientos tradicionales y culturas, por lo que resulta especialmente pertinente para proyectos de memoria y patrimonio local.  En la biblioteca puede celebrarse mediante recopilación de palabras y expresiones locales, relatos de tradición oral, talleres de lenguas indígenas o regionales, creación de diccionarios comunitarios y actividades intergeneracionales.",
    "dateText": "21 de febrero",
    "image": "assets/img/eventos/4.png",
    "category": "Cultura y patrimonio",
    "dateStart": "2026-02-21",
    "dateEnd": "2026-02-21"
  },
  {
    "id": 5,
    "title": "Día Mundial de la Poesía.",
    "description": "Es una de las fechas más importantes para una biblioteca vinculada con la literatura. UNESCO estableció esta celebración para promover la diversidad lingüística mediante la expresión poética y favorecer la visibilización de las lenguas en peligro. También invita a fortalecer la lectura, escritura y enseñanza de la poesía como herramientas de reflexión, diálogo y expresión.  Puede celebrarse con recitales, micrófono abierto, talleres de creación poética, poesía mural, intercambio de poemas, encuentros con escritores y actividades de poesía para niños y jóvenes.",
    "dateText": "21 de marzo",
    "image": "assets/img/eventos/5.png",
    "category": "Literatura y lectura",
    "dateStart": "2026-03-21",
    "dateEnd": "2026-03-21"
  },
  {
    "id": 6,
    "title": "Día Mundial de la Narración Oral",
    "description": "Es una celebración internacional dedicada al arte de contar historias. Aunque no corresponde a una conmemoración oficial de Naciones Unidas o UNESCO, tiene gran relevancia para programas de promoción de lectura y tradición oral. Es una excelente oportunidad para realizar jornadas de cuentos, narración oral, mitos y leyendas, historias familiares y relatos de adultos mayores.",
    "dateText": "20 de marzo",
    "image": "assets/img/eventos/6.png",
    "category": "Literatura y lectura",
    "dateStart": "2026-03-20",
    "dateEnd": "2026-03-20"
  },
  {
    "id": 7,
    "title": "Día Internacional del Libro Infantil y Juvenil.",
    "description": "Esta celebración, promovida internacionalmente por el International Board on Books for Young People (IBBY), coincide con el nacimiento de Hans Christian Andersen y busca fomentar el gusto por los libros y la lectura entre niños y jóvenes. Es especialmente apropiada para bibliotecas infantiles y escolares y puede trabajarse mediante cuentos, ilustración, creación de personajes, talleres de escritura infantil, búsquedas literarias y encuentros con autores.",
    "dateText": "2 de abril",
    "image": "assets/img/eventos/7.png",
    "category": "Infancia y juego",
    "dateStart": "2026-04-02",
    "dateEnd": "2026-04-02"
  },
  {
    "id": 8,
    "title": "Día Mundial del Libro y del Derecho de Autor.",
    "description": "Es una de las principales fechas del calendario bibliotecario. UNESCO celebra este día como reconocimiento al poder de los libros para conectar generaciones, culturas e ideas. La fecha también permite destacar el derecho de autor y el ecosistema del libro, incluyendo lectores, escritores, editoriales, librerías y bibliotecas. Puede conmemorarse mediante ferias del libro, intercambios de libros, maratones de lectura, presentaciones de autores, talleres literarios, exposiciones y actividades de promoción de lectura.",
    "dateText": "23 de abril",
    "image": "assets/img/eventos/8.png",
    "category": "Literatura y lectura",
    "dateStart": "2026-04-23",
    "dateEnd": "2026-04-23"
  },
  {
    "id": 9,
    "title": "Festival del libro de Tenjo \"Territorios Bioculturales\"",
    "description": "El Festival del Libro de Tenjo es un espacio cultural y literario orientado a promover la lectura, la escritura, la creación literaria y el encuentro de la comunidad con diferentes actores del sector editorial, como escritores, editoriales, librerías, bibliotecas y proyectos culturales. A través de una programación que integra talleres, conversatorios, presentaciones de libros, muestras culturales y espacios de promoción de lectura, el festival busca fortalecer el acceso al libro, el intercambio de saberes, la participación comunitaria y la visibilización de iniciativas culturales y emprendimientos vinculados con la literatura y el territorio.",
    "dateText": "abril",
    "image": "assets/img/eventos/9.png",
    "category": "Literatura y lectura",
    "dateStart": "2026-04-01",
    "dateEnd": "2026-04-30"
  },
  {
    "id": 10,
    "title": "Día Mundial de la Libertad de Prensa.",
    "description": "Esta fecha destaca la importancia de la libertad de expresión, el acceso a la información y el papel del periodismo en las sociedades democráticas. Desde la biblioteca puede trabajarse mediante talleres de escritura periodística, creación de periódicos comunitarios, análisis de noticias, entrevistas y ejercicios sobre cómo distinguir información confiable.",
    "dateText": "3 de mayo",
    "image": "assets/img/eventos/10.png",
    "category": "Comunicación e información",
    "dateStart": "2026-05-03",
    "dateEnd": "2026-05-03"
  },
  {
    "id": 11,
    "title": "Día Mundial de la Diversidad Cultural para el Diálogo y el Desarrollo.",
    "description": "Esta fecha permite reconocer la diversidad de culturas y su contribución al desarrollo y al diálogo entre comunidades. Para una biblioteca resulta especialmente pertinente para promover literatura de diferentes regiones, culturas y comunidades, así como actividades de intercambio de relatos, tradiciones, gastronomía, música y memoria.",
    "dateText": "21 de mayo",
    "image": "assets/img/eventos/11.png",
    "category": "Cultura y patrimonio",
    "dateStart": "2026-05-21",
    "dateEnd": "2026-05-21"
  },
  {
    "id": 12,
    "title": "Día Internacional del Juego.",
    "description": "Esta fecha es especialmente pertinente para programas de primera infancia y promoción de lectura, ya que permite reconocer el juego como una experiencia fundamental para el desarrollo y el aprendizaje. Puede vincularse con cuentos-juego, estaciones literarias, juegos de palabras, dramatizaciones, búsqueda de personajes y actividades de lectura para bebés y niños.",
    "dateText": "11 de junio",
    "image": "assets/img/eventos/12.png",
    "category": "Infancia y juego",
    "dateStart": "2026-06-11",
    "dateEnd": "2026-06-11"
  },
  {
    "id": 13,
    "title": "Día Mundial de la Lengua Kiswahili.",
    "description": "UNESCO reconoce esta fecha para destacar la lengua kiswahili, su riqueza cultural y su importancia como vehículo de comunicación y expresión. Es una buena oportunidad para hablar sobre diversidad lingüística y explorar cómo diferentes lenguas construyen y transmiten conocimientos, historias y culturas.",
    "dateText": "7 de julio",
    "image": "assets/img/eventos/13.png",
    "category": "Cultura y patrimonio",
    "dateStart": "2026-07-07",
    "dateEnd": "2026-07-07"
  },
  {
    "id": 14,
    "title": "Día Internacional de los Pueblos Indígenas.",
    "description": "Es una fecha de especial importancia para bibliotecas que trabajan memoria, territorio y patrimonio. Permite reconocer las culturas, lenguas, conocimientos y tradiciones de los pueblos indígenas. Puede desarrollarse mediante lectura de mitos y leyendas, narración oral, recopilación de palabras ancestrales, exposiciones de literatura indígena y encuentros intergeneracionales.",
    "dateText": "9 de agosto",
    "image": "assets/img/eventos/14.png",
    "category": "Cultura y patrimonio",
    "dateStart": "2026-08-09",
    "dateEnd": "2026-08-09"
  },
  {
    "id": 15,
    "title": "Encuentro de Poesía de Tenjo",
    "description": "El Encuentro de Poesía de Tenjo es uno de los eventos literarios de mayor trayectoria de la Biblioteca Municipal y constituye un espacio para promover la creación poética, la expresión literaria y el encuentro de diferentes generaciones alrededor de la palabra. A lo largo de sus ediciones ha incorporado temáticas relacionadas con el territorio, el patrimonio, la cultura, el arte y la naturaleza, y ha ampliado sus lenguajes mediante talleres, conversatorios, premiaciones, presentaciones artísticas y, en su XXVII edición, la integración del Encuentro de Coros, fortaleciendo así la participación comunitaria y el vínculo entre literatura, música, identidad y cultura.",
    "dateText": "agosto",
    "image": "assets/img/eventos/15.png",
    "category": "Literatura y lectura",
    "dateStart": "2026-08-01",
    "dateEnd": "2026-08-31"
  },
  {
    "id": 16,
    "title": "Día Internacional de la Alfabetización.",
    "description": "Es una fecha fundamental para las bibliotecas porque destaca la alfabetización como un derecho humano y como base para acceder a conocimientos, oportunidades y otros derechos. UNESCO señala que la alfabetización contribuye a sociedades más justas, pacíficas e inclusivas.  Puede celebrarse mediante campañas de lectura, talleres de comprensión lectora, escritura, alfabetización de adultos, actividades de lectura familiar y promoción de los servicios bibliotecarios.",
    "dateText": "8 de septiembre",
    "image": "assets/img/eventos/16.png",
    "category": "Educación y formación",
    "dateStart": "2026-09-08",
    "dateEnd": "2026-09-08"
  },
  {
    "id": 17,
    "title": "Día Internacional de la Lengua de Señas.",
    "description": "Esta fecha reconoce la importancia de las lenguas de señas y el derecho de las personas sordas a acceder a la comunicación y la información. Para una biblioteca es una oportunidad para promover la inclusión mediante cuentos en lengua de señas, actividades bilingües, materiales accesibles y sensibilización sobre la diversidad comunicativa.",
    "dateText": "23 de septiembre",
    "image": "assets/img/eventos/17.png",
    "category": "Inclusión y derechos",
    "dateStart": "2026-09-23",
    "dateEnd": "2026-09-23"
  },
  {
    "id": 18,
    "title": "Día Internacional del Acceso Universal a la Información.",
    "description": "Esta fecha reconoce la importancia de que todas las personas puedan acceder a información de manera oportuna y adecuada. UNESCO destaca su relación con la participación social, la toma de decisiones informadas, la innovación y la inclusión.  Puede trabajarse mediante talleres de búsqueda y selección de información, alfabetización informacional, uso responsable de internet y actividades sobre el papel de las bibliotecas como espacios de acceso democrático al conocimiento.",
    "dateText": "28 de septiembre",
    "image": "assets/img/eventos/18.png",
    "category": "Comunicación e información",
    "dateStart": "2026-09-28",
    "dateEnd": "2026-09-28"
  },
  {
    "id": 19,
    "title": "Día Mundial de las y los Docentes.",
    "description": "Esta fecha reconoce el papel de los docentes en la educación y la formación de las nuevas generaciones. Para una biblioteca representa una oportunidad para fortalecer la articulación con instituciones educativas y desarrollar actividades de lectura, escritura, reconocimiento a docentes, encuentros pedagógicos y estrategias de promoción de lectura.",
    "dateText": "5 de octubre",
    "image": "assets/img/eventos/19.png",
    "category": "Educación y formación",
    "dateStart": "2026-10-05",
    "dateEnd": "2026-10-05"
  },
  {
    "id": 20,
    "title": "Día Internacional del Patrimonio Cultural Inmaterial.",
    "description": "Es especialmente pertinente para proyectos de memoria y tradición oral. Permite reconocer prácticas, conocimientos, expresiones, relatos y tradiciones transmitidos entre generaciones. En una biblioteca puede desarrollarse mediante recopilación de mitos y leyendas, entrevistas a adultos mayores, talleres de memoria oral y creación de publicaciones comunitarias.",
    "dateText": "17 de octubre",
    "image": "assets/img/eventos/20.png",
    "category": "Cultura y patrimonio",
    "dateStart": "2026-10-17",
    "dateEnd": "2026-10-17"
  },
  {
    "id": 21,
    "title": "Día Mundial de la Filosofía.",
    "description": "Aunque no es exclusivamente literario, puede vincularse muy bien con la lectura y el pensamiento crítico. UNESCO lo relaciona con la reflexión sobre cuestiones fundamentales de la humanidad. En bibliotecas puede trabajarse mediante clubes de lectura filosófica, preguntas a partir de cuentos, debates y actividades de pensamiento crítico para niños y jóvenes.",
    "dateText": "20 de noviembre",
    "image": "assets/img/eventos/21.png",
    "category": "Literatura y lectura",
    "dateStart": "2026-11-20",
    "dateEnd": "2026-11-20"
  },
  {
    "id": 22,
    "title": "Día de los Derechos Humanos.",
    "description": "Puede vincularse con la literatura testimonial, la lectura de cuentos y novelas relacionados con derechos, libertad, igualdad y dignidad. La biblioteca puede desarrollar lecturas comentadas, exposiciones bibliográficas y talleres de escritura donde los participantes reflexionen sobre los derechos humanos desde sus propias experiencias y territorios",
    "dateText": "10 de diciembre",
    "image": "assets/img/eventos/22.png",
    "category": "Inclusión y derechos",
    "dateStart": "2026-12-10",
    "dateEnd": "2026-12-10"
  }
];

  const grid = document.getElementById("eventosGrid");
  const inputBusqueda = document.getElementById("eventoBusqueda");
  const selectCategoria = document.getElementById("eventoCategoria");
  const fechaDesde = document.getElementById("eventoFechaDesde");
  const fechaHasta = document.getElementById("eventoFechaHasta");
  const btnBuscar = document.getElementById("eventoBuscar");
  const btnLimpiar = document.getElementById("eventoLimpiar");
  const btnLimpiarEmpty = document.getElementById("eventoLimpiarEmpty");
  const contador = document.getElementById("eventosContador");
  const emptyState = document.getElementById("eventosEmpty");

  const modal = document.getElementById("eventoModal");
  const modalImagen = document.getElementById("eventoModalImagen");
  const modalCategoria = document.getElementById("eventoModalCategoria");
  const modalFecha = document.getElementById("eventoModalFecha");
  const modalTitulo = document.getElementById("eventoModalTitulo");
  const modalDescripcion = document.getElementById("eventoModalDescripcion");
  const modalCloseElements = document.querySelectorAll("[data-evento-close]");

  let lastFocusedElement = null;

  const normalize = (text) =>
    String(text ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

  const createExcerpt = (text, maxLength = 132) => {
    const clean = String(text ?? "").replace(/\s+/g, " ").trim();

    if (clean.length <= maxLength) {
      return `${clean}...`;
    }

    const cut = clean.slice(0, maxLength);
    const lastSpace = cut.lastIndexOf(" ");
    return `${cut.slice(0, lastSpace > 85 ? lastSpace : maxLength).trim()}...`;
  };

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const renderEventos = (items) => {
    if (!grid) return;

    grid.innerHTML = items
      .map(
        (evento) => `
          <article
            class="evento-card"
            data-event-id="${evento.id}"
            data-category="${escapeHtml(evento.category)}"
            data-date-start="${evento.dateStart}"
            data-date-end="${evento.dateEnd}"
          >
            <div class="evento-card-date-row">
              <span class="evento-card-date">${escapeHtml(evento.dateText)}</span>
            </div>

            <div class="evento-card-media">
              <img
                src="${evento.image}"
                alt="${escapeHtml(evento.title)}"
                loading="lazy"
              >
            </div>

            <div class="evento-card-body">
              <span class="evento-card-category" title="${escapeHtml(evento.category)}">
                ${escapeHtml(evento.category)}
              </span>

              <h3>${escapeHtml(evento.title)}</h3>

              <p class="evento-card-resumen">
                ${escapeHtml(createExcerpt(evento.description))}
              </p>

              <button
                type="button"
                class="evento-card-action"
                data-open-event="${evento.id}"
                aria-label="Conocer más sobre ${escapeHtml(evento.title)}"
              >
                Conoce más
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </article>
        `
      )
      .join("");

    grid.querySelectorAll(".evento-card").forEach((card, index) => {
      card.style.opacity = "0";
      card.style.animation = "fadeUpEvento 0.55s ease forwards";
      card.style.animationDelay = `${Math.min(index, 9) * 0.045}s`;
    });

    grid.querySelectorAll("[data-open-event]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = Number(button.dataset.openEvent);
        const evento = eventos.find((item) => item.id === id);

        if (evento) {
          openModal(evento, button);
        }
      });
    });

    if (contador) {
      contador.textContent =
        items.length === 1
          ? "1 evento encontrado"
          : `${items.length} eventos encontrados`;
    }

    if (emptyState) {
      emptyState.hidden = items.length > 0;
    }
  };

  const getFilteredEventos = () => {
    const term = normalize(inputBusqueda?.value);
    const category = selectCategoria?.value ?? "";
    const from = fechaDesde?.value ?? "";
    const to = fechaHasta?.value ?? "";

    return eventos.filter((evento) => {
      const searchable = normalize(
        `${evento.title} ${evento.description} ${evento.category} ${evento.dateText}`
      );

      const matchesText = !term || searchable.includes(term);
      const matchesCategory = !category || evento.category === category;

      // El evento coincide si su rango se cruza con el rango buscado.
      const matchesFrom = !from || evento.dateEnd >= from;
      const matchesTo = !to || evento.dateStart <= to;

      return matchesText && matchesCategory && matchesFrom && matchesTo;
    });
  };

  const applyFilters = () => {
    renderEventos(getFilteredEventos());
  };

  const clearFilters = () => {
    if (inputBusqueda) inputBusqueda.value = "";
    if (selectCategoria) selectCategoria.value = "";
    if (fechaDesde) fechaDesde.value = "";
    if (fechaHasta) fechaHasta.value = "";

    renderEventos(eventos);
  };

  const openModal = (evento, trigger) => {
    if (!modal) return;

    lastFocusedElement = trigger;

    if (modalImagen) {
      modalImagen.src = evento.image;
      modalImagen.alt = evento.title;
    }

    if (modalCategoria) modalCategoria.textContent = evento.category;
    if (modalFecha) modalFecha.textContent = evento.dateText;
    if (modalTitulo) modalTitulo.textContent = evento.title;
    if (modalDescripcion) modalDescripcion.textContent = evento.description;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("evento-modal-open");

    modal.querySelector(".evento-modal-close")?.focus();
  };

  const closeModal = () => {
    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("evento-modal-open");

    if (modalImagen) {
      modalImagen.src = "";
      modalImagen.alt = "";
    }

    lastFocusedElement?.focus();
  };

  btnBuscar?.addEventListener("click", applyFilters);
  btnLimpiar?.addEventListener("click", clearFilters);
  btnLimpiarEmpty?.addEventListener("click", clearFilters);

  inputBusqueda?.addEventListener("input", applyFilters);
  selectCategoria?.addEventListener("change", applyFilters);
  fechaDesde?.addEventListener("change", applyFilters);
  fechaHasta?.addEventListener("change", applyFilters);

  inputBusqueda?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyFilters();
    }
  });

  modalCloseElements.forEach((element) => {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeModal();
    }
  });

  renderEventos(eventos);
});

const eventosAnimationStyle = document.createElement("style");

eventosAnimationStyle.textContent = `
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

  @media (prefers-reduced-motion: reduce) {
    .evento-card {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
`;

document.head.appendChild(eventosAnimationStyle);