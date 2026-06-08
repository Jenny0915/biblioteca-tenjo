// =========================================================
// contacto.js
// Lógica exclusiva de la vista Contacto
// Solo front-end: validación completa, sin envío real
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactoForm");
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const telefono = document.getElementById("telefono");
  const mensaje = document.getElementById("mensaje");
  const politica = document.getElementById("politica");
  const contadorMensaje = document.getElementById("contadorMensaje");
  const formStatus = document.getElementById("formStatus");

  if (!form) return;

  // =========================
  // Buscador superior
  // =========================
  const searchForm = document.querySelector(".search-contacto");
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
    });
  }

  // =========================
  // Contador de caracteres
  // =========================
  if (mensaje && contadorMensaje) {
    const actualizarContador = () => {
      contadorMensaje.textContent = `${mensaje.value.length} / 1000`;
    };

    mensaje.addEventListener("input", actualizarContador);
    actualizarContador();
  }

  // =========================
  // Validación en tiempo real
  // =========================
  nombre?.addEventListener("blur", () => validarNombre());
  correo?.addEventListener("blur", () => validarCorreo());
  telefono?.addEventListener("blur", () => validarTelefono());
  mensaje?.addEventListener("blur", () => validarMensaje());
  politica?.addEventListener("change", () => validarPolitica());

  nombre?.addEventListener("input", () => limpiarError(nombre));
  correo?.addEventListener("input", () => limpiarError(correo));
  telefono?.addEventListener("input", () => limpiarError(telefono));
  mensaje?.addEventListener("input", () => limpiarError(mensaje));
  politica?.addEventListener("change", () => limpiarErrorCheckbox());

  // =========================
  // Submit
  // =========================
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    limpiarErroresGenerales();
    formStatus.textContent = "";

    const nombreValido = validarNombre();
    const correoValido = validarCorreo();
    const telefonoValido = validarTelefono();
    const mensajeValido = validarMensaje();
    const politicaValida = validarPolitica();

    const formularioValido =
      nombreValido &&
      correoValido &&
      telefonoValido &&
      mensajeValido &&
      politicaValida;

    if (!formularioValido) {
      formStatus.textContent = "Por favor corrige los campos marcados antes de continuar.";
      formStatus.classList.remove("success");
      formStatus.classList.add("error");
      return;
    }

    formStatus.textContent = "Formulario validado correctamente. Tu mensaje está listo para enviarse cuando conectemos el backend.";
    formStatus.classList.remove("error");
    formStatus.classList.add("success");

    form.reset();

    if (contadorMensaje) {
      contadorMensaje.textContent = "0 / 1000";
    }
  });

  // =========================
  // Funciones de validación
  // =========================
  function validarNombre() {
    const valor = nombre.value.trim();

    if (!valor) {
      mostrarError(nombre, "Por favor ingresa tu nombre completo.");
      return false;
    }

    if (valor.length < 3) {
      mostrarError(nombre, "El nombre debe tener al menos 3 caracteres.");
      return false;
    }

    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(valor)) {
      mostrarError(nombre, "El nombre solo debe contener letras y espacios.");
      return false;
    }

    limpiarError(nombre);
    return true;
  }

  function validarCorreo() {
    const valor = correo.value.trim();

    if (!valor) {
      mostrarError(correo, "Por favor ingresa tu correo electrónico.");
      return false;
    }

    if (!validarEmail(valor)) {
      mostrarError(correo, "Ingresa un correo válido. Ejemplo: nombre@correo.com");
      return false;
    }

    limpiarError(correo);
    return true;
  }

  function validarTelefono() {
    const valor = telefono.value.trim();

    if (!valor) {
      limpiarError(telefono);
      return true;
    }

    // Permite números, espacios, +, paréntesis y guiones
    if (!/^[\d\s+\-()]+$/.test(valor)) {
      mostrarError(telefono, "El teléfono solo puede contener números y símbolos como + - ( ).");
      return false;
    }

    const soloDigitos = valor.replace(/\D/g, "");
    if (soloDigitos.length < 7 || soloDigitos.length > 15) {
      mostrarError(telefono, "El teléfono debe tener entre 7 y 15 dígitos.");
      return false;
    }

    limpiarError(telefono);
    return true;
  }

  function validarMensaje() {
    const valor = mensaje.value.trim();

    if (!valor) {
      mostrarError(mensaje, "Por favor escribe tu mensaje.");
      return false;
    }

    if (valor.length < 10) {
      mostrarError(mensaje, "El mensaje debe tener al menos 10 caracteres.");
      return false;
    }

    if (valor.length > 1000) {
      mostrarError(mensaje, "El mensaje no puede superar los 1000 caracteres.");
      return false;
    }

    limpiarError(mensaje);
    return true;
  }

  function validarPolitica() {
    const checkboxError = document.querySelector(".checkbox-error");

    if (!politica.checked) {
      if (checkboxError) {
        checkboxError.textContent = "Debes aceptar la política de tratamiento de datos.";
      }
      return false;
    }

    if (checkboxError) {
      checkboxError.textContent = "";
    }
    return true;
  }

  // =========================
  // Utilidades
  // =========================
  function validarEmail(email) {
    // Validación técnica razonable para front-end
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function mostrarError(campo, mensajeError) {
    const grupo = campo.closest(".form-group");
    if (!grupo) return;

    const error = grupo.querySelector(".error-message");
    if (error) {
      error.textContent = mensajeError;
    }

    campo.setAttribute("aria-invalid", "true");
  }

  function limpiarError(campo) {
    const grupo = campo.closest(".form-group");
    if (!grupo) return;

    const error = grupo.querySelector(".error-message");
    if (error) {
      error.textContent = "";
    }

    campo.removeAttribute("aria-invalid");
  }

  function limpiarErrorCheckbox() {
    const checkboxError = document.querySelector(".checkbox-error");
    if (checkboxError) {
      checkboxError.textContent = "";
    }
  }

  function limpiarErroresGenerales() {
    const errores = form.querySelectorAll(".error-message");
    errores.forEach((error) => {
      error.textContent = "";
    });

    const campos = form.querySelectorAll("input, textarea");
    campos.forEach((campo) => {
      campo.removeAttribute("aria-invalid");
    });

    limpiarErrorCheckbox();
  }
});