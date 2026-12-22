
// ==============================
// CARRITO DE COMPRAS
// ==============================

let cantidad = 0;
let total = 0;
let productosCarrito = [];

function agregarCarrito(nombre, precio) {

    cantidad++;
    total += precio;

    productosCarrito.push({
        nombre: nombre,
        precio: precio
    });

    document.getElementById("cantidad").textContent = cantidad;

    document.getElementById("total").textContent =
        total.toLocaleString("es-PY");

    let lista = document.getElementById("listaCarrito");

    let producto = document.createElement("p");

    producto.textContent = nombre + " - Gs. " +
        precio.toLocaleString("es-PY");

    lista.appendChild(producto);
}


// ==============================
// CONSULTAR POR WHATSAPP
// ==============================

document.getElementById("consultarWhatsApp").addEventListener("click", function() {

    if (productosCarrito.length === 0) {
        alert("Primero debes agregar un producto al carrito.");
        return;
    }

    let mensaje = "¡Hola, TECH STORE! Quisiera consultar por estos productos:\n\n";

    productosCarrito.forEach(function(producto) {
        mensaje += "- " + producto.nombre +
            ": Gs. " + producto.precio.toLocaleString("es-PY") + "\n";
    });

    mensaje += "\nTotal estimado: Gs. " +
        total.toLocaleString("es-PY");

    mensaje += "\n\n¿Podrían darme más información?";

    let numero = "595xxxxxxxx";

    let url = "https://api.whatsapp.com/send?phone=" +
        numero + "&text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank");

});
