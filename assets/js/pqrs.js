// =========================================================
// pqrs.js
// Lógica exclusiva de la vista PQRS
// Solo front-end: validación completa, sin envío real
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("pqrsForm");
  if (!form) return;

  const tipoSolicitante = document.getElementById("tipoSolicitante");
  const nombreCompleto = document.getElementById("nombreCompleto");
  const tipoDocumento = document.getElementById("tipoDocumento");
  const numeroDocumento = document.getElementById("numeroDocumento");
  const correoPQRS = document.getElementById("correoPQRS");
  const telefonoPQRS = document.getElementById("telefonoPQRS");
  const tipoPQRS = document.getElementById("tipoPQRS");
  const descripcionPQRS = document.getElementById("descripcionPQRS");
  const archivoPQRS = document.getElementById("archivoPQRS");
  const politicaPQRS = document.getElementById("politicaPQRS");
  const contadorDescripcion = document.getElementById("contadorDescripcion");
  const pqrsStatus = document.getElementById("pqrsStatus");
  const fileDropzone = document.getElementById("fileDropzone");
  const fileInfo = document.getElementById("fileInfo");

  const MAX_FILE_SIZE = 8 * 1024 * 1024;
  const ALLOWED_EXTENSIONS = [
    "pdf", "doc", "docx", "xls", "xlsx", "jpg", "jpeg", "png"
  ];

  const searchForm = document.querySelector(".search-pqrs");
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
    });
  }

  if (descripcionPQRS && contadorDescripcion) {
    const updateCounter = () => {
      contadorDescripcion.textContent = `${descripcionPQRS.value.length} / 1200`;
    };
    descripcionPQRS.addEventListener("input", updateCounter);
    updateCounter();
  }

  if (fileDropzone && archivoPQRS) {
    ["dragenter", "dragover"].forEach((eventName) => {
      fileDropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        fileDropzone.classList.add("dragover");
      });
    });

    ["dragleave", "drop"].forEach((eventName) => {
      fileDropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        fileDropzone.classList.remove("dragover");
      });
    });

    fileDropzone.addEventListener("drop", (e) => {
      const files = e.dataTransfer.files;

      if (files.length > 0) {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(files[0]);
        archivoPQRS.files = dataTransfer.files;
        validarArchivo();
      }
    });

    archivoPQRS.addEventListener("change", () => {
      validarArchivo();
    });
  }

  tipoSolicitante?.addEventListener("change", () => validarSelect(tipoSolicitante, "Selecciona tu perfil."));
  nombreCompleto?.addEventListener("blur", validarNombre);
  tipoDocumento?.addEventListener("change", () => validarSelect(tipoDocumento, "Selecciona el tipo de documento."));
  numeroDocumento?.addEventListener("blur", validarDocumento);
  correoPQRS?.addEventListener("blur", validarCorreo);
  telefonoPQRS?.addEventListener("blur", validarTelefono);
  tipoPQRS?.addEventListener("change", () => validarSelect(tipoPQRS, "Selecciona el tipo de PQRS."));
  descripcionPQRS?.addEventListener("blur", validarDescripcion);
  politicaPQRS?.addEventListener("change", validarPolitica);

  [
    tipoSolicitante, nombreCompleto, tipoDocumento, numeroDocumento,
    correoPQRS, telefonoPQRS, tipoPQRS, descripcionPQRS
  ].forEach((campo) => {
    campo?.addEventListener("input", () => limpiarError(campo));
    campo?.addEventListener("change", () => limpiarError(campo));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    limpiarErroresGenerales();
    if (pqrsStatus) pqrsStatus.textContent = "";

    const validaciones = [
      validarSelect(tipoSolicitante, "Selecciona tu perfil."),
      validarNombre(),
      validarSelect(tipoDocumento, "Selecciona el tipo de documento."),
      validarDocumento(),
      validarCorreo(),
      validarTelefono(),
      validarSelect(tipoPQRS, "Selecciona el tipo de PQRS."),
      validarDescripcion(),
      validarArchivo(),
      validarPolitica()
    ];

    const esValido = validaciones.every(Boolean);

    if (!esValido) {
      if (pqrsStatus) {
        pqrsStatus.textContent = "Por favor corrige los campos marcados antes de continuar.";
        pqrsStatus.classList.remove("success");
        pqrsStatus.classList.add("error");
      }
      return;
    }

    if (pqrsStatus) {
      pqrsStatus.textContent = "Formulario validado correctamente. La solicitud está lista para conectarse al backend.";
      pqrsStatus.classList.remove("error");
      pqrsStatus.classList.add("success");
    }

    form.reset();

    if (contadorDescripcion) {
      contadorDescripcion.textContent = "0 / 1200";
    }

    if (fileInfo) {
      fileInfo.textContent = "";
    }

    const fileError = document.querySelector(".file-error");
    const checkboxError = document.querySelector(".checkbox-error");

    if (fileError) fileError.textContent = "";
    if (checkboxError) checkboxError.textContent = "";
  });

  function validarSelect(campo, mensaje) {
    if (!campo || !campo.value.trim()) {
      mostrarError(campo, mensaje);
      return false;
    }
    limpiarError(campo);
    return true;
  }

  function validarNombre() {
    const valor = nombreCompleto.value.trim();

    if (!valor) {
      mostrarError(nombreCompleto, "Por favor ingresa tu nombre completo.");
      return false;
    }

    if (valor.length < 3) {
      mostrarError(nombreCompleto, "El nombre debe tener al menos 3 caracteres.");
      return false;
    }

    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(valor)) {
      mostrarError(nombreCompleto, "El nombre solo debe contener letras y espacios.");
      return false;
    }

    limpiarError(nombreCompleto);
    return true;
  }

  function validarDocumento() {
    const valor = numeroDocumento.value.trim();

    if (!valor) {
      mostrarError(numeroDocumento, "Por favor ingresa el número de documento.");
      return false;
    }

    if (!/^[A-Za-z0-9\\-]+$/.test(valor)) {
      mostrarError(numeroDocumento, "El documento solo puede contener letras, números y guiones.");
      return false;
    }

    if (valor.length < 5 || valor.length > 20) {
      mostrarError(numeroDocumento, "El documento debe tener entre 5 y 20 caracteres.");
      return false;
    }

    limpiarError(numeroDocumento);
    return true;
  }

  function validarCorreo() {
    const valor = correoPQRS.value.trim();

    if (!valor) {
      mostrarError(correoPQRS, "Por favor ingresa tu correo electrónico.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
      mostrarError(correoPQRS, "Ingresa un correo válido. Ejemplo: nombre@correo.com");
      return false;
    }

    limpiarError(correoPQRS);
    return true;
  }

  function validarTelefono() {
    const valor = telefonoPQRS.value.trim();

    if (!valor) {
      mostrarError(telefonoPQRS, "Por favor ingresa tu teléfono o celular.");
      return false;
    }

    if (!/^[\d\s+\-()]+$/.test(valor)) {
      mostrarError(telefonoPQRS, "El teléfono solo puede contener números y símbolos como + - ( ).");
      return false;
    }

    const digits = valor.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      mostrarError(telefonoPQRS, "El teléfono debe tener entre 7 y 15 dígitos.");
      return false;
    }

    limpiarError(telefonoPQRS);
    return true;
  }

  function validarDescripcion() {
    const valor = descripcionPQRS.value.trim();

    if (!valor) {
      mostrarError(descripcionPQRS, "Por favor escribe la descripción de tu solicitud.");
      return false;
    }

    if (valor.length < 15) {
      mostrarError(descripcionPQRS, "La descripción debe tener al menos 15 caracteres.");
      return false;
    }

    if (valor.length > 1200) {
      mostrarError(descripcionPQRS, "La descripción no puede superar los 1200 caracteres.");
      return false;
    }

    limpiarError(descripcionPQRS);
    return true;
  }

  function validarArchivo() {
    const fileError = document.querySelector(".file-error");
    if (fileError) fileError.textContent = "";

    if (!archivoPQRS.files || archivoPQRS.files.length === 0) {
      if (fileInfo) fileInfo.textContent = "";
      return true;
    }

    const file = archivoPQRS.files[0];
    const extension = file.name.split(".").pop().toLowerCase();

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      if (fileError) fileError.textContent = "Formato de archivo no permitido.";
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      if (fileError) fileError.textContent = "El archivo no puede superar los 8MB.";
      return false;
    }

    if (fileInfo) {
      fileInfo.textContent = `Archivo adjunto: ${file.name}`;
    }

    return true;
  }

  function validarPolitica() {
    const checkboxError = document.querySelector(".checkbox-error");

    if (!politicaPQRS.checked) {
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

  function mostrarError(campo, mensaje) {
    const grupo = campo.closest(".form-group");
    if (!grupo) return;

    const error = grupo.querySelector(".error-message");
    if (error) error.textContent = mensaje;

    campo.setAttribute("aria-invalid", "true");
  }

  function limpiarError(campo) {
    const grupo = campo.closest(".form-group");
    if (!grupo) return;

    const error = grupo.querySelector(".error-message");
    if (error) error.textContent = "";

    campo.removeAttribute("aria-invalid");
  }

  function limpiarErroresGenerales() {
    const errores = form.querySelectorAll(".error-message");
    errores.forEach((error) => {
      error.textContent = "";
    });

    const campos = form.querySelectorAll("input, textarea, select");
    campos.forEach((campo) => {
      campo.removeAttribute("aria-invalid");
    });
  }
});