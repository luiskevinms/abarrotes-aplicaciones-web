// Historial: lista de ventas (la mas reciente primero).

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
        }
    } catch (error) {
        alert(error.message);
    }
}

// Al abrir la pagina se cargan las ventas
cargarVentas();
