/**
 * ==========================================================================
 * LÓGICA DE CONTROL DE INTERFAZ, VALIDACIONES Y SIMULACIÓN DE CORREO ELECTRONICO
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", function () {
    // Declaración de elementos del DOM
    const formulario = document.getElementById("formContacto");
    const modalConfirmacionElemento = document.getElementById("modalConfirmacion");
    
    // Instanciación del componente Modal de Bootstrap 5
    const modalConfirmacionInstance = new bootstrap.Modal(modalConfirmacionElemento);

    /**
     * Gestión del Evento de Envío del Formulario con Validación e Intercepción de Correo
     */
    formulario.addEventListener("submit", function (evento) {
        // Detener la propagación predeterminada si el formulario no cumple con los criterios de validación HTML5
        if (!formulario.checkValidity()) {
            evento.preventDefault();
            evento.stopPropagation();
            formulario.classList.add("was-validated");
            return;
        }

        // Si la validación es correcta, prevenimos el refresco de página para ejecutar la lógica personalizada
        evento.preventDefault();

        // Extracción limpia de los valores sanitizados ingresados por el usuario
        const nombre = document.getElementById("inputName").value.trim();
        const email = document.getElementById("inputEmail").value.trim();
        const mensaje = document.getElementById("inputMessage").value.trim();

        // Definición estructurada de los parámetros del cliente de correo (Mailto link)
        const correoDestino = "clinica@huellitas.com.do";
        const asunto = encodeURIComponent(`Nuevo Mensaje de Contacto Web - ${nombre}`);
        const cuerpoMensaje = encodeURIComponent(
            `Detalles del Formulario Enviado:\n` +
            `-----------------------------------\n` +
            `Remitente: ${nombre}\n` +
            `Email de Contacto: ${email}\n\n` +
            `Mensaje/Caso Clínico:\n${mensaje}\n`
        );

        // Construcción de la URL de llamada al protocolo de correo electrónico del sistema operativo
        const urlMailto = `mailto:${correoDestino}?subject=${asunto}&body=${cuerpoMensaje}`;

        /**
         * Disparador del Modal y Ejecución de Llamada de Protocolo
         * El modal simula el procesamiento y notifica que se está abriendo la aplicación externa.
         */
        modalConfirmacionInstance.show();

        // Ejecución en segundo plano de la apertura de la aplicación de correo electrónico predeterminada
        window.location.href = urlMailto;

        // Limpieza integral de los campos y restablecimiento del estado visual del formulario
        formulario.reset();
        formulario.classList.remove("was-validated");
    });
});