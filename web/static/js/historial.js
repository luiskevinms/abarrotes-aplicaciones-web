// Historial: arriba la lista de ventas; al dar clic en una,
// abajo se muestran sus articulos.

async function cargarVentas() {
    try {
        const ventas = await listarVentas();
        const tabla = document.getElementById("tablaVentas");
        tabla.innerHTML = "";

        for (const v of ventas) {
            const fila = tabla.insertRow();
            fila.insertCell().textContent = v.id;
            fila.insertCell().textContent = v.fecha;
            fila.insertCell().textContent = dinero(v.total);

            fila.className = "seleccionable";
            fila.onclick = () => mostrarDetalles(v.id, fila);
        }
    } catch (error) {
        alert(error.message);
    }
}

async function mostrarDetalles(id, filaClic) {
    // Marca la fila seleccionada (y quita la marca de las demas)
    for (const fila of document.querySelectorAll("#tablaVentas tr")) {
        fila.classList.remove("seleccionada");
    }
    filaClic.classList.add("seleccionada");

    try {
        const venta = await obtenerVenta(id);
        document.getElementById("tituloDetalles").textContent = "Articulos de la venta #" + venta.id;

        const tabla = document.getElementById("tablaDetalles");
        tabla.innerHTML = "";
        for (const d of venta.detalles) {
            const fila = tabla.insertRow();
            fila.insertCell().textContent = d.nombre;
            fila.insertCell().textContent = d.cantidad;
            fila.insertCell().textContent = dinero(d.precio_unitario);
            fila.insertCell().textContent = dinero(d.subtotal);
        }
    } catch (error) {
        alert(error.message);
    }
}

// Al abrir la pagina se cargan las ventas
cargarVentas();
