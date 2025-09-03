function agregarAlCarrito(producto) {
  alert(`${producto} agregado al carrito.`);
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formFinalizar");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const inputs = form.querySelectorAll("input");
      const datos = {};
      inputs.forEach(input => {
        datos[input.placeholder] = input.value;
      });

      document.getElementById("resultado").innerText =
        "Datos guardados:\n" + JSON.stringify(datos, null, 2);

      // Puedes guardar en localStorage si lo deseas:
      // localStorage.setItem("datosCompra", JSON.stringify(datos));
    });
  }
});
